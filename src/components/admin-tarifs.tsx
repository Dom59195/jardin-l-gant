import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { estimationConfigSchema, estimationUnits, type EstimationConfig, type EstimationRule } from "@/lib/estimation";
import { Button } from "./ui/button";

const inputClass = "mt-1 w-full rounded-xl border border-border bg-background px-3 py-2 text-base";
export function AdminTarifs() {
  const client = useQueryClient();
  const [draft, setDraft] = useState<EstimationConfig | null>(null);
  const [message, setMessage] = useState("");
  const settings = useQuery({ queryKey: ["admin-estimation-settings"], queryFn: async () => {
    const { data, error } = await supabase.from("estimation_settings").select("config").eq("id", true).single();
    if (error) throw new Error("Les paramètres sont réservés à l’administrateur.");
    return estimationConfigSchema.parse(data.config);
  }});
  const form = draft ?? settings.data;
  const save = useMutation({ mutationFn: async (value: EstimationConfig) => {
    const config = estimationConfigSchema.parse(value);
    const { data, error } = await supabase.from("estimation_settings").update({ config }).eq("id", true).select("id").single();
    if (error || !data) throw new Error("Enregistrement refusé. Vérifiez votre accès administrateur.");
  }, onSuccess: async () => {
    setMessage("Règles enregistrées. Elles s’appliquent aux prochaines estimations ; les anciennes demandes conservent leur montant.");
    await client.invalidateQueries({ queryKey: ["admin-estimation-settings"] });
    await client.invalidateQueries({ queryKey: ["estimation-options"] });
    await client.invalidateQueries({ queryKey: ["estimation-devis"] });
    setDraft(null);
  }, onError: (e) => setMessage(e instanceof Error ? e.message : "Règles invalides.") });
  if (settings.isPending) return <p className="mt-8">Chargement des règles…</p>;
  if (!form || settings.isError) return <p role="alert" className="mt-8 text-destructive">Impossible de charger les règles. L’accès administrateur est nécessaire.</p>;
  function rulePatch(service: string, patch: Partial<EstimationRule>) {
    if (form) setDraft({ ...form, rules: form.rules.map((r) => r.service === service ? { ...r, ...patch } : r) });
  }
  return <form className="mt-8 max-w-4xl space-y-6" onSubmit={(e) => { e.preventDefault(); setMessage(""); save.mutate(form); }}>
    <h2 className="font-display text-2xl text-primary">Tarifs et estimation</h2>
    <p className="text-sm leading-6 text-muted-foreground">Les valeurs initiales sont des repères français sourcés, pas votre grille définitive. Tous les montants sont TTC, avant crédit d’impôt, par intervention. Aucun supplément ni minimum n’est présumé. Les changements seront utilisés sur le site après publication de cette fonctionnalité.</p>
    {message && <p role="status" className="rounded-2xl bg-muted p-4 text-sm whitespace-pre-wrap">{message}</p>}
    <label className="flex items-center gap-3 text-sm"><input type="checkbox" checked={form.enabled} onChange={(e) => setDraft({ ...form, enabled: e.target.checked })} />Activer les estimations indicatives</label>
    <label className="block text-sm">Origine des tarifs<select className={inputClass} value={form.basis} onChange={(e) => setDraft({ ...form, basis: e.target.value as EstimationConfig["basis"] })}><option value="reperes-france">Repères français sourcés</option><option value="tarifs-entreprise">Ma grille Blondel Jardin</option></select></label>
    {form.rules.map((r) => <details key={r.service} className="rounded-2xl border border-border bg-background p-4">
      <summary className="cursor-pointer font-semibold text-primary">{r.service} · {r.manual ? "Étude personnalisée" : `${r.min} à ${r.max} € / ${estimationUnits[r.unit]}`}</summary>
      <div className="mt-4 space-y-4">
        <label className="flex items-center gap-3 text-sm"><input type="checkbox" checked={r.manual} onChange={(e) => rulePatch(r.service, { manual: e.target.checked })} />Toujours demander une étude personnalisée</label>
        <label className="block text-sm">Unité de facturation<select className={inputClass} value={r.unit} onChange={(e) => rulePatch(r.service, { unit: e.target.value as EstimationRule["unit"] })}>{Object.entries(estimationUnits).map(([key, label]) => <option key={key} value={key}>{label}</option>)}</select></label>
        <div className="grid gap-4 sm:grid-cols-2">{([
          ["min", "Prix unitaire minimum (€ TTC)"], ["max", "Prix unitaire maximum (€ TTC)"],
          ["minimumMin", "Minimum d’intervention bas (€ TTC)"], ["minimumMax", "Minimum d’intervention haut (€ TTC)"],
          ["minQuantity", "Quantité minimale (en dessous : étude personnalisée)"],
          ["maxQuantity", "Quantité maximale (0 = sans limite spécifique)"], ["maxHeight", "Hauteur maximale exclue (m, 0 = sans limite)"],
          ["wasteMin", "Supplément évacuation minimum (€ TTC)"], ["wasteMax", "Supplément évacuation maximum (€ TTC)"],
        ] as const).map(([key, label]) => <label key={key} className="block text-sm">{label}<input type="number" min="0" step="any" className={inputClass} value={r[key]} onChange={(e) => rulePatch(r.service, { [key]: e.target.value === "" ? 0 : Number(e.target.value) })} /></label>)}</div>
        <label className="flex items-center gap-3 text-sm"><input type="checkbox" checked={r.wasteIncluded} onChange={(e) => rulePatch(r.service, { wasteIncluded: e.target.checked })} />Évacuation incluse dans la fourchette</label>
        <label className="block text-sm">Périmètre de la prestation<textarea maxLength={500} className={inputClass} value={r.scope} onChange={(e) => rulePatch(r.service, { scope: e.target.value })} /></label>
        <label className="block text-sm">Source du repère (lien HTTPS)<input type="url" className={inputClass} value={r.source} onChange={(e) => rulePatch(r.service, { source: e.target.value })} /></label>
        {r.source && <a href={r.source} target="_blank" rel="noreferrer" className="text-sm text-moss underline">Consulter la source</a>}
      </div>
    </details>)}
    <fieldset className="rounded-2xl border border-border p-4"><legend className="px-1 font-semibold">Déplacement · une seule fois par demande</legend>
      <label className="flex items-center gap-3 text-sm"><input type="checkbox" checked={form.travelIncluded} onChange={(e) => setDraft({ ...form, travelIncluded: e.target.checked })} />Déplacement inclus</label>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">{(["travelMin", "travelMax"] as const).map((key) => <label key={key} className="block text-sm">{key === "travelMin" ? "Minimum" : "Maximum"} déplacement (€ TTC)<input type="number" min="0" step="any" className={inputClass} value={form[key]} onChange={(e) => setDraft({ ...form, [key]: e.target.value === "" ? 0 : Number(e.target.value) })} /></label>)}</div>
      <p className="mt-3 text-xs leading-5 text-muted-foreground">Sans inclusion ni montant configuré, le déplacement reste explicitement non chiffré. Un accès difficile, une végétation dense ou des informations manquantes déclenchent toujours une étude.</p>
    </fieldset>
    <Button type="submit" disabled={save.isPending} className="rounded-full">{save.isPending ? "Enregistrement…" : "Enregistrer les règles"}</Button>
  </form>;
}