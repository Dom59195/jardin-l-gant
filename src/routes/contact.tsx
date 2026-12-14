import { EditorialError, EditorialNotFound } from "@/components/editorial-pages";
import { seoQuery } from "@/lib/editorial-query";
import { mergeSeoHead } from "@/lib/editorial-admin";

import { AutoEstimation, ChantierFields, EstimationResultView } from "@/components/estimation-devis";
import { chantierSchema, estimationAutomatiqueServices, type EstimationResult } from "@/lib/estimation";
import { estimationOptionsQuery } from "@/lib/estimation-query";
import { assemblerMessageDevis, messageDevisSchema } from "@/lib/devis";
import { useMutation } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ClipboardList,
  FileText,
  ImagePlus,
  Leaf,
  Scissors,
  Sprout,
  Trees,
  X,
  Zap,
} from "lucide-react";
import { envoyerDevis } from "@/lib/devis.functions";
import { trackMetaLead } from "@/components/meta-pixel";
import { breadcrumbSchema } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  staticData: { sitemap: true },
  loader: async ({ context }) => ({
    seo: await context.queryClient.ensureQueryData(seoQuery("/contact")),
    estimationOptions: await context.queryClient.ensureQueryData(estimationOptionsQuery),
  }),
  head: ({ loaderData }) =>
    mergeSeoHead(
      "/contact",
      {
        meta: [
          { title: "Contact et devis jardin à Valenciennes | Blondel Jardin" },
          {
            name: "description",
            content:
              "Contactez Blondel Jardin pour un devis gratuit : entretien, tonte, taille de haies et aménagement à Hérin et dans le Valenciennois.",
          },
          {
            property: "og:title",
            content: "Contact et devis jardin à Valenciennes | Blondel Jardin",
          },
          { property: "og:url", content: "https://blondeljardin.com/contact" },
          {
            property: "og:description",
            content:
              "Contactez Blondel Jardin pour un devis gratuit : entretien, tonte, taille de haies et aménagement à Hérin et dans le Valenciennois.",
          },
          { property: "og:type", content: "website" },
          { name: "twitter:card", content: "summary_large_image" },
        ],
        links: [{ rel: "canonical", href: "https://blondeljardin.com/contact" }],
        scripts: [
          {
            type: "application/ld+json",
            children: JSON.stringify(breadcrumbSchema("/contact", "Contact")),
          },
        ],
      },
      loaderData?.seo,
    ),

  errorComponent: EditorialError,
  notFoundComponent: EditorialNotFound,
  component: ContactDevisTunnel,
});

const PRESTATIONS = [
  { id: "Tonte", label: "Tonte", Icon: Scissors },
  { id: "Taille de haies", label: "Taille de haies", Icon: Trees },
  { id: "Débroussaillage", label: "Débroussaillage", Icon: Scissors },
  { id: "Entretien annuel", label: "Entretien annuel", Icon: Leaf },
  { id: "Aménagement", label: "Aménagement", Icon: Sprout },
  { id: "Plantation", label: "Plantation", Icon: Leaf },
  { id: "Autre", label: "Autre", Icon: ClipboardList },
] as const;

const inputClass =
  "mt-2 w-full rounded-lg border border-[#D8D5CA] bg-[#FFFDF8] px-3.5 py-3 text-base text-[#0B2B1C] outline-none transition placeholder:text-[#778076] focus:border-[#0B2B1C] focus:ring-1 focus:ring-[#0B2B1C]";

type Erreurs = { prestations?: string; nom?: string; telephone?: string; email?: string; message?: string; photos?: string };
const MAX_PHOTO_SIZE = 5 * 1024 * 1024;
const MAX_PHOTOS = 10;
const MAX_TOTAL_PHOTO_SIZE = 15_000_000;
const PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp"] as const;

function fichierEnBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result;
      if (typeof result !== "string") return reject(new Error("Lecture de photo impossible."));
      resolve(result.slice(result.indexOf(",") + 1));
    };
    reader.onerror = () => reject(new Error("Lecture de photo impossible."));
    reader.readAsDataURL(file);
  });
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <label className="block text-sm font-medium text-[#183326]">
      {label}
      {required && <span className="ml-1 text-[#B84333]">*</span>}
      {children}
    </label>
  );
}

