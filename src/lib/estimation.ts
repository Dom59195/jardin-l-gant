import { z } from "zod";

export const estimationServices = ["Tonte", "Taille de haies", "Débroussaillage", "Entretien annuel", "Plantation", "Aménagement"] as const;
export const estimationAutomatiqueServices = ["Tonte", "Débroussaillage", "Taille de haies"] as const;
export type EstimationService = (typeof estimationServices)[number] | "Autre";
export function isEstimationService(v: string): v is EstimationService { return v === "Autre" || estimationServices.some((s) => s === v); }
export const estimationUnits = { m2: "m²", ml: "mètres linéaires", heure: "heures", unite: "végétaux", forfait: "forfait" } as const;
const money = z.number().finite().min(0).max(100000);
export const estimationRuleSchema = z.object({
  service: z.enum(estimationServices),
  unit: z.enum(["m2", "ml", "heure", "unite", "forfait"]),
  min: money, max: money, minimumMin: money, minimumMax: money,
  maxQuantity: z.number().finite().min(0),
  minQuantity: z.number().finite().min(0).max(1000000).default(0),
  maxHeight: z.number().finite().min(0).max(20),
  wasteIncluded: z.boolean(), wasteMin: money, wasteMax: money,
  manual: z.boolean(), scope: z.string().max(500),
  source: z.string().max(1000).refine((v) => !v || /^https:\/\//.test(v), "Source HTTPS attendue"),
}).superRefine((r, ctx) => {
  for (const [a, b] of [["min", "max"], ["minimumMin", "minimumMax"], ["wasteMin", "wasteMax"]] as const) {
    if (r[a] > r[b]) ctx.addIssue({ code: z.ZodIssueCode.custom, path: [b], message: "Le maximum doit être au moins égal au minimum." });
  }
  if (!r.manual && r.min <= 0) ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["min"], message: "Un calcul actif nécessite un prix positif." });
  if (r.maxQuantity > 0 && r.minQuantity > r.maxQuantity) ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["maxQuantity"], message: "Les limites de quantité sont incohérentes." });
});
export const estimationConfigSchema = z.object({
  enabled: z.boolean(), basis: z.enum(["reperes-france", "tarifs-entreprise"]),
  travelMin: money, travelMax: money, travelIncluded: z.boolean(),
  rules: z.array(estimationRuleSchema).length(6),
}).superRefine((c, ctx) => {
  if (c.travelMin > c.travelMax) ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["travelMax"], message: "Déplacement : maximum inférieur au minimum." });
  if (new Set(c.rules.map((r) => r.service)).size !== 6) ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["rules"], message: "Une règle unique par prestation est nécessaire." });
});
export type EstimationConfig = z.infer<typeof estimationConfigSchema>;
export type EstimationRule = z.infer<typeof estimationRuleSchema>;

export const chantierSchema = z.object({
  travaux: z.record(z.enum([...estimationServices, "Autre"]), z.object({
    quantity: z.number().finite().min(0).optional(),
    height: z.number().finite().min(0).max(20).optional(),
    unit: z.enum(["m2", "ml", "heure", "unite", "forfait"]).optional(),
    nature: z.string().trim().max(300).default(""),
    state: z.enum(["", "courant", "dense"]).default(""),
  })).default({}),
  access: z.enum(["", "simple", "difficile"]).default(""),
  waste: z.enum(["", "oui", "non"]).default(""),
  frequency: z.enum(["", "ponctuel", "regulier"]).default(""),
});
export type Chantier = z.infer<typeof chantierSchema>;
export const estimationRequestSchema = z.object({
  nom: z.string().trim().min(1).max(100),
  telephone: z.string().trim().max(30).refine((v) => { const n = v.replace(/\D/g, "").length; return n >= 10 && n <= 15; }, "Indiquez un téléphone valide."),
  prestations: z.array(z.enum([...estimationServices, "Autre"])).min(1).max(7).transform((v) => [...new Set(v)]),
  caracteristiques: chantierSchema,
});
export type EstimationRequest = z.infer<typeof estimationRequestSchema>;
export const estimationNotice = "Cette estimation est fournie à titre indicatif et ne constitue pas un devis contractuel. Le tarif définitif sera confirmé après étude de votre demande par Blondel Jardin.";
const estimateLineSchema = z.object({ label: z.string(), min: z.number().nullable(), max: z.number().nullable(), reason: z.string(), unit: z.string().optional() });
export const estimationResultSchema = z.object({
  status: z.enum(["estimated", "manual"]), min: z.number().nullable(), max: z.number().nullable(),
  lines: z.array(estimateLineSchema), basis: z.enum(["reperes-france", "tarifs-entreprise"]),
  exclusions: z.array(z.string()), rulesUpdatedAt: z.string(),
});
export type EstimationResult = z.infer<typeof estimationResultSchema>;
export type EstimationOption = Pick<EstimationRule, "service" | "unit" | "manual">;
const cents = (n: number) => Math.round(n * 100);
const amount = (n: number) => n / 100;
export function manualEstimation(reason: string): EstimationResult {
  return { status: "manual", min: null, max: null, lines: [{ label: "Étude personnalisée", min: null, max: null, reason }], basis: "reperes-france", exclusions: [], rulesUpdatedAt: "" };
}

