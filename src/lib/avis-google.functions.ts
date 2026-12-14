import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const inputSchema = z.object({ clientId: z.string().uuid(), accessToken: z.string().min(20).max(4096) });

export const envoyerDemandeAvis = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => inputSchema.parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: auth, error: authError } = await supabaseAdmin.auth.getUser(data.accessToken);
    if (authError || !auth.user) throw new Error("Session invalide. Reconnectez-vous.");
    const { data: role, error: roleError } = await (supabaseAdmin as any).from("user_roles").select("role").eq("user_id", auth.user.id).eq("role", "admin").maybeSingle();
    if (roleError || !role) throw new Error("Action réservée à l’administrateur.");

    const { data: client, error: clientError } = await (supabaseAdmin as any).from("clients_avis").select("*").eq("id", data.clientId).maybeSingle();
    if (clientError || !client) throw new Error("Client introuvable.");
    if (client.avis_envoye_at) throw new Error("La demande d’avis a déjà été envoyée à ce client.");
    if (client.avis_en_cours) throw new Error("Un envoi est déjà en cours pour ce client.");

    const { data: claim, error: claimError } = await (supabaseAdmin as any).from("clients_avis").update({ avis_en_cours: true }).eq("id", data.clientId).is("avis_envoye_at", null).eq("avis_en_cours", false).select("id").maybeSingle();
    if (claimError || !claim) throw new Error("L’envoi est déjà lancé ou la demande a déjà été envoyée.");

    try {
      const { sendTemplateEmail } = await import("@/lib/email-templates/send-email");
      const result = await sendTemplateEmail("demande-avis-google", client.email, { templateData: { nom: client.nom }, idempotencyKey: "avis-google-" + client.id });
      if (!result.sent) throw new Error("L’adresse e-mail du client ne peut pas recevoir de message.");
      const { error: updateError } = await (supabaseAdmin as any).from("clients_avis").update({ avis_envoye_at: new Date().toISOString(), avis_en_cours: false }).eq("id", client.id);
      if (updateError) throw new Error("E-mail envoyé, mais impossible d’enregistrer son statut. Vérifiez le suivi avant tout nouvel envoi.");
      return { sent: true };
    } catch (error) {
      await (supabaseAdmin as any).from("clients_avis").update({ avis_en_cours: false }).eq("id", client.id).is("avis_envoye_at", null);
      throw error;
    }
  });