function ContactDevisTunnel() {
  const [etape, setEtape] = useState<1 | "confirmation">(1);
  const [prestations, setPrestations] = useState<string[]>([]);
  const [nom, setNom] = useState("");
  const [telephone, setTelephone] = useState("");
  const [email, setEmail] = useState("");
  const [recapSent, setRecapSent] = useState(false);
  const [ville, setVille] = useState("");
  const [message, setMessage] = useState("");
  const [chantier, setChantier] = useState(() => chantierSchema.parse({}));
  const [savedEstimate, setSavedEstimate] = useState<EstimationResult | null>(null);
  const [erreurs, setErreurs] = useState<Erreurs>({});
  const [erreurServeur, setErreurServeur] = useState("");
  const [requestId, setRequestId] = useState<string | null>(null);
  const [photos, setPhotos] = useState<File[]>([]);
  const [erreurPhotos, setErreurPhotos] = useState("");
  const options = Route.useLoaderData().estimationOptions;
  const envoyerFn = useServerFn(envoyerDevis);
  const submission = useMutation({ mutationFn: envoyerFn });
  const envoi = submission.isPending;
  const prestationsAvecEstimation = prestations.filter((service) => estimationAutomatiqueServices.includes(service as (typeof estimationAutomatiqueServices)[number]));
  const togglePrestation = (id: string) => setPrestations((prev) => prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]);

  function choisirPhotos(event: ChangeEvent<HTMLInputElement>) {
    const selected = Array.from(event.target.files ?? []);
    event.target.value = "";
    if (selected.length + photos.length > MAX_PHOTOS) { setErreurPhotos("Vous pouvez joindre dix photos maximum."); return; }
    const invalid = selected.find((file) => !PHOTO_TYPES.includes(file.type as (typeof PHOTO_TYPES)[number]) || file.size > MAX_PHOTO_SIZE || file.size === 0);
    if (invalid) { setErreurPhotos("Formats acceptés : JPG, PNG ou WebP, 5 Mo maximum par photo."); return; }
    const total = [...photos, ...selected].reduce((sum, file) => sum + file.size, 0);
    if (total > MAX_TOTAL_PHOTO_SIZE) { setErreurPhotos("La taille totale des photos ne peut pas dépasser 15 Mo."); return; }
    setErreurPhotos("");
    setPhotos((current) => [...current, ...selected]);
  }

  function retirerPhoto(index: number) {
    setPhotos((current) => current.filter((_, i) => i !== index));
  }

  async function encoderPhotos() {
    return Promise.all(photos.map(async (file) => ({
      filename: file.name.replace(/[\\/\\\\]/g, "_").slice(0, 200),
      contentType: file.type,
      size: file.size,
      contentBase64: await fichierEnBase64(file),
    })));
  }

  async function validerDevis() {
    setErreurServeur("");
    const id = requestId ?? crypto.randomUUID();
    setRequestId(id);
    const caracteristiques = { ...chantier, travaux: Object.fromEntries(Object.entries(chantier.travaux).filter(([service]) => prestations.includes(service))) };
    try {
      const photosEncodees = await encoderPhotos();
      const response = await submission.mutateAsync({ data: {
        id, nom: nom.trim(), email: email.trim(), telephone: telephone.trim(),
        message: assemblerMessageDevis(ville, message) || "Demande de devis via formulaire",
        prestations, prestationConfirmee: "", website: "", caracteristiques, photos: photosEncodees,
      } });
      setSavedEstimate(prestationsAvecEstimation.length > 0 ? response.estimation : null);
      setRecapSent(response.recapSent);
      trackMetaLead();
      setEtape("confirmation");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
      setErreurServeur(error instanceof Error ? error.message : "Une erreur est survenue lors de l’envoi.");
    }
  }

  return (
    <div className="bg-[#F3ECD9] px-3 pb-2 pt-5 text-[#0B2B1C] sm:px-6 sm:pb-5 sm:pt-10">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-2xl border border-[#D8D5CA] bg-[#FFFDF8] lg:grid lg:min-h-[700px] lg:grid-cols-[0.88fr_1.12fr]">
        <aside className="relative min-w-0 overflow-hidden bg-forest px-6 py-10 text-primary-foreground sm:px-10 sm:py-12 lg:px-10 lg:py-14">
          <svg
            aria-hidden="true"
            viewBox="0 0 360 560"
            className="pointer-events-none absolute -right-28 top-20 h-[32rem] w-[23rem] text-[#B6C99B]/20"
            fill="none"
          >
            <path
              d="M296 8C215 117 211 217 260 327c25 57 18 125-50 214"
              stroke="currentColor"
              strokeWidth="1.3"
            />
            <path
              d="M256 123c-62-4-100 19-132 70 61 4 102-16 132-70Z"
              stroke="currentColor"
              strokeWidth="1.1"
            />
            <path
              d="M266 230c50-36 92-41 132-20-48 38-92 45-132 20Z"
              stroke="currentColor"
              strokeWidth="1.1"
            />
            <path
              d="M250 343c-59-11-101 8-137 53 57 11 103-5 137-53Z"
              stroke="currentColor"
              strokeWidth="1.1"
            />
          </svg>

          <svg
            aria-hidden="true"
            viewBox="0 0 160 160"
            className="pointer-events-none absolute -bottom-14 -left-12 h-48 w-48 text-[#F3ECD9]/10"
            fill="none"
          >
            <path
              d="M12 151C40 88 85 45 150 10M46 121c-2-28 9-45 34-54M77 89c25 1 42-10 54-35"
              stroke="currentColor"
              strokeWidth="1.2"
            />
          </svg>

          <div className="relative flex h-full flex-col justify-center">
            <div className="w-full min-w-0">
              <p className="text-xs font-semibold text-sage uppercase sm:text-sm">Blondel Jardin</p>
              <h1 className="mt-5 font-display text-4xl sm:text-5xl lg:text-[2.75rem]">
                Votre jardin,
                <br />
                notre savoir-faire.
              </h1>
              <p className="mt-6 max-w-[26rem] text-base leading-7 text-primary-foreground/80 sm:text-lg sm:leading-8">
                Nous entretenons et aménageons vos espaces extérieurs avec soin, passion et
                savoir-faire.
              </p>
            </div>
          </div>
        </aside>

        <section className="px-5 py-7 sm:px-10 sm:py-10 lg:px-12 lg:py-12">
          {etape !== "confirmation" && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const next: Erreurs = {};
                if (!prestations.length) next.prestations = "Sélectionnez au moins une prestation.";
                if (photos.length > MAX_PHOTOS || photos.reduce((sum, file) => sum + file.size, 0) > MAX_TOTAL_PHOTO_SIZE || photos.some((file) => !PHOTO_TYPES.includes(file.type as (typeof PHOTO_TYPES)[number]) || file.size > MAX_PHOTO_SIZE || file.size === 0)) next.photos = "Vérifiez les photos : JPG, PNG ou WebP, 5 Mo maximum chacune, dix photos et 15 Mo au total."
                if (!nom.trim()) next.nom = "Indiquez votre nom.";
                if (telephone.replace(/\D/g, "").length < 10 || telephone.replace(/\D/g, "").length > 15)
                  next.telephone = "Indiquez un numéro de téléphone valide.";
                if (email.trim() && !/^\S+@\S+\.\S+$/.test(email.trim())) next.email = "Indiquez une adresse e-mail valide.";
                if (message.trim().length > 900)
                  next.message = "Message trop long (900 caractères maximum).";
                else if (!messageDevisSchema.safeParse(assemblerMessageDevis(ville, message)).success)
                  next.message = "Le message et la commune sont trop longs ensemble (1 000 caractères maximum).";
                if (!chantierSchema.safeParse(chantier).success) next.message = "Vérifiez les quantités du chantier : utilisez des nombres positifs.";
                setErreurs(next);
                if (!Object.keys(next).length) void validerDevis();
              }}
              noValidate
            >
              <h2 className="font-display text-3xl">Demander un devis</h2>
              <p className="mt-2 text-sm text-[#647064]">
                Gratuit, sans engagement, réponse sous 24 h.
              </p>

              <p className="mt-7 text-sm font-medium text-[#183326]">
                Votre besoin<span className="ml-1 text-[#B84333]">*</span>
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {PRESTATIONS.map(({ id, label }) => {
                  const selected = prestations.includes(id);
                  return (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => togglePrestation(id)}
                      className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                        selected
                          ? "border-[#0B2B1C] bg-[#0B2B1C] text-[#F3ECD9]"
                          : "border-[#D8D5CA] bg-[#FFFDF8] text-[#183326] hover:border-[#8A9B7A]"
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
              {erreurs.prestations && (
                <p role="alert" className="mt-2 text-xs text-[#B84333]">
                  {erreurs.prestations}
                </p>
              )}

              {prestationsAvecEstimation.length > 0 && <ChantierFields prestations={prestationsAvecEstimation} options={options} value={chantier} onChange={setChantier} />}

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <Field label="Nom" required>
                    <input
                      value={nom}
                      onChange={(e) => setNom(e.target.value)}
                      className={inputClass}
                      autoComplete="name"
                      maxLength={100}
                    />
                  </Field>
                  {erreurs.nom && (
                    <p role="alert" className="mt-1 text-xs text-[#B84333]">
                      {erreurs.nom}
                    </p>
                  )}
                </div>
                <div>
                  <Field label="Téléphone" required>
                    <input
                      type="tel"
                      value={telephone}
                      onChange={(e) => setTelephone(e.target.value)}
                      className={inputClass}
                      placeholder="06 12 34 56 78"
                      autoComplete="tel"
                      maxLength={30}
                    />
                  </Field>
                  {erreurs.telephone && (
                    <p role="alert" className="mt-1 text-xs text-[#B84333]">
                      {erreurs.telephone}
                    </p>
                  )}
                </div>
                <div className="sm:col-span-2">
                  <Field label="Commune">
                    <input
                      value={ville}
                      onChange={(e) => setVille(e.target.value)}
                      className={inputClass}
                      placeholder="Ex. Hérin"
                      autoComplete="address-level2"
                      maxLength={100}
                    />
                  </Field>
                </div>
                <div className="sm:col-span-2">
                  <Field label="E-mail (facultatif, pour recevoir le récapitulatif)">
                    <input type="email" maxLength={255} autoComplete="email" className={inputClass} value={email} onChange={(e) => setEmail(e.target.value)} />
                  </Field>
                  {erreurs.email && <p role="alert" className="mt-1 text-xs text-[#B84333]">{erreurs.email}</p>}
                </div>
                <div className="sm:col-span-2">
                  <Field label="Photos de votre terrain (facultatif)">
                    <input type="file" accept="image/jpeg,image/png,image/webp" multiple onChange={choisirPhotos} disabled={photos.length >= MAX_PHOTOS || envoi} className={inputClass} />
                  </Field>
                  <p className="mt-1 text-xs text-[#647064]">Ajoutez jusqu'à 10 photos (JPG, PNG ou WebP, 5 Mo maximum chacune, 15 Mo au total). Cela nous aidera à mieux comprendre votre besoin.</p>
                  {photos.length > 0 && <ul className="mt-3 space-y-2">{photos.map((photo, index) => <li key={photo.name + index} className="flex items-center justify-between gap-3 rounded-lg border border-[#D8D5CA] px-3 py-2 text-sm"><span className="min-w-0 truncate">{photo.name} · {(photo.size / 1024 / 1024).toFixed(1)} Mo</span><button type="button" onClick={() => retirerPhoto(index)} disabled={envoi} className="shrink-0 font-semibold text-[#8F3024] underline">Retirer</button></li>)}</ul>}
                  {erreurPhotos && <p role="alert" className="mt-2 text-xs text-[#B84333]">{erreurPhotos}</p>}
                  {erreurs.photos && <p role="alert" className="mt-2 text-xs text-[#B84333]">{erreurs.photos}</p>}
                </div>
                <div className="sm:col-span-2">
                  <Field label="Votre message">
                    <textarea
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className={inputClass}
                      placeholder="Ex. Tailler une haie de 30 mètres."
                    />
                  </Field>
                  {erreurs.message && (
                    <p role="alert" className="mt-1 text-xs text-[#B84333]">
                      {erreurs.message}
                    </p>
                  )}
                </div>
              </div>

              {prestationsAvecEstimation.length > 0 && <AutoEstimation nom={nom} telephone={telephone} prestations={prestationsAvecEstimation} caracteristiques={chantier} />}

              {erreurServeur && (
                <p role="alert" className="mt-4 rounded-lg bg-[#FBE9E5] p-3 text-sm text-[#8F3024]">
                  {erreurServeur}
                </p>
              )}

              <button
                type="submit"
                disabled={envoi}
                className="mt-7 flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#0B2B1C] px-5 font-semibold text-[#F3ECD9] transition hover:bg-[#183D29] disabled:opacity-60"
              >
                {envoi ? "Envoi en cours…" : "Envoyer ma demande"}
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          )}
          {etape === "confirmation" && (
            <div className="py-8 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#E5EEDC] text-[#0B2B1C]">
                <CheckCircle2 className="h-7 w-7" />
              </div>

              <p className="mt-6 text-xs font-semibold tracking-[0.16em] text-[#52704F]">
                DEMANDE ENREGISTRÉE
              </p>

              <h2 className="mt-3 font-display text-3xl">Merci, {nom}.</h2>

              <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[#647064]">
                Votre demande a bien été reçue. Blondel Jardin vous recontactera au{" "}
                <strong className="font-semibold text-[#183326]">{telephone}</strong> sous 24 h.
              </p>

              {savedEstimate && <div className="text-left"><EstimationResultView result={savedEstimate} /></div>}
              {recapSent && <p className="mt-4 text-sm text-moss">Le récapitulatif a été envoyé à votre adresse e-mail.</p>}

              <div className="mx-auto mt-7 max-w-md rounded-xl border border-[#D8D5CA] bg-[#F8F6EE] p-4 text-left text-sm">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#647064]">
                  Prestations demandées
                </p>
                <p className="mt-1 font-semibold">{prestations.join(" · ")}</p>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
