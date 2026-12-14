
import { createServerFn } from "@tanstack/react-start";
import { devisSchema } from "./devis";
import { estimationRequestSchema, estimationResultSchema, estimationSummary, chantierSummary, manualEstimation, estimationAutomatiqueServices } from "./estimation";

export const envoyerDevis = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => devisSchema.parse(input))
  .handler(async ({ data }) => {
    if (data.website) throw new Error("Demande refusée.");

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const prestationsEstimables = data.prestations.filter((service) => estimationAutomatiqueServices.includes(service as (typeof estimationAutomatiqueServices)[number]));
    const request = estimationRequestSchema.safeParse({ ...data, prestations: prestationsEstimables });
    const { estimerChantier } = await import("./estimation.server");
    const estimate = prestationsEstimables.length > 0 && request.success ? await estimerChantier(request.data) : manualEstimation("Demande de devis sans estimation automatique ; étude personnalisée nécessaire.");
    const { data: saved, error } = await supabaseAdmin.rpc("submit_quote_estimated", {
      _id: data.id,
      _nom: data.nom,
      _email: data.email,
      _telephone: data.telephone,
      _message: data.message,
      _prestations: data.prestations,
      _prestation_confirmee: data.prestationConfirmee,
      _caracteristiques: data.caracteristiques,
      _estimation: estimate,
      _photo_paths: [],
    });

    if (error) {
      throw new Error("Impossible d'enregistrer votre demande. Réessayez dans quelques minutes ou appelez-nous.");
    }

    const savedEstimate = estimationResultSchema.safeParse(saved);
    const estimation = savedEstimate.success ? savedEstimate.data : manualEstimation("Cette demande existante ne contient pas d’estimation enregistrée.");

    try {
      const attachments = data.photos.map((photo) => {
        const content = Buffer.from(photo.contentBase64, "base64");
        if (content.byteLength !== photo.size) throw new Error("Une photo est invalide ou incomplète.");
        return { filename: photo.filename, content, content_type: photo.contentType };
      });
      const { sendTemplateEmail } = await import("@/lib/email-templates/send-email");
      await sendTemplateEmail("nouveau-devis", "cblondel26@gmail.com", {
        attachments,
        templateData: {
          nom: data.nom,
          email: data.email,
          telephone: data.telephone,
          prestations: data.prestations,
          message: data.message,
          estimation: estimationSummary(estimation),
          caracteristiques: chantierSummary(data.caracteristiques, estimation),
        },
        idempotencyKey: `nouveau-devis-${data.id}`,
      });
    } catch (e) {
      console.error("Envoi de l'e-mail de devis impossible :", e);
    }

    let recapSent = false;
    if (data.email && data.email !== "non-renseigne@client.fr") {
      try {
        const { sendTemplateEmail } = await import("@/lib/email-templates/send-email");
        const recap = await sendTemplateEmail("recap-devis", data.email, {
          templateData: { nom: data.nom, prestations: data.prestations, message: data.message, estimation: estimationSummary(estimation), caracteristiques: chantierSummary(data.caracteristiques, estimation) },
          idempotencyKey: `recap-devis-${data.id}`,
        });
        recapSent = recap.sent;
      } catch (e) { console.error("Récapitulatif du devis non envoyé :", e); }
    }
    return { saved: true, estimation, recapSent };
  });
