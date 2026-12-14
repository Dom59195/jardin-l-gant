import { uploadImageRenditions } from "@/lib/project-image-upload";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent, type ChangeEvent } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Trash2,
  Plus,
  Upload,
  LogOut,
  CheckCircle2,
  Pencil,
  X,
  Sparkles,
  Loader2,
} from "lucide-react";
import { genererDescriptionProjet } from "@/lib/projet-description.functions";

import { AdminConseils } from "@/components/admin-conseils";
import { AdminSeo } from "@/components/admin-seo";
import { AdminTarifs } from "@/components/admin-tarifs";
import { mediaDetailsSchema, type MediaDetails } from "@/lib/editorial-admin";
import { AdminDevis } from "@/components/admin-devis";
import { AdminAvisClients } from "@/components/admin-avis-clients";
import { estVideo } from "@/lib/media";
import { CommuneInput } from "@/components/commune-input";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { useQueryClient } from "@tanstack/react-query";
import { projetsQuery } from "@/lib/projets-query";
import {
  prestationsProjet,
  prestationsDuProjet,
  prestationsSelectionSchema,
  type ServiceSlug,
} from "@/lib/prestations-projets";

export const Route = createFileRoute("/admin")({
  staticData: { sitemap: "exclude-subtree" },
  head: () => ({
    meta: [
      { title: "Administration — Blondel Jardin" },
      { name: "description", content: "Espace de gestion des réalisations de Blondel Jardin." },
      { property: "og:title", content: "Administration — Blondel Jardin" },
      {
        property: "og:description",
        content: "Espace de gestion des réalisations de Blondel Jardin.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminPage,
});

type Etape = { jour: string; texte: string };

type ProjetDB = {
  id: string;
  titre: string;
  lieu: string;
  type: string;
  prestations: string[] | null;
  description: string | null;
  duree: string | null;
  surface: string | null;
  etapes: Etape[] | null;
  resultat: string | null;
  img: string;
  photos: string[];
  ordre: number;
  media_details?: MediaDetails;
};

function AdminPage() {
  const queryClient = useQueryClient();
  const formulaireProjet = useRef<HTMLDivElement>(null);
  const [session, setSession] = useState<boolean>(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loadingAuth, setLoadingAuth] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  // Projets
  const [projets, setProjets] = useState<ProjetDB[]>([]);
  const [chargement, setChargement] = useState(true);

  // Formulaire d'ajout
  const [titre, setTitre] = useState("");
  const [lieu, setLieu] = useState("Hérin (59)");
  const [type, setType] = useState("Entretien");
  const [prestations, setPrestations] = useState<ServiceSlug[]>([]);
  const [description, setDescription] = useState("");
  const [duree, setDuree] = useState("");
  const [surface, setSurface] = useState("");
  const [resultat, setResultat] = useState("");
  const [etapes, setEtapes] = useState<Etape[]>([{ jour: "Étape 1", texte: "" }]);
  const [photosUrls, setPhotosUrls] = useState<string[]>([]);
  const [projetEnEdition, setProjetEnEdition] = useState<ProjetDB | null>(null);
  const [mediaDetails, setMediaDetails] = useState<MediaDetails>({});
  const [generantDescription, setGenerantDescription] = useState(false);

  async function handleGenererDescription() {
    if (!titre.trim()) {
      alert("Veuillez d'abord renseigner le titre du projet.");
      return;
    }
    setGenerantDescription(true);
    try {
      const res = await genererDescriptionProjet({
        data: {
          titre,
          type,
          lieu,
        },
      });
      if (res.description) {
        setDescription(res.description);
      } else if (res.erreur) {
        alert(res.erreur);
      }
    } catch (err) {
      console.error(err);
      alert("Erreur lors de la génération de la description.");
    } finally {
      setGenerantDescription(false);
    }
  }

  function chargerProjetPourEdition(p: ProjetDB) {
    setProjetEnEdition(p);
    setMediaDetails(mediaDetailsSchema.parse(p.media_details ?? {}));
    setTitre(p.titre);
    setLieu(p.lieu || "Hérin (59)");
    setType(p.type || "Entretien");
    setPrestations(prestationsDuProjet(p));
    setDescription(p.description || "");
    setPhotosUrls(p.photos && p.photos.length > 0 ? p.photos : [p.img]);
    setPhotoCouverture(p.img || null);
    setMediaActifIndex(0);
    formulaireProjet.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function annulerEdition() {
    setProjetEnEdition(null);
    setMediaDetails({});
    setTitre("");
    setLieu("Hérin (59)");
    setType("Entretien");
    setPrestations([]);
    setDescription("");
    setPhotosUrls([]);
    setPhotoCouverture(null);
    setMediaActifIndex(0);
  }

  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [mediaActifIndex, setMediaActifIndex] = useState(0);
  // Choix libre de la photo de couverture et glisser-déposer
  const [photoCouverture, setPhotoCouverture] = useState<string | null>(null);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  function handleDragStart(index: number) {
    setDraggedIndex(index);
  }

  function handleDragOver(e: React.DragEvent, index: number) {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === index) return;
    const nouvelleListe = [...photosUrls];
    const item = nouvelleListe.splice(draggedIndex, 1)[0];
    if (!item) return;
    nouvelleListe.splice(index, 0, item);
    setPhotosUrls(nouvelleListe);
    setDraggedIndex(index);
    setMediaActifIndex(index);
  }

  function handleDragEnd() {
    setDraggedIndex(null);
  }

  function deplacerMedia(index: number, direction: -1 | 1) {
    const nouvelIndex = index + direction;
    if (nouvelIndex < 0 || nouvelIndex >= photosUrls.length) return;
    const a = photosUrls[index];
    const b = photosUrls[nouvelIndex];
    if (!a || !b) return;
    const nouvelleListe = [...photosUrls];
    nouvelleListe[index] = b;
    nouvelleListe[nouvelIndex] = a;
    setPhotosUrls(nouvelleListe);
    setMediaActifIndex(nouvelIndex);
  }

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(!!data.session);
      if (data.session) chargerProjets();
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, sess) => {
      setSession(!!sess);
      if (sess) chargerProjets();
    });

    return () => subscription.unsubscribe();
  }, []);

  async function chargerProjets() {
    setChargement(true);
    const { data } = await supabase.from("projets").select("*").order("ordre", { ascending: true });
    if (data) setProjets(data as unknown as ProjetDB[]);
    setChargement(false);
  }

  async function handleLogin(e: FormEvent) {
    e.preventDefault();
    setLoadingAuth(true);
    setAuthError(null);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setAuthError(error.message);
    setLoadingAuth(false);
  }
  async function handleUploadPhoto(e: ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    setUploading(true);

    const nouvellesUrls: string[] = [];
    for (const file of Array.from(files)) {
      const ext = file.name.split(".").pop();
      const nom = `${Date.now()}-${Math.random().toString(36).substring(2)}.${ext}`;
      const { data, error } = await supabase.storage.from("projets").upload(nom, file);
      if (!error && data) {
        const {
          data: { publicUrl },
        } = supabase.storage.from("projets").getPublicUrl(data.path);
        nouvellesUrls.push(publicUrl);
        const renditions = await uploadImageRenditions(file);
        if (renditions)
          setMediaDetails((d) => ({ ...d, [publicUrl]: { alt: "", etat: "", renditions } }));
      }
    }

    setPhotosUrls((prec) => [...prec, ...nouvellesUrls]);
    setUploading(false);
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    setSession(false);
  }

  async function handleCreerProjet(e: FormEvent) {
    e.preventDefault();
    const couverture =
      photoCouverture && photosUrls.includes(photoCouverture) && !estVideo(photoCouverture)
        ? photoCouverture
        : photosUrls.find((u) => !estVideo(u));

    if (!titre.trim() || !couverture) {
      alert(
        "Veuillez indiquer un titre et ajouter au moins une photo (elle servira de couverture).",
      );
      return;
    }
    const selection = prestationsSelectionSchema.safeParse(prestations);
    if (!selection.success) {
      alert("Sélectionnez au moins une prestation associée au chantier.");
      return;
    }
    setSubmitting(true);

    if (projetEnEdition) {
      // 1. Cas où on MODIFIE un projet existant
      const { error } = await supabase
        .from("projets")
        .update({
          titre,
          lieu,
          type,
          prestations: selection.data,
          description,
          img: couverture,
          photos: photosUrls,
          media_details: Object.fromEntries(
            photosUrls.map((url) => [url, mediaDetails[url] ?? { alt: "", etat: "" }]),
          ),
        })
        .eq("id", projetEnEdition.id);

      if (!error) {
        setSuccessMsg("Projet mis à jour avec succès !");
        setTimeout(() => setSuccessMsg(null), 4000);
        annulerEdition();
        chargerProjets();
        await queryClient.invalidateQueries({ queryKey: projetsQuery.queryKey });
      } else {
        alert("Erreur lors de la modification : " + error.message);
      }
    } else {
      // 2. Cas où on CRÉE un nouveau projet
      const nouveau = {
        titre,
        lieu,
        type,
        prestations: selection.data,
        description,
        duree: null,
        surface: null,
        resultat: null,
        etapes: [],
        img: couverture,
        photos: photosUrls,
        media_details: Object.fromEntries(
          photosUrls.map((url) => [url, mediaDetails[url] ?? { alt: "", etat: "" }]),
        ),
        ordre: projets.length,
      };

      const { error } = await supabase.from("projets").insert([nouveau]);
      if (!error) {
        setSuccessMsg("Projet publié avec succès sur le site !");
        setTimeout(() => setSuccessMsg(null), 4000);
        annulerEdition();
        chargerProjets();
        await queryClient.invalidateQueries({ queryKey: projetsQuery.queryKey });
      } else {
        alert(`Erreur : ${error.message}`);
      }
    }

    setSubmitting(false);
  }
  async function handleSupprimerProjet(id: string) {
    if (!confirm("Voulez-vous vraiment supprimer ce projet ?")) return;
    const { error } = await supabase.from("projets").delete().eq("id", id);
    if (error) {
      alert("Erreur lors de la suppression : " + error.message);
      return;
    }
    if (projetEnEdition?.id === id) annulerEdition();
    chargerProjets();
    await queryClient.invalidateQueries({ queryKey: projetsQuery.queryKey });
  }

  if (!session) {
    return (
      <section className="mx-auto max-w-md px-6 py-24">
        <div className="rounded-3xl border border-border bg-background p-8 shadow-sm">
          <p className="eyebrow text-moss">Espace réservé</p>
          <h1 className="mt-2 font-display text-3xl text-primary">Connexion Admin</h1>
          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="text-sm text-muted-foreground">Email</label>
              <Input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 rounded-xl"
              />
            </div>
            <div>
              <label className="text-sm text-muted-foreground">Mot de passe</label>
              <Input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 rounded-xl"
              />
            </div>
            {authError && <p className="text-sm text-destructive">{authError}</p>}
            <Button
              type="submit"
              disabled={loadingAuth}
              className="w-full rounded-full bg-primary text-white"
            >
              {loadingAuth ? "Connexion…" : "Se connecter"}
            </Button>
          </form>
        </div>
      </section>
    );
  }
  const mediaActif = photosUrls[mediaActifIndex] ?? photosUrls[0] ?? "";

  return (
    <section className="mx-auto max-w-5xl px-6 py-16">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6">
        <div>
          <p className="eyebrow text-moss">Administration</p>
          <h1 className="font-display text-4xl text-primary">Gestion des chantiers</h1>
        </div>
        <Button variant="outline" onClick={handleLogout} className="gap-2 rounded-full">
          <LogOut className="h-4 w-4" /> Déconnexion
        </Button>
      </div>

      {successMsg && (
        <div className="mt-6 flex items-center gap-3 rounded-2xl bg-moss/10 p-4 text-moss">
          <CheckCircle2 className="h-5 w-5" />
          <span className="font-medium">{successMsg}</span>
        </div>
      )}

      <Tabs defaultValue="projets" className="mt-6">
        <TabsList
          aria-label="Sections de l’administration"
          className="h-auto w-full flex-wrap justify-start gap-1 rounded-2xl p-1 sm:w-auto"
        >
          <TabsTrigger
            value="projets"
            className="h-10 flex-1 rounded-full px-5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            Projets
          </TabsTrigger>
          <TabsTrigger
            value="devis"
            className="h-10 flex-1 rounded-full px-5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            Demandes de devis
          </TabsTrigger>
          <TabsTrigger value="avis" className="h-10 rounded-full px-4">Avis Google</TabsTrigger>
          <TabsTrigger value="conseils" className="h-10 rounded-full px-4">
            Conseils
          </TabsTrigger>
          <TabsTrigger value="seo" className="h-10 rounded-full px-4">
            SEO
          </TabsTrigger>
          <TabsTrigger value="tarifs" className="h-10 rounded-full px-4">
            Tarifs
          </TabsTrigger>
        </TabsList>
        <TabsContent value="conseils">
          <AdminConseils />
        </TabsContent>
        <TabsContent value="seo">
          <AdminSeo />
        </TabsContent>
        <TabsContent value="tarifs">
          <AdminTarifs />
        </TabsContent>
        <TabsContent value="devis">
          <AdminDevis />
        </TabsContent>
        <TabsContent value="avis">
          <AdminAvisClients />
        </TabsContent>
        <TabsContent value="projets">
          {/* Formulaire d'ajout avec lecteur de montage */}
          <div
            ref={formulaireProjet}
            className="mt-8 scroll-mt-24 rounded-3xl border border-border bg-background p-6 md:p-8"
          >
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-display text-2xl text-primary">
                  {projetEnEdition
                    ? `Modifier : ${projetEnEdition.titre}`
                    : "Nouveau projet en 3 clics"}
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  {projetEnEdition
                    ? "Modifiez l'ordre des médias, les textes ou les catégories."
                    : "Photos, titre, catégorie… c'est tout."}
                </p>
              </div>
              {projetEnEdition && (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={annulerEdition}
                  className="gap-1 rounded-full"
                >
                  <X className="h-4 w-4" /> Annuler
                </Button>
              )}
            </div>

            <div className="mt-6 grid items-start gap-8 lg:grid-cols-12">
              {/* Colonne gauche : Le formulaire et la timeline */}
              <form onSubmit={handleCreerProjet} className="space-y-6 lg:col-span-6">
                <div>
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium">
                      1. Médias du montage ({photosUrls.length}) *
                    </p>
                    <span className="text-xs text-muted-foreground">
                      Utilisez ◀ et ▶ pour ordonner
                    </span>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-3">
                    {photosUrls.map((url, i) => {
                      const estCetteVideo = estVideo(url);
                      const estActif = (photosUrls[mediaActifIndex] || photosUrls[0]) === url;
                      const estCouverture =
                        (photoCouverture && photoCouverture === url) ||
                        (!photoCouverture && photosUrls.find((u) => !estVideo(u)) === url);

                      return (
                        <div
                          key={url}
                          draggable
                          onDragStart={() => handleDragStart(i)}
                          onDragOver={(e) => handleDragOver(e, i)}
                          onDragEnd={handleDragEnd}
                          onClick={() => setMediaActifIndex(i)}
                          className={`group relative h-28 w-28 cursor-grab overflow-hidden rounded-xl border-2 transition active:cursor-grabbing ${
                            estActif
                              ? "border-moss ring-2 ring-moss/30 shadow-md"
                              : "border-border hover:border-primary/50"
                          } ${draggedIndex === i ? "opacity-50 scale-95" : ""}`}
                          title="Glisser pour déplacer • Cliquer pour afficher"
                        >
                          {estCetteVideo ? (
                            <video
                              src={url}
                              muted
                              playsInline
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <img
                              src={url}
                              alt={`Média ${i + 1}`}
                              className="h-full w-full object-cover"
                            />
                          )}

                          {/* Badge position */}
                          <span className="absolute top-1 left-1 rounded bg-black/80 px-1.5 py-0.5 text-[10px] font-bold text-white shadow">
                            #{i + 1}
                          </span>

                          {/* Bouton retirer */}
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setPhotosUrls((p) => p.filter((_, idx) => idx !== i));
                              if (photoCouverture === url) setPhotoCouverture(null);
                              if (mediaActifIndex >= i && mediaActifIndex > 0) {
                                setMediaActifIndex(mediaActifIndex - 1);
                              }
                            }}
                            className="absolute right-1 top-1 rounded-full bg-black/80 px-1.5 text-xs text-white hover:bg-destructive"
                            aria-label="Retirer"
                          >
                            ✕
                          </button>

                          {/* Bouton ou Badge Couverture */}
                          {!estCetteVideo && (
                            <div className="absolute inset-x-1 bottom-1">
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setPhotoCouverture(url);
                                }}
                                className={`w-full rounded px-1 py-0.5 text-[10px] font-semibold transition ${
                                  estCouverture
                                    ? "bg-amber-500 text-black shadow"
                                    : "bg-black/75 text-white/90 opacity-75 hover:opacity-100 hover:bg-black"
                                }`}
                              >
                                {estCouverture ? "⭐ Couverture" : "Mettre en couv."}
                              </button>
                            </div>
                          )}
                        </div>
                      );
                    })}

                    <label className="flex h-24 w-24 cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-border bg-muted/40 transition hover:bg-muted">
                      <Upload className="h-5 w-5 text-muted-foreground" />
                      <span className="mt-1 text-xs text-muted-foreground">
                        {uploading ? "Envoi…" : "Ajouter"}
                      </span>
                      <input
                        type="file"
                        multiple
                        accept="image/*,video/*"
                        onChange={handleUploadPhoto}
                        className="hidden"
                        disabled={uploading}
                      />
                    </label>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium">2. Titre *</label>
                  <Input
                    placeholder="ex : Taille de haies"
                    value={titre}
                    onChange={(e) => setTitre(e.target.value)}
                    className="mt-1 rounded-xl"
                    required
                  />
                </div>

                <div>
                  <p className="text-sm font-medium">3. Prestations associées *</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {prestationsProjet.map((service) => (
                      <Button
                        key={service.id}
                        type="button"
                        variant={prestations.includes(service.id) ? "default" : "outline"}
                        aria-pressed={prestations.includes(service.id)}
                        onClick={() => {
                          setPrestations((previous) =>
                            previous.includes(service.id)
                              ? previous.filter((id) => id !== service.id)
                              : [...previous, service.id],
                          );
                          if (!projetEnEdition) setType(service.label);
                        }}
                        className="h-auto min-h-10 whitespace-normal rounded-full px-4 py-2 text-left text-sm"
                      >
                        {service.label}
                      </Button>
                    ))}
                  </div>
                </div>

                <details className="rounded-2xl bg-muted/40 p-4">
                  <summary className="cursor-pointer text-sm font-medium">
                    Plus de détails (facultatif)
                  </summary>
                  <div className="mt-4 space-y-4">
                    {photosUrls
                      .filter((url) => !estVideo(url))
                      .map((url, i) => (
                        <div key={url} className="space-y-2 rounded-xl border border-border p-3">
                          <label className="block text-sm">
                            Description de la photo {i + 1} (ALT)
                            <Input
                              value={mediaDetails[url]?.alt ?? ""}
                              maxLength={300}
                              onChange={(e) =>
                                setMediaDetails((d) => ({
                                  ...d,
                                  [url]: {
                                    ...d[url],
                                    alt: e.target.value,
                                    etat: d[url]?.etat ?? "",
                                  },
                                }))
                              }
                              className="mt-2"
                            />
                          </label>
                          <label className="block text-sm">
                            État de la photo {i + 1}
                            <select
                              value={mediaDetails[url]?.etat ?? ""}
                              onChange={(e) =>
                                setMediaDetails((d) => ({
                                  ...d,
                                  [url]: {
                                    ...d[url],
                                    alt: d[url]?.alt ?? "",
                                    etat: e.target.value as "" | "avant" | "apres",
                                  },
                                }))
                              }
                              className="mt-2 w-full rounded-xl border border-border bg-background p-2"
                            >
                              <option value="">Non précisé</option>
                              <option value="avant">Avant les travaux</option>
                              <option value="apres">Après les travaux</option>
                            </select>
                          </label>
                        </div>
                      ))}
                    <CommuneInput value={lieu} onChange={setLieu} />
                    <div>
                      <label className="text-sm font-medium">
                        Libellé de catégorie (facultatif)
                      </label>
                      <Input
                        value={type}
                        onChange={(e) => setType(e.target.value)}
                        className="mt-1 rounded-xl"
                      />
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label className="text-sm font-medium">Description</label>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={handleGenererDescription}
                          disabled={generantDescription || !titre.trim()}
                          className="h-7 text-xs rounded-full gap-1.5 border-primary/30 text-primary hover:bg-primary/10"
                        >
                          {generantDescription ? (
                            <>
                              <Loader2 className="w-3 h-3 animate-spin" />
                              Génération en cours…
                            </>
                          ) : (
                            <>
                              <Sparkles className="w-3 h-3" />
                              Générer avec l'IA
                            </>
                          )}
                        </Button>
                      </div>
                      <Textarea
                        placeholder="Quelques mots sur le chantier ou cliquez sur « Générer avec l'IA »…"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="rounded-xl"
                        rows={3}
                      />
                    </div>
                  </div>
                </details>

                <div className="flex flex-wrap gap-3">
                  <Button
                    type="submit"
                    disabled={submitting || uploading}
                    className="w-full rounded-full bg-primary px-8 text-primary-foreground sm:w-auto"
                  >
                    {submitting
                      ? "Enregistrement…"
                      : projetEnEdition
                        ? "Enregistrer les modifications"
                        : "Publier"}
                  </Button>
                  {projetEnEdition && (
                    <Button
                      type="button"
                      variant="outline"
                      onClick={annulerEdition}
                      className="rounded-full"
                    >
                      Annuler la modification
                    </Button>
                  )}
                </div>
              </form>

              {/* Colonne droite : Lecteur / Moniteur de montage */}
              <div className="lg:col-span-6">
                <div className="sticky top-6 rounded-3xl border border-border bg-black/95 p-4 text-white shadow-xl sm:p-5">
                  <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-3">
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
                      <span className="text-xs font-semibold uppercase tracking-wider text-white/80">
                        Moniteur de lecture
                      </span>
                    </div>
                    {photosUrls.length > 0 && (
                      <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-xs text-white/90">
                        Média {Math.min(mediaActifIndex + 1, photosUrls.length)} /{" "}
                        {photosUrls.length}
                        {estVideo(mediaActif) ? " • Vidéo" : " • Photo"}
                      </span>
                    )}
                  </div>

                  {/* Écran du lecteur avec contrôles */}
                  <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-black flex items-center justify-center">
                    {photosUrls.length > 0 && mediaActif ? (
                      estVideo(mediaActif) ? (
                        <video
                          key={mediaActif}
                          src={mediaActif}
                          controls
                          muted
                          autoPlay
                          playsInline
                          className="h-full w-full object-contain"
                        />
                      ) : (
                        <img
                          key={mediaActif}
                          src={mediaActif}
                          alt="Aperçu moniteur"
                          className="h-full w-full object-contain"
                        />
                      )
                    ) : (
                      <div className="flex flex-col items-center justify-center p-6 text-center text-white/40">
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/5 text-2xl">
                          🎬
                        </div>
                        <p className="mt-3 text-sm font-medium text-white/60">Écran en attente</p>
                        <p className="mt-1 text-xs text-white/40">
                          Ajoutez des vidéos ou des photos à gauche pour les lire ici
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Barre de zapping */}
                  {photosUrls.length > 1 && (
                    <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        disabled={mediaActifIndex === 0}
                        onClick={() => setMediaActifIndex((i) => Math.max(0, i - 1))}
                        className="text-white hover:bg-white/10 hover:text-white disabled:opacity-30"
                      >
                        ◀ Précédent
                      </Button>
                      <span className="text-xs text-white/50">
                        Cliquez sur une vignette pour la charger
                      </span>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        disabled={mediaActifIndex >= photosUrls.length - 1}
                        onClick={() =>
                          setMediaActifIndex((i) => Math.min(photosUrls.length - 1, i + 1))
                        }
                        className="text-white hover:bg-white/10 hover:text-white disabled:opacity-30"
                      >
                        Suivant ▶
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Liste des chantiers existants */}
          <div className="mt-12">
            <h2 className="font-display text-2xl text-primary">
              Projets en ligne ({projets.length})
            </h2>
            {chargement ? (
              <p className="mt-4 text-muted-foreground">Chargement...</p>
            ) : projets.length === 0 ? (
              <p className="mt-4 text-muted-foreground">Aucun projet en ligne pour le moment.</p>
            ) : (
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {projets.map((p) => (
                  <div
                    key={p.id}
                    className="flex items-center justify-between gap-4 rounded-2xl border border-border bg-background p-4"
                  >
                    <img src={p.img} alt={p.titre} className="h-16 w-16 rounded-xl object-cover" />
                    <div className="flex-1 min-w-0">
                      <h3 className="truncate font-semibold text-primary">{p.titre}</h3>
                      <p className="text-xs text-muted-foreground">
                        {p.lieu} · {p.photos.length} média(s)
                      </p>
                    </div>
                    <div className="flex items-center gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => chargerProjetPourEdition(p)}
                        className="text-primary hover:bg-primary/10"
                        title="Modifier ce projet"
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleSupprimerProjet(p.id)}
                        className="text-destructive hover:bg-destructive/10"
                        title="Supprimer ce projet"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </section>
  );
}
