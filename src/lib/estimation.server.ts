import { supabaseAdmin } from "@/integrations/supabase/client.server";
import { calculerEstimation, estimationConfigSchema, manualEstimation, type EstimationRequest } from "./estimation";

export async function chargerReglesEstimation() {
  const { data, error } = await supabaseAdmin.from("estimation_settings").select("config,updated_at").eq("id", true).single();
  const parsed = estimationConfigSchema.safeParse(data?.config);
  if (error || !parsed.success || !data) { console.error("Règles d’estimation indisponibles ou invalides."); return null; }
  return { config: parsed.data, updatedAt: data.updated_at };
}
export async function estimerChantier(input: EstimationRequest) {
  const rules = await chargerReglesEstimation();
  return rules ? calculerEstimation(input, rules.config, rules.updatedAt) : manualEstimation("Une étude personnalisée est nécessaire ; les paramètres ne sont pas disponibles.");
}