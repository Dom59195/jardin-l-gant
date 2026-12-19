import { useEffect, useState, type FormEvent } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { envoyerDemandeAvis } from "@/lib/avis-google.functions";
import { Loader2, RefreshCw, Star } from "lucide-react";

type ClientAvis = { id: string; nom: string; email: string; created_at: string; avis_envoye_at: string | null; avis_en_cours: boolean };

export function AdminAvisClients() {
  const [clients, setClients] = useState<ClientAvis[]>([]);
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [sending, setSending] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function charger() {
    setLoading(true); setError("");
    const { data, error } = await (supabase as any).from("clients_avis").select("*").order("created_at", { ascending: false });
    if (error) setError("Impossible de charger les clients. Vérifiez que la migration SQL a été appliquée.");
    else setClients((data ?? []) as ClientAvis[]);
    setLoading(false);
  }
  useEffect(() => { void charger(); }, []);

  async function ajouter(e: FormEvent) {
    e.preventDefault(); setSaving(true); setError(""); setSuccess("");
    const { error } = await (supabase as any).from("clients_avis").insert({ nom: nom.trim(), email: email.trim().toLowerCase() });
    if (error) setError("Impossible d'ajouter ce client : " + error.message);
    else { setNom(""); setEmail(""); setSuccess("Client ajouté."); await charger(); }
    setSaving(false);
  }

  async function terminer(client: ClientAvis) {
    if (client.avis_envoye_at || client.avis_en_cours) return;
    setSending(client.id); setError(""); setSuccess("");
    try {
      const { data: sessionData } = await supabase.auth.getSession();
      const token = sessionData.session?.access_token;
      if (!token) throw new Error("Votre session a expiré. Reconnectez-vous.");
      await envoyerDemandeAvis({ data: { clientId: client.id, accessToken: token } });
      setSuccess("E-mail de demande d’avis envoyé à " + client.email + ".");
      await charger();
    } catch (e) { setError(e instanceof Error ? e.message : "L’envoi de l’e-mail a échoué."); }
    finally { setSending(null); }
  }

  return <section className="mt-10 border-b border-border pb-10">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div><h2 className="font-display text-2xl text-primary">Suivi clients & avis Google</h2><p className="mt-1 text-sm text-muted-foreground">Les devis avec une adresse e-mail apparaissent automatiquement ici. À la fin du chantier, cliquez sur « Envoyer la demande d’avis ».</p></div>
      <Button variant="outline" size="icon" onClick={() => void charger()} disabled={loading} aria-label="Actualiser"><RefreshCw /></Button>
    </div>
    <form onSubmit={ajouter} className="mt-5 grid gap-3 rounded-2xl border border-border p-4 sm:grid-cols-[1fr_1fr_auto]">
      <Input value={nom} onChange={e => setNom(e.target.value)} placeholder="Nom du client" required maxLength={120} />
      <Input value={email} onChange={e => setEmail(e.target.value)} type="email" placeholder="Adresse e-mail" required maxLength={254} />
      <Button type="submit" disabled={saving} className="rounded-full">{saving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}Ajouter le client</Button>
    </form>
    {error && <p role="alert" className="mt-4 text-sm text-destructive">{error}</p>}
    {success && <p role="status" className="mt-4 text-sm text-moss">{success}</p>}
    {loading ? <p className="mt-5 text-sm text-muted-foreground">Chargement…</p> : clients.length === 0 ? <p className="mt-5 text-sm text-muted-foreground">Aucun client enregistré.</p> :
      <div className="mt-5 space-y-3">{clients.map(client => <article key={client.id} className="flex flex-col gap-3 rounded-2xl border border-border p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0"><p className="font-semibold text-primary">{client.nom}</p><a className="break-all text-sm text-moss underline" href={`mailto:${client.email}`}>{client.email}</a>
          {client.avis_envoye_at && <p className="mt-1 text-xs text-muted-foreground">Demande envoyée le {new Date(client.avis_envoye_at).toLocaleString("fr-FR")}</p>}
        </div>
        <Button onClick={() => void terminer(client)} disabled={!!client.avis_envoye_at || client.avis_en_cours || sending === client.id} className="shrink-0 rounded-full">
          {sending === client.id ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Star className="mr-2 h-4 w-4" />}
          {client.avis_envoye_at ? "Demande déjà envoyée" : client.avis_en_cours ? "Envoi en cours…" : "Envoyer la demande d’avis"}
        </Button>
      </article>)}</div>}
  </section>;
}
