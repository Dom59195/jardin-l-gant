import { createServerFn } from "@tanstack/react-start";
import { estimationRequestSchema, type EstimationOption } from "./estimation";

export const estimerDevis = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => estimationRequestSchema.parse(input))
  .handler(async ({ data }) => {
    const { estimerChantier } = await import("./estimation.server");
    return estimerChantier(data);
  });
// Only field definitions leave the server, never the private tariff configuration.
export const getEstimationOptions = createServerFn({ method: "GET" }).handler(async (): Promise<EstimationOption[]> => {
  const { chargerReglesEstimation } = await import("./estimation.server");
  const rules = await chargerReglesEstimation();
  return rules?.config.rules.map(({ service, unit, manual }) => ({ service, unit, manual })) ?? [];
});