// Shared pure arithmetic, always invoked with database rules on the server.
export function calculerEstimation(input: EstimationRequest, config: EstimationConfig, updatedAt: string): EstimationResult {
  if (!config.enabled) return manualEstimation("Le simulateur est désactivé. Blondel Jardin étudiera votre demande.");
  if (input.prestations.some((service) => !estimationAutomatiqueServices.includes(service as (typeof estimationAutomatiqueServices)[number]))) return manualEstimation("Cette prestation nécessite une étude personnalisée. Aucun calcul automatique n’est proposé pour cette demande.");
  const ch = input.caracteristiques;
  const lines: EstimationResult["lines"] = [];
  const exclusions = new Set<string>();
  for (const service of [...new Set(input.prestations)]) {
    const rule = config.rules.find((r) => r.service === service);
    const work = ch.travaux[service];
    let reason = "";
    if (!rule || rule.manual) reason = "La nature et les conditions de ces travaux nécessitent une étude personnalisée.";
    else if (work?.unit && work.unit !== rule.unit) reason = "Les paramètres de cette prestation ont changé ; rechargez le formulaire pour vérifier l’unité.";
    else if (!work || (rule.unit !== "forfait" && (!work.quantity || work.quantity <= 0))) reason = "Précisez la quantité ou la surface concernée.";
    else if (rule.unit === "forfait" && !work.nature) reason = "Précisez la nature du projet.";
    else if (rule.minQuantity > 0 && (work.quantity ?? 0) < rule.minQuantity) reason = "Cette petite intervention nécessite un chiffrage personnalisé.";
    else if (service === "Taille de haies" && (!work.height || (rule.maxHeight > 0 && work.height >= rule.maxHeight))) reason = "La hauteur doit être précisée et rester dans les limites configurées.";
    else if ((service === "Tonte" || service === "Débroussaillage") && work.state !== "courant") reason = "L’état de la végétation nécessite des précisions ou une étude sur place.";
    else if (ch.access !== "simple") reason = "Précisez l’accès ; un terrain difficile nécessite une étude personnalisée.";
    else if (!ch.waste) reason = "Précisez si une évacuation des déchets est souhaitée.";
    else if (ch.waste === "oui" && !rule.wasteIncluded && rule.wasteMax === 0) reason = "L’évacuation des déchets reste à chiffrer.";
    if (reason || !rule) { lines.push({ label: service, min: null, max: null, reason, ...(rule ? { unit: estimationUnits[rule.unit] } : {}) }); continue; }
    const q = rule.unit === "forfait" ? 1 : (work?.quantity ?? 0);
    const waste = ch.waste === "oui" && !rule.wasteIncluded;
    const min = Math.max(cents(rule.min * q), cents(rule.minimumMin)) + (waste ? cents(rule.wasteMin) : 0);
    const max = Math.max(cents(rule.max * q), cents(rule.minimumMax)) + (waste ? cents(rule.wasteMax) : 0);
    lines.push({ label: service, min: amount(min), max: amount(max), reason: rule.scope, unit: estimationUnits[rule.unit] });
  }
  if (!config.travelIncluded && config.travelMax === 0) exclusions.add("Déplacement non chiffré : à confirmer dans le devis définitif.");
  if (ch.frequency === "regulier" || input.prestations.includes("Entretien annuel")) exclusions.add("Montants par intervention, pas un prix annuel ; fréquence à confirmer.");
  const manual = lines.some((l) => l.min === null);
  if (manual) return { status: "manual", min: null, max: null, lines: lines.map((l) => ({ ...l, min: null, max: null })), basis: config.basis, exclusions: [...exclusions], rulesUpdatedAt: updatedAt };
  if (!config.travelIncluded && config.travelMax > 0) lines.push({ label: "Déplacement", min: config.travelMin, max: config.travelMax, reason: "Ajouté une seule fois pour la demande." });
  return { status: "estimated", min: amount(lines.reduce((s, l) => s + cents(l.min ?? 0), 0)), max: amount(lines.reduce((s, l) => s + cents(l.max ?? 0), 0)), lines, basis: config.basis, exclusions: [...exclusions], rulesUpdatedAt: updatedAt };
}
const euroFormatter = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 2 });
export const estimationEuros = (n: number) => euroFormatter.format(n);
export function estimationSummary(r: EstimationResult): string {
  const total = r.status === "estimated" && r.min !== null && r.max !== null ? `${estimationEuros(r.min)} – ${estimationEuros(r.max)}` : "Étude personnalisée nécessaire, aucun montant estimé.";
  return ["Estimation indicative : " + total, r.basis === "reperes-france" ? "Repères de prix français, pas les tarifs définitifs de Blondel Jardin." : "Selon les paramètres de Blondel Jardin.", ...r.lines.map((l) => `${l.label} : ${l.min !== null && l.max !== null ? `${estimationEuros(l.min)} – ${estimationEuros(l.max)}` : l.reason}`), ...r.exclusions, estimationNotice].join("\n");
}
export function chantierSummary(ch: Chantier, result: EstimationResult): string {
  return [
    ...Object.entries(ch.travaux).map(([service, w]) => `${service} : ${w.quantity !== undefined ? `${w.quantity} ${result.lines.find((l) => l.label === service)?.unit ?? ""}` : "quantité à préciser"}${w.height ? ` ; hauteur ${w.height} m` : ""}${w.nature ? ` ; ${w.nature}` : ""}${w.state ? ` ; végétation ${w.state === "courant" ? "courante" : "dense"}` : ""}`),
    `Accès : ${ch.access || "à préciser"}`, `Évacuation : ${ch.waste || "à préciser"}`, `Fréquence : ${ch.frequency || "à définir"}`,
  ].join("\n");
}