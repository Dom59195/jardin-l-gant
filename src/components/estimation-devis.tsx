import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { estimerDevis } from "@/lib/estimation.functions";
import { estimationRequestSchema, estimationNotice, estimationEuros, estimationUnits, isEstimationService, estimationAutomatiqueServices, type EstimationService, type Chantier, type EstimationOption, type EstimationResult, type EstimationRequest } from "@/lib/estimation";

const fieldClass = "mt-2 w-full rounded-xl border border-border bg-background px-3 py-3 text-base text-primary outline-none focus:border-moss focus:ring-1 focus:ring-moss";
export function ChantierFields({ prestations, options, value, onChange }: { prestations: string[]; options: EstimationOption[]; value: Chantier; onChange: (v: Chantier) => void }) {
  function work(service: EstimationService, patch: Partial<NonNullable<Chantier["travaux"][EstimationService]>>) {
    onChange({ ...value, travaux: { ...value.travaux, [service]: { nature: "", state: "", ...value.travaux[service], ...patch } } });
  }
  return <fieldset className="mt-6 space-y-4 rounded-2xl border border-border bg-muted/40 p-4">
    <legend className="px-1 text-sm font-semibold text-primary">Votre chantier · pour une estimation</legend>
    <p className="text-xs leading-5 text-muted-foreground">Renseignez ce que vous connaissez. Les informations manquantes n’empêchent pas l’envoi de votre demande.</p>
    {prestations.filter(isEstimationService).filter((service) => estimationAutomatiqueServices.includes(service as (typeof estimationAutomatiqueServices)[number])).map((service) => {
      const option = options.find((r) => r.service === service);
      const v = value.travaux[service];
      return <div key={service} className="space-y-3">
        {option && option.unit !== "forfait" && <label className="block text-sm text-primary">
          {service} — {option.unit === "heure" ? "temps de travail envisagé, si connu" : "quantité"} ({estimationUnits[option.unit]})
          <input type="number" min="0" step={option.unit === "unite" ? "1" : "any"} inputMode="decimal" className={fieldClass} value={v?.quantity ?? ""} onChange={(e) => work(service, { unit: option.unit, quantity: e.target.value === "" ? undefined : Number(e.target.value) })} />
        </label>}
        {service === "Taille de haies" && <label className="block text-sm text-primary">Hauteur de la haie (m)
          <input type="number" min="0" max="20" step="any" inputMode="decimal" className={fieldClass} value={v?.height ?? ""} onChange={(e) => work(service, { height: e.target.value === "" ? undefined : Number(e.target.value) })} />
        </label>}
        {(service === "Tonte" || service === "Débroussaillage") && <label className="block text-sm text-primary">{service} — état de la végétation
          <select className={fieldClass} value={v?.state ?? ""} onChange={(e) => work(service, { state: e.target.value as "" | "courant" | "dense" })}>
            <option value="">Je ne sais pas / à préciser</option><option value="courant">Entretien courant, végétation peu dense</option><option value="dense">Végétation très haute, dense ou ligneuse</option>
          </select>
        </label>}
        {(service === "Plantation" || service === "Aménagement" || service === "Entretien annuel" || service === "Autre") && <label className="block text-sm text-primary">{service} — nature des travaux
          <input className={fieldClass} maxLength={300} value={v?.nature ?? ""} onChange={(e) => work(service, { nature: e.target.value })} />
        </label>}
      </div>;
    })}
    {prestations.some((service) => !estimationAutomatiqueServices.includes(service as (typeof estimationAutomatiqueServices)[number])) && <p className="text-sm leading-6 text-muted-foreground">Les autres prestations seront étudiées directement par Blondel Jardin, sans estimation automatique.</p>}
    <label className="block text-sm text-primary">Accès et terrain
      <select className={fieldClass} value={value.access} onChange={(e) => onChange({ ...value, access: e.target.value as Chantier["access"] })}>
        <option value="">À préciser</option><option value="simple">Accès simple, terrain sans difficulté particulière</option><option value="difficile">Accès difficile, pente ou obstacles</option>
      </select>
    </label>
    <label className="block text-sm text-primary">Évacuation des déchets verts souhaitée
      <select className={fieldClass} value={value.waste} onChange={(e) => onChange({ ...value, waste: e.target.value as Chantier["waste"] })}>
        <option value="">Je ne sais pas</option><option value="oui">Oui</option><option value="non">Non</option>
      </select>
    </label>
    <label className="block text-sm text-primary">Fréquence souhaitée
      <select className={fieldClass} value={value.frequency} onChange={(e) => onChange({ ...value, frequency: e.target.value as Chantier["frequency"] })}>
        <option value="">À définir ensemble</option><option value="ponctuel">Une intervention ponctuelle</option><option value="regulier">Un entretien régulier</option>
      </select>
    </label>
  </fieldset>;
}

export function EstimationResultView({ result }: { result: EstimationResult }) {
  return <section aria-label="Votre estimation de travaux" className="mt-6 rounded-2xl border border-moss/25 bg-moss/5 p-5">
    <h3 className="font-display text-xl text-primary">Votre estimation de travaux</h3>
    {result.status === "estimated" && result.min !== null && result.max !== null ? <>
      <p className="mt-3 text-sm text-muted-foreground">Estimation indicative TTC, par intervention</p>
      <p className="mt-1 font-display text-3xl font-semibold text-moss" data-testid="estimation-total">{estimationEuros(result.min)} – {estimationEuros(result.max)}</p>
      <div className="mt-4 rounded-xl bg-background/70 p-4">
        <p className="text-xs font-medium text-muted-foreground">Coût indicatif après avantage fiscal potentiel de 50 %</p>
        <p className="mt-1 font-display text-2xl font-semibold text-primary" data-testid="estimation-apres-credit">{estimationEuros(result.min / 2)} – {estimationEuros(result.max / 2)}</p>
        <p className="mt-2 text-xs leading-5 text-muted-foreground">Simulation indicative uniquement : sous réserve que la prestation soit réalisée dans le cadre des services à la personne, de l’éligibilité du client et du respect des plafonds applicables (dont 5 000 € par an pour les petits travaux de jardinage). Ce montant ne garantit pas l’accès à l’avance immédiate.</p>
        <a className="mt-2 inline-block text-xs underline" href="https://www.impots.gouv.fr/particulier/emploi-domicile" target="_blank" rel="noreferrer">Consulter les conditions officielles</a>
      </div>
    </> : <p className="mt-3 text-sm font-medium text-primary">Une étude personnalisée est nécessaire. Aucun prix n’est avancé pour cette demande.</p>}
    <ul className="mt-4 space-y-2 text-sm text-primary">{result.lines.map((l, i) => <li key={`${l.label}-${i}`}><strong>{l.label}</strong>{l.min !== null && l.max !== null ? ` : ${estimationEuros(l.min)} – ${estimationEuros(l.max)}` : ` : ${l.reason}`}</li>)}</ul>
    {result.basis === "reperes-france" && <p className="mt-4 text-xs leading-5 text-muted-foreground">Repères issus de fourchettes françaises : ils ne représentent pas les tarifs définitifs de Blondel Jardin.</p>}
    {result.exclusions.map((e) => <p key={e} className="mt-2 text-xs leading-5 text-muted-foreground">{e}</p>)}
    <p className="mt-4 border-t border-border pt-3 text-xs leading-5 text-muted-foreground">{estimationNotice}</p>
  </section>;
}

export function AutoEstimation({ nom, telephone, prestations, caracteristiques }: { nom: string; telephone: string; prestations: string[]; caracteristiques: Chantier }) {
  const fn = useServerFn(estimerDevis);
  const parsed = estimationRequestSchema.safeParse({ nom, telephone, prestations, caracteristiques });
  const key = parsed.success ? JSON.stringify(parsed.data) : "";
  const [settledKey, setSettledKey] = useState("");
  useEffect(() => { const timer = setTimeout(() => setSettledKey(key), 400); return () => clearTimeout(timer); }, [key]);
  const result = useQuery({ queryKey: ["estimation-devis", settledKey], queryFn: () => fn({ data: JSON.parse(settledKey) as EstimationRequest }), enabled: !!settledKey && settledKey === key, retry: false, gcTime: 0 });
  if (!key) return <p className="mt-6 text-xs leading-5 text-muted-foreground">L’estimation apparaîtra ici après vos coordonnées et les précisions sur le chantier.</p>;
  if (key !== settledKey || result.isFetching) return <p role="status" className="mt-6 text-sm text-muted-foreground">Mise à jour de votre estimation…</p>;
  if (result.data) return <div aria-live="polite"><EstimationResultView result={result.data} /></div>;
  return <p role="status" className="mt-6 text-sm text-muted-foreground">Estimation indisponible pour le moment. Vous pouvez envoyer votre demande pour une étude personnalisée.</p>;
}