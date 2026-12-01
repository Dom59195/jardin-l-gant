import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export const genererDescriptionProjet = createServerFn({ method: "POST" })
  .inputValidator((d: { titre: string; type?: string; lieu?: string }) =>
    z
      .object({
        titre: z.string().trim().min(2).max(150),
        type: z.string().optional(),
        lieu: z.string().optional(),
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
      const { text } = await generateText({
        model: openai("openai/gpt-6-astra"),
        system:
          "Tu es le rédacteur pour le site vitrine de Blondel Jardin, artisan jardinier-paysagiste professionnel à Hérin et dans le Valenciennois (Nord). " +
          "Rédige une description de projet claire, valorisante et soignée, en 2 ou 3 phrases fluides (environ 40 à 60 mots). " +
          "Mets en valeur la qualité d'exécution (finition nette, alignement impeccable, respect des végétaux, propreté du chantier et évacuation des déchets verts). " +
          "Adopte un ton moderne, net et professionnel. Ne commence pas par 'Chez Blondel Jardin' ou 'Nous avons', va droit au but. Réponds en français.",
        prompt: `Chantier réalisé par Blondel Jardin :\n- Titre : "${data.titre}"\n- Prestation / Catégorie : ${data.type || "Entretien"}\n- Ville / Secteur : ${data.lieu || "Nord (59)"}\n\nRédige la description pour ce projet.`,
      });

      return { description: text.trim() };
    } catch (e) {
      console.error("genererDescriptionProjet", e);
      const status = (e as { statusCode?: number })?.statusCode;
      if (status === 402) {
        return { erreur: "Quota journalier d'IA atteint. Il se réinitialise cette nuit à 01h00." };
      }
      if (status === 429) {
        return { erreur: "Trop de demandes d'affilée, réessayez dans quelques secondes." };
      }
      return { erreur: "Impossible de générer la description pour l'instant." };
    }
  });
