import { useEffect, useState, type FormEvent } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { publicPagePaths, seoPageSchema, type SeoPage } from "@/lib/editorial-admin";
import { SITE_ORIGIN } from "@/lib/seo";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";
type HtmlCheck = {
  title: string;
  description: string;
  h1: number;
  canonical: string;
  robots: string;
};
export function AdminSeo() {
  const client = useQueryClient();
  const [loading, setLoading] = useState(true);
  const [paths, setPaths] = useState(publicPagePaths);
  const [rows, setRows] = useState<SeoPage[]>([]);
  const [path, setPath] = useState("/");
  const [form, setForm] = useState<SeoPage>({
    path: "/",
    title: "",
    description: "",
    noindex: false,
  });
  const [check, setCheck] = useState<HtmlCheck | null>(null);
  const [message, setMessage] = useState("");
  const [checking, setChecking] = useState(false);
  async function load() {
    const [seo, articles] = await Promise.all([
      supabase.from("seo_pages").select("*").limit(200),
      supabase.from("conseils").select("slug").limit(100),
    ]);
    if (seo.error || articles.error) {
      setMessage("Lecture SEO impossible. Vérifiez votre accès administrateur.");
      setLoading(false);
      return;
    }
    setRows(seo.data ?? []);
    setPaths([...publicPagePaths, ...(articles.data ?? []).map((a) => `/conseils/${a.slug}`)]);
    setLoading(false);
  }
  useEffect(() => {
    void load();
  }, []);
  useEffect(() => {
    setForm(
      rows.find((r) => r.path === path) ?? { path, title: "", description: "", noindex: false },
    );
    setCheck(null);
  }, [path, rows]);
  const mutation = useMutation({
    mutationFn: async (input: SeoPage) => {
      const parsed = seoPageSchema.parse(input);
      if (!paths.includes(parsed.path)) throw new Error("Page inconnue");
      const { error } = await supabase.from("seo_pages").upsert(parsed);
      if (error) throw error;
    },
    onSuccess: async () => {
      setMessage(
        "Métadonnées enregistrées. Le contrôle ci-dessous lit l’aperçu, pas l’index de Google.",
      );
      await client.invalidateQueries({ queryKey: ["seo-page"] });
      void load();
    },
    onError: () => setMessage("Impossible d’enregistrer les métadonnées."),
  });
  async function inspect() {
    setChecking(true);
    setCheck(null);
    try {
      const response = await fetch(path, { cache: "no-store" });
      if (!response.ok) throw new Error("Page inaccessible");
      const doc = new DOMParser().parseFromString(await response.text(), "text/html");
      setCheck({
        title: doc.title,
        description: doc.querySelector('meta[name="description"]')?.getAttribute("content") ?? "",
        h1: doc.querySelectorAll("h1").length,
        canonical: doc.querySelector('link[rel="canonical"]')?.getAttribute("href") ?? "Absente",
        robots:
          doc.querySelector('meta[name="robots"]')?.getAttribute("content") ??
          "Pas de noindex déclaré",
      });
    } catch {
      setMessage(
        "Page non disponible dans l’aperçu : les brouillons ne sont pas accessibles publiquement.",
      );
    } finally {
      setChecking(false);
    }
  }
  function submit(e: FormEvent) {
    e.preventDefault();
    if (
      form.noindex &&
      !confirm("Masquer cette page aux moteurs de recherche et la retirer du sitemap ?")
    )
      return;
    mutation.mutate(form);
  }
  return (
    <div className="mt-8 space-y-6">
      <h2 className="font-display text-2xl text-primary">Référencement des pages</h2>
      <p className="max-w-3xl text-sm leading-6 text-muted-foreground">
        Les titres et descriptions actuels restent utilisés si les champs sont vides. La canonique
        reste l’adresse de la page. Aucun score ni chiffre Google n’est inventé. L’indexation Google
        est inconnue ici. Les changements enregistrés s’appliqueront au site publié lorsque cette
        nouvelle version sera publiée ; les changements ultérieurs des contenus sauvegardés seront
        immédiats.
      </p>
      {message && (
        <p role="status" className="rounded-2xl bg-muted p-4 text-sm">
          {message}
        </p>
      )}
      <label className="block text-sm">
        Page à gérer
        <select
          className="mt-2 w-full rounded-xl border border-border bg-background p-3"
          disabled={loading}
          value={path}
          onChange={(e) => setPath(e.target.value)}
        >
          {paths.map((p) => (
            <option key={p}>{p}</option>
          ))}
        </select>
      </label>
      <p className="break-all text-sm text-muted-foreground">
        URL : {SITE_ORIGIN}
        {path}
      </p>
      <form onSubmit={submit} className="rounded-3xl border border-border p-5 sm:p-8">
        <fieldset disabled={loading} className="space-y-5">
          <label className="block text-sm">
            Titre SEO personnalisé
            <Input
              value={form.title}
              onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
              maxLength={160}
              className="mt-2"
              placeholder="Vide : conserver le titre actuel"
            />
          </label>
          <label className="block text-sm">
            Description SEO personnalisée
            <Textarea
              value={form.description}
              onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
              maxLength={350}
              className="mt-2"
              placeholder="Vide : conserver la description actuelle"
            />
          </label>
          <label className="flex items-center gap-3 text-sm">
            <input
              type="checkbox"
              checked={form.noindex}
              onChange={(e) => setForm((f) => ({ ...f, noindex: e.target.checked }))}
            />
            Masquer cette page aux moteurs de recherche (noindex)
          </label>
          <p className="text-xs text-muted-foreground">
            Dernier changement de métadonnées :{" "}
            {form.updated_at
              ? new Date(form.updated_at).toLocaleString("fr-FR")
              : "Aucune date connue"}
            . Ce n’est pas la date de modification du contenu.
          </p>
          <Button type="submit" disabled={mutation.isPending} className="rounded-full">
            Enregistrer les métadonnées
          </Button>
        </fieldset>
      </form>
      <Button
        onClick={() => void inspect()}
        disabled={checking}
        variant="outline"
        className="rounded-full"
      >
        {checking ? "Contrôle en cours…" : "Contrôler le HTML de l’aperçu"}
      </Button>
      {check && (
        <dl className="space-y-3 rounded-2xl bg-muted/40 p-5 text-sm">
          <dt className="font-semibold">Titre réellement rendu</dt>
          <dd>{check.title}</dd>
          <dt className="font-semibold">Description réellement rendue</dt>
          <dd>{check.description}</dd>
          <dt className="font-semibold">Titres H1</dt>
          <dd>{check.h1}</dd>
          <dt className="font-semibold">Canonique</dt>
          <dd className="break-all">{check.canonical}</dd>
          <dt className="font-semibold">Indexabilité configurée dans le HTML</dt>
          <dd>{check.robots}</dd>
          <dt className="font-semibold">Indexation Google</dt>
          <dd>Inconnue — nécessite Google Search Console</dd>
        </dl>
      )}
      <div className="border-t border-border pt-5 text-sm leading-7">
        <h3 className="font-semibold">Vérifier dans Google Search Console</h3>
        <p>
          Utilisez une propriété vérifiée couvrant https://blondeljardin.com. Dans Sitemaps,
          renseignez https://blondeljardin.com/sitemap.xml. Dans Inspection de l’URL, examinez
          l’accueil, les prestations et les conseils visibles. Aucune soumission ni demande
          d’indexation n’a été réalisée ici.
        </p>
      </div>
    </div>
  );
}
