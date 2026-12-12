import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Check, Loader2 } from "lucide-react";
import { envoyerDevis } from "@/lib/devis.functions";
import { trackMetaLead } from "@/components/meta-pixel";

type Variante = "surImage" | "surFond";

/** Demande de rappel en trois champs, pour les visiteurs pressés de l'accueil. */
export function RappelExpress({ variante = "surImage" }: { variante?: Variante }) {
  const envoyer = useServerFn(envoyerDevis);
  const [nom, setNom] = useState("");
  const [tel, setTel] = useState("");
  const [besoin, setBesoin] = useState("");
  const [etat, setEtat] = useState<"idle" | "envoi" | "ok">("idle");
  const [erreur, setErreur] = useState("");

  const surImage = variante === "surImage";

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErreur("");
    if (tel.replace(/\D/g, "").length < 10) {
      setErreur("Indiquez un numéro de téléphone valide.");
      return;
    }
    setEtat("envoi");
    try {
      await envoyer({
        data: {
          id: crypto.randomUUID(),
          nom: nom.trim() || "Client",
          email: "",
          telephone: tel.trim(),
          message: `Demande de rappel depuis l'accueil. ${besoin.trim()}`.trim(),
          prestations: [],
          prestationConfirmee: "",
          website: "",
        },
      });
      trackMetaLead();
      setEtat("ok");
    } catch (err) {
      setErreur(err instanceof Error ? err.message : "Envoi impossible, appelez-nous.");
      setEtat("idle");
    }
  }

  if (etat === "ok") {
    return (
      <p
        className={[
          "flex items-center gap-2 rounded-2xl px-5 py-4 text-sm",
          surImage ? "bg-primary-foreground/10 text-primary-foreground" : "bg-secondary text-primary",
        ].join(" ")}
      >
        <Check className="h-5 w-5 shrink-0 text-moss" /> Merci ! Blondel Jardin vous rappelle rapidement.
      </p>
    );
  }

  const champ = surImage
    ? "w-full rounded-full border border-primary-foreground/25 bg-primary-foreground/10 px-5 py-3.5 text-sm text-primary-foreground placeholder:text-primary-foreground/60 outline-hidden focus:border-primary-foreground/60"
    : "w-full rounded-full border border-border bg-card px-5 py-3.5 text-sm text-foreground placeholder:text-muted-foreground outline-hidden focus:border-moss";

  return (
    <form onSubmit={onSubmit} className="flex w-full max-w-md flex-col gap-3" aria-label="Être rappelé">
      <input aria-label="Votre nom" placeholder="Votre nom" value={nom} onChange={(e) => setNom(e.target.value)} maxLength={100} className={champ} />
      <input aria-label="Votre téléphone" placeholder="Votre téléphone" type="tel" inputMode="tel" required value={tel} onChange={(e) => setTel(e.target.value)} maxLength={30} className={champ} />
      <input aria-label="Votre besoin" placeholder="Votre besoin (tonte, haie…)" value={besoin} onChange={(e) => setBesoin(e.target.value)} maxLength={300} className={champ} />
      {erreur && <p className={`text-sm ${surImage ? "text-primary-foreground" : "text-destructive"}`}>{erreur}</p>}
      <button
        type="submit"
        disabled={etat === "envoi"}
        className={`inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-sm font-semibold transition-transform hover:-translate-y-0.5 disabled:opacity-70 ${
          surImage ? "bg-primary-foreground text-primary" : "bg-primary text-primary-foreground"
        }`}
      >
        {etat === "envoi" && <Loader2 className="h-4 w-4 animate-spin" />} Être rappelé gratuitement
      </button>
      <p className={`text-xs ${surImage ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
        Devis gratuit · 50 % de crédit d’impôt pour les particuliers
      </p>
    </form>
  );
}
