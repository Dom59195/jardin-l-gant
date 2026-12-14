import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";
import { Button } from "@/components/ui/button";
import { RefreshCw } from "lucide-react";
import { chantierSchema, estimationResultSchema } from "@/lib/estimation";
import { EstimationResultView } from "./estimation-devis";

type Devis = Database["public"]["Tables"]["contact_submissions"]["Row"];

export function AdminDevis() {
  const [devis, setDevis] = useState<Devis[]>([]);
  const [erreur, setErreur] = useState("");
  const [loading, setLoading] = useState(true);
  const [photosSignees, setPhotosSignees] = useState<Record<string, string>>({});
  async function charger() {
    setLoading(true);
    setErreur("");
    const { data: roles, error: roleError } = await supabase.from("user_roles").select("role").eq("role", "admin");
    if (roleError || !roles?.length) {
      setErreur("La consultation des demandes est réservée au compte propriétaire confirmé.");
      setLoading(false);
      return;
    }
    const { data, error } = await supabase.from("contact_submissions").select("*").order("created_at", { ascending: false });
    if (error) setErreur("Impossible de charger les demandes.");
    else {
      const demandes = data ?? [];
      setDevis(demandes);
      const paths = demandes.flatMap((demande) => demande.photo_paths ?? []);
      if (paths.length) {
        const { data: signed, error: signedError } = await supabase.storage.from("devis-photos").createSignedUrls(paths, 3600);
        if (signedError) setErreur("Les demandes sont chargées, mais certaines photos ne peuvent pas être ouvertes.");
        else setPhotosSignees(Object.fromEntries((signed ?? []).filter((item) => item.path && item.signedUrl).map((item) => [item.path, item.signedUrl])));
      } else setPhotosSignees({});
    }
    setLoading(false);
  }
  useEffect(() => { void charger(); }, []);
  return (
    <section className="mt-10 border-b border-border pb-10">
      <div className="flex items-center justify-between gap-4">
        <h2 className="font-display text-2xl text-primary">Demandes de devis</h2>
        <Button variant="outline" size="icon" onClick={charger} disabled={loading} aria-label="Actualiser les demandes" title="Actualiser les demandes"><RefreshCw /></Button>
      </div>
      {loading ? <p className="mt-4 text-muted-foreground">Chargement…</p> : erreur ? <p role="alert" className="mt-4 text-destructive">{erreur}</p> : devis.length === 0 ? <p className="mt-4 text-muted-foreground">Aucune demande pour le moment.</p> : (
        <div className="mt-6 space-y-6">
          {devis.map((d) => <article key={d.id} className="border-t border-border pt-6">
            <div className="flex flex-wrap justify-between gap-2"><h3 className="font-semibold text-primary">{d.nom}</h3><time className="text-sm text-muted-foreground">{new Date(d.created_at).toLocaleString("fr-FR")}</time></div>
            <a className="mt-2 block break-all text-moss underline" href={`mailto:${d.email}`}>{d.email}</a>
            {d.telephone && <a className="mt-1 block text-primary" href={`tel:${d.telephone}`}>{d.telephone}</a>}
            {d.prestations.length > 0 && <p className="mt-3 text-sm text-moss">{d.prestations.join(" · ")}</p>}
            {d.prestation_confirmee && <p className="mt-2 text-sm text-muted-foreground">Prestation confirmée : {d.prestation_confirmee}</p>}
            <p className="mt-3 whitespace-pre-wrap break-words text-foreground">{d.message}</p>
            {d.photo_paths?.length > 0 && <div className="mt-4"><p className="mb-2 text-sm font-semibold text-primary">Photos du terrain ({d.photo_paths.length})</p><div className="grid grid-cols-2 gap-3 sm:grid-cols-3">{d.photo_paths.map((path) => photosSignees[path] ? <a key={path} href={photosSignees[path]} target="_blank" rel="noreferrer" className="block overflow-hidden rounded-xl border border-border"><img src={photosSignees[path]} alt="Photo du terrain envoyée avec la demande" loading="lazy" className="aspect-[4/3] w-full object-cover" /><span className="block p-2 text-center text-xs text-moss underline">Ouvrir en grand</span></a> : <p key={path} className="text-xs text-muted-foreground">Photo non disponible</p>)}</div></div>}
            <DevisEstimation devis={d} />
          </article>)}
        </div>
      )}
    </section>
  );
}

function DevisEstimation({ devis }: { devis: Devis }) {
  const chantier = chantierSchema.safeParse(devis.caracteristiques);
  const result = estimationResultSchema.safeParse(devis.estimation);
  return <>
    {chantier.success && <div className="mt-4 text-sm text-muted-foreground">
      {Object.entries(chantier.data.travaux).map(([service, work]) => <p key={service}>{service} : {work.quantity !== undefined ? `${work.quantity} ${result.success ? result.data.lines.find((l) => l.label === service)?.unit ?? "" : ""}` : "quantité non précisée"}{work.height ? ` · hauteur ${work.height} m` : ""}{work.nature ? ` · ${work.nature}` : ""}{work.state ? ` · végétation ${work.state}` : ""}</p>)}
      <p>Accès : {chantier.data.access || "non précisé"} · Évacuation : {chantier.data.waste || "non précisée"} · Fréquence : {chantier.data.frequency || "à définir"}</p>
    </div>}
    {result.success && <EstimationResultView result={result.data} />}
  </>;
}