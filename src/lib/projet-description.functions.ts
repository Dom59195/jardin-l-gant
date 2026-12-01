import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export const genererDescriptionProjet = createServerFn({ method: "POST" })
  .inputValidator((d: { titre: string; type?: string; lieu?: string; photos?: string[] }) =>
    z
      .object({
        titre: z.string().trim().min(2).max(150),
        type: z.string().optional(),
        lieu: z.string().optional(),
        photos: z.array(z.string()).optional(),
      })
      .parse(d),
  )
  .handler(async ({ data }): Promise<{ description?: string; erreur?: string }> => {
    const key = process.env["LOVABLE_API_KEY"];
    if (!key) return { erreur: "Clé d'accès IA non configurée." };

    const { createOpenAI } = await import("@ai-sdk/openai");
    const { generateText } = await import("ai");

    const openai = createOpenAI({
      baseURL: "https://ai.gateway.lovable.dev/v1",
      apiKey: key,
      headers: { "Lovable-API-Key": key, "X-Lovable-AIG-SDK": "vercel-ai-sdk" },
    });

    try {
      // Filtrer les images valides (en ignorant les vidéos)
      const imagesUrls = (data.photos || [])
        .filter((url) => !url.match(/\.(mp4|webm|mov)$/i) && url.startsWith("http"))
        .slice(0, 2);

      const userContent: Array<{ type: "text"; text: string } | { type: "image"; image: URL }> = [
        {
          type: "text",
          text: `Projet réalisé par l'entreprise Blondel Jardin :\n- Titre du chantier : "${data.titre}"\n- Catégorie : ${data.type || "Entretien"}\n- Localisation : ${data.lieu || "Nord (59)"}\n${imagesUrls.length > 0 ? "Regarde également les photos ci-jointes pour décrire précisément le travail accompli." : ""}\n\nRédige la description du projet.`,
        },
      ];

      for (const url of imagesUrls) {
        try {
          userContent.push({ type: "image", image: new URL(url) });
        } catch {
          // ignore si url mal formée
        }
      }

      const { text } = await generateText({
        model: openai("openai/gpt-6-astra"),
        system:
          "Tu es le rédacteur pour le site vitrine de Blondel Jardin, artisan jardinier-paysagiste professionnel à Hérin et dans le Valenciennois (Nord). " +
          "Rédige une description de projet claire, valorisante et soignée, en 2 ou 3 phrases fluides (environ 40 à 60 mots). " +
          "Mets en valeur la qualité d'exécution (finition soignée, alignement, respect des végétaux, propreté du chantier et évacuation des déchets verts). " +
          "Adopte un ton moderne, net et professionnel. Ne commence pas par 'Chez Blondel Jardin' ou 'Nous avons', va droit au but. Réponds en français.",
        messages: [{ role: "user", content: userContent }],
      });

      return { description: text.trim() };
    } catch (e) {
      console.error("genererDescriptionProjet", e);
      return { erreur: "Impossible de générer la description pour l'instant." };
    }
  });
