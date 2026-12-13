import { uploadImageRenditions } from "@/lib/project-image-upload";
import { useEffect, useState, type FormEvent } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import {
  conseilSchema,
  articleToInput,
  blankConseil,
  type ConseilInput,
  type ConseilRow,
} from "@/lib/editorial-admin";
import { serviceImages, images } from "@/lib/editorial-content";
import { prestationsProjet } from "@/lib/prestations-projets";
import { AdvicePage } from "./editorial-pages";

const illustrations = {
  "Tonte de pelouse": images.conseilTonte,
  "Laurier-cerise": images.laurierCerise,
  Scarification: images.scarification,
  "Taille de haies": serviceImages.haies,
  Débroussaillage: serviceImages.debroussaillage,
  Entretien: serviceImages.entretien,
  Plantation: serviceImages.plantation,
};
export function AdminConseils() {
  const client = useQueryClient();
  const [rows, setRows] = useState<ConseilRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState<ConseilInput>(blankConseil);
  const [editing, setEditing] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [preview, setPreview] = useState(false);
  async function load() {
    setLoading(true);
    const { data, error } = await supabase
      .from("conseils")
      .select("*")
      .order("updated_at", { ascending: false })
      .limit(100);
    if (error) setMessage("Impossible de charger les conseils.");
    else setRows((data ?? []) as ConseilRow[]);
    setLoading(false);
  }
  useEffect(() => {
    void load();
  }, []);
  const save = useMutation({
    mutationFn: async (input: ConseilInput) => {
      const parsed = conseilSchema.parse(input);
      if (editing && parsed.slug !== editing)
        throw new Error("L’adresse existante doit être conservée.");
      const { error } = editing
        ? await supabase.from("conseils").update(parsed).eq("slug", editing)
        : await supabase.from("conseils").insert(parsed);
      if (error) throw new Error(error.message);
    },
    onSuccess: async () => {
      setMessage(
        form.statut === "publie"
          ? "Conseil rendu visible sur le site."
          : "Brouillon enregistré, invisible aux visiteurs.",
      );
      await Promise.all([
        client.invalidateQueries({ queryKey: ["conseils-publics"] }),
        client.invalidateQueries({ queryKey: ["conseil-public"] }),
      ]);
      setEditing(form.slug);
      void load();
    },
    onError: () =>
      setMessage("Enregistrement impossible. Vérifiez les champs et votre accès administrateur."),
  });
  const remove = useMutation({
    mutationFn: async (slug: string) => {
      const { error } = await supabase.from("conseils").delete().eq("slug", slug);
      if (error) throw error;
    },
    onSuccess: async () => {
      await Promise.all([
        client.invalidateQueries({ queryKey: ["conseils-publics"] }),
        client.invalidateQueries({ queryKey: ["conseil-public"] }),
      ]);
      setForm(blankConseil());
      setEditing(null);
      setMessage("Conseil supprimé.");
      void load();
    },
  });
  function updateContent(p: Partial<ConseilInput["contenu"]>) {
    setForm((f) => ({ ...f, contenu: { ...f.contenu, ...p } }));
  }
  function submit(e: FormEvent) {
    e.preventDefault();
    const result = conseilSchema.safeParse(form);
    if (!result.success) {
      setMessage(
        "Le conseil est incomplet. Vérifiez son adresse, le titre, la description (au moins 20 caractères), l’introduction, les sections, la photo et les sources.",
      );
      return;
    }
    if (
      form.statut === "publie" &&
      !window.confirm(
        "Rendre ce conseil visible aux visiteurs ? Relisez le contenu et ses sources avant de confirmer.",
      )
    )
      return;
    save.mutate(result.data);
  }
  return (
    <div className="mt-8 space-y-8">
      <div>
        <h2 className="font-display text-2xl text-primary">Conseils jardinage</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Enregistrez un brouillon, relisez-le, puis choisissez de le rendre visible. Les trois
          anciennes adresses sont conservées. Un article visible change immédiatement le contenu du
          site déjà publié ; cela ne publie pas les modifications de l’application.
        </p>
      </div>
      {message && (
        <p role="status" className="rounded-2xl bg-muted p-4 text-sm">
          {message}
        </p>
      )}
      <div className="flex flex-wrap gap-3">
        <Button
          onClick={() => {
            setEditing(null);
            setForm(blankConseil());
            setMessage("");
            setPreview(false);
          }}
          className="rounded-full"
        >
          Nouveau conseil
        </Button>
        <Button variant="outline" className="rounded-full" onClick={() => setPreview((p) => !p)}>
          {preview ? "Revenir au formulaire" : "Prévisualiser le conseil"}
        </Button>
      </div>
      {preview ? (
        <div className="rounded-3xl border border-border">
          <AdvicePage
            article={{
              ...form.contenu,
              slug: form.slug,
              title: form.titre,
              description: form.description,
              published_at: null,
              updated_at: null,
            }}
            preview
          />
        </div>
      ) : (
        <form
          onSubmit={submit}
          className="space-y-5 rounded-3xl border border-border bg-background p-5 sm:p-8"
        >
          <h3 className="font-display text-xl">
            {editing ? "Modifier le conseil" : "Nouveau brouillon"}
          </h3>
          <label className="block text-sm">
            Titre
            <Input
              value={form.titre}
              onChange={(e) => setForm((f) => ({ ...f, titre: e.target.value }))}
              maxLength={160}
              required
              className="mt-2"
            />
          </label>
          <label className="block text-sm">
            Adresse après /conseils/
            <Input
              value={form.slug}
              disabled={!!editing}
              onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))}
              placeholder="entretenir-pelouse-printemps"
              required
              className="mt-2"
            />
          </label>
          <p className="text-xs text-muted-foreground">
            L’adresse est fixe après création pour préserver les liens existants.
          </p>
          <label className="block text-sm">
            Description SEO
            <Textarea
              value={form.description}
              onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
              maxLength={350}
              required
              className="mt-2"
            />
          </label>
          <label className="block text-sm">
            Introduction
            <Textarea
              value={form.contenu.intro}
              onChange={(e) => updateContent({ intro: e.target.value })}
              required
              className="mt-2"
              rows={4}
            />
          </label>
          <label className="block text-sm">
            Illustration libre
            <select
              className="mt-2 w-full rounded-xl border border-border bg-background p-3"
              onChange={(e) => {
                const image = illustrations[e.target.value as keyof typeof illustrations];
                if (image) updateContent({ image });
              }}
              value={
                Object.entries(illustrations).find(
                  ([, img]) => img.large === form.contenu.image.large,
                )?.[0] ?? ""
              }
            >
              <option value="" disabled>
                Illustration actuelle
              </option>
              {Object.keys(illustrations).map((name) => (
                <option key={name}>{name}</option>
              ))}
            </select>
          </label>
          <label className="block text-sm">
            Ou votre propre photo
            <input
              type="file"
              accept="image/*"
              className="mt-2 block max-w-full text-sm"
              onChange={async (e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                const name = `conseil-${crypto.randomUUID()}.${file.name.split(".").pop()}`;
                const { data, error } = await supabase.storage.from("projets").upload(name, file);
                if (error || !data) {
                  setMessage("Envoi de la photo impossible.");
                  return;
                }
                const url = supabase.storage.from("projets").getPublicUrl(data.path).data.publicUrl;
                const rendition = await uploadImageRenditions(file);
                updateContent({
                  image: {
                    small: rendition?.small ?? url,
                    large: rendition?.large ?? url,
                    largeWidth: rendition?.largeWidth ?? 1280,
                    width: rendition?.width ?? 1280,
                    height: rendition?.height ?? 853,
                    share: "",
                    alt: "",
                    caption: "Photo Blondel Jardin",
                  },
                });
              }}
            />
          </label>
          <p className="text-xs text-muted-foreground">
            Utilisez uniquement une photo dont vous détenez les droits. Les crédits des
            illustrations restent conservés.
          </p>
          <label className="block text-sm">
            Description de l’image (ALT)
            <Input
              value={form.contenu.image.alt}
              maxLength={300}
              onChange={(e) =>
                updateContent({ image: { ...form.contenu.image, alt: e.target.value } })
              }
              required
              className="mt-2"
            />
          </label>
          <fieldset className="space-y-5">
            <legend className="font-semibold">Contenu — titres H2 et H3</legend>
            {form.contenu.sections.map((section, i) => (
              <div key={i} className="space-y-3 rounded-2xl bg-muted/40 p-4">
                <label className="block text-sm">
                  Titre H2 {i + 1}
                  <Input
                    value={section.title}
                    onChange={(e) =>
                      updateContent({
                        sections: form.contenu.sections.map((s, j) =>
                          j === i ? { ...s, title: e.target.value } : s,
                        ),
                      })
                    }
                    required
                    className="mt-2"
                  />
                </label>
                <label className="block text-sm">
                  Texte de la section {i + 1}
                  <Textarea
                    value={section.text}
                    onChange={(e) =>
                      updateContent({
                        sections: form.contenu.sections.map((s, j) =>
                          j === i ? { ...s, text: e.target.value } : s,
                        ),
                      })
                    }
                    required
                    rows={5}
                    className="mt-2"
                  />
                </label>
                {section.subsections?.map((sub, k) => (
                  <div key={k} className="space-y-3">
                    <label className="block text-sm">
                      Titre H3 {i + 1}.{k + 1}
                      <Input
                        value={sub.title}
                        onChange={(e) =>
                          updateContent({
                            sections: form.contenu.sections.map((s, j) =>
                              j === i
                                ? {
                                    ...s,
                                    subsections: s.subsections?.map((t, l) =>
                                      l === k ? { ...t, title: e.target.value } : t,
                                    ),
                                  }
                                : s,
                            ),
                          })
                        }
                        required
                      />
                    </label>
                    <label className="block text-sm">
                      Texte H3 {i + 1}.{k + 1}
                      <Textarea
                        value={sub.text}
                        onChange={(e) =>
                          updateContent({
                            sections: form.contenu.sections.map((s, j) =>
                              j === i
                                ? {
                                    ...s,
                                    subsections: s.subsections?.map((t, l) =>
                                      l === k ? { ...t, text: e.target.value } : t,
                                    ),
                                  }
                                : s,
                            ),
                          })
                        }
                        required
                      />
                    </label>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() =>
                        updateContent({
                          sections: form.contenu.sections.map((s, j) =>
                            j === i
                              ? { ...s, subsections: s.subsections?.filter((_, l) => l !== k) }
                              : s,
                          ),
                        })
                      }
                    >
                      Retirer ce H3
                    </Button>
                  </div>
                ))}
                <div className="flex flex-wrap gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() =>
                      updateContent({
                        sections: form.contenu.sections.map((s, j) =>
                          j === i
                            ? {
                                ...s,
                                subsections: [...(s.subsections ?? []), { title: "", text: "" }],
                              }
                            : s,
                        ),
                      })
                    }
                  >
                    Ajouter un H3
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    disabled={form.contenu.sections.length === 1}
                    onClick={() =>
                      updateContent({ sections: form.contenu.sections.filter((_, j) => j !== i) })
                    }
                  >
                    Retirer cette section
                  </Button>
                </div>
              </div>
            ))}
            <Button
              type="button"
              variant="outline"
              onClick={() =>
                updateContent({ sections: [...form.contenu.sections, { title: "", text: "" }] })
              }
            >
              Ajouter une section H2
            </Button>
          </fieldset>
          <label className="block text-sm">
            À retenir — une ligne par point
            <Textarea
              value={form.contenu.checklist.join("\n")}
              onChange={(e) => updateContent({ checklist: e.target.value.split("\n") })}
              className="mt-2"
            />
          </label>
          <label className="block text-sm">
            Prestation associée
            <select
              value={form.contenu.service}
              onChange={(e) =>
                updateContent({ service: e.target.value as ConseilInput["contenu"]["service"] })
              }
              className="mt-2 w-full rounded-xl border border-border bg-background p-3"
            >
              {prestationsProjet.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
            </select>
          </label>
          <fieldset className="space-y-3">
            <legend className="font-semibold">Sources en français</legend>
            {form.contenu.sources.map((s, i) => (
              <div key={i} className="space-y-2">
                <label className="block text-sm">
                  Nom de la source {i + 1}
                  <Input
                    value={s.label}
                    required
                    onChange={(e) =>
                      updateContent({
                        sources: form.contenu.sources.map((t, j) =>
                          j === i ? { ...t, label: e.target.value } : t,
                        ),
                      })
                    }
                  />
                </label>
                <label className="block text-sm">
                  Lien de la source {i + 1}
                  <Input
                    type="url"
                    value={s.url}
                    required
                    onChange={(e) =>
                      updateContent({
                        sources: form.contenu.sources.map((t, j) =>
                          j === i ? { ...t, url: e.target.value } : t,
                        ),
                      })
                    }
                  />
                </label>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() =>
                    updateContent({ sources: form.contenu.sources.filter((_, j) => j !== i) })
                  }
                >
                  Retirer la source
                </Button>
              </div>
            ))}
            <Button
              type="button"
              variant="outline"
              onClick={() =>
                updateContent({ sources: [...form.contenu.sources, { label: "", url: "" }] })
              }
            >
              Ajouter une source
            </Button>
          </fieldset>
          <label className="block text-sm">
            Visibilité
            <select
              value={form.statut}
              onChange={(e) =>
                setForm((f) => ({ ...f, statut: e.target.value as ConseilInput["statut"] }))
              }
              className="mt-2 w-full rounded-xl border border-border bg-background p-3"
            >
              <option value="brouillon">Brouillon — invisible aux visiteurs</option>
              <option value="publie">Visible — après relecture et confirmation</option>
            </select>
          </label>
          <Button disabled={save.isPending} type="submit" className="rounded-full">
            {save.isPending ? "Enregistrement…" : "Enregistrer le conseil"}
          </Button>
        </form>
      )}
      <div className="space-y-3">
        <h3 className="font-display text-xl">Vos conseils ({rows.length})</h3>
        {loading ? (
          <p>Chargement des conseils…</p>
        ) : (
          rows.map((row) => (
            <div
              key={row.slug}
              className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border p-4"
            >
              <div className="min-w-0">
                <p className="font-semibold">{row.titre}</p>
                <p className="text-xs text-muted-foreground">
                  {row.statut === "publie" ? "Visible" : "Brouillon"} · /conseils/{row.slug}
                  {row.published_at
                    ? ` · Publication : ${new Date(row.published_at).toLocaleDateString("fr-FR")}`
                    : " · Date historique inconnue"}
                </p>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  onClick={() => {
                    setEditing(row.slug);
                    setForm(articleToInput(row));
                    setPreview(false);
                    setMessage("");
                  }}
                >
                  Modifier
                </Button>
                <Button
                  variant="outline"
                  disabled={remove.isPending}
                  onClick={() => {
                    if (confirm("Supprimer ce conseil et son adresse publique ?"))
                      remove.mutate(row.slug);
                  }}
                >
                  Supprimer
                </Button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
