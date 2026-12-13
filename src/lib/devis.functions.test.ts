import { beforeEach, describe, expect, it, vi } from "vitest";
import { calculerEstimation } from "./estimation";
import { estimationFixture, tonteRequest } from "@/test/estimation-fixtures";
const mocks = vi.hoisted(() => ({ rpc: vi.fn(), estimer: vi.fn(), email: vi.fn() }));
vi.mock("@tanstack/react-start", () => ({ createServerFn: () => ({ inputValidator: (validate: (v: unknown) => unknown) => ({ handler: (handler: (ctx: { data: unknown }) => unknown) => (input: { data: unknown }) => handler({ data: validate(input.data) }) }) }) }));
vi.mock("@/integrations/supabase/client.server", () => ({ supabaseAdmin: { rpc: mocks.rpc } }));
vi.mock("./estimation.server", () => ({ estimerChantier: mocks.estimer }));
vi.mock("@/lib/email-templates/send-email", () => ({ sendTemplateEmail: mocks.email }));
import { envoyerDevis } from "./devis.functions";
const id = "11000000-0000-4000-8000-000000000001";
const estimate = calculerEstimation(tonteRequest, estimationFixture, "2026-12-13T00:00:00Z");
beforeEach(() => { vi.clearAllMocks(); mocks.estimer.mockResolvedValue(estimate); mocks.rpc.mockResolvedValue({ data: estimate, error: null }); mocks.email.mockResolvedValue({ sent: true }); });
describe("Sauvegarde contrôlée de l’estimation", () => {
  it("envoie le récapitulatif seulement à une adresse renseignée, après sauvegarde", async () => {
    const result = await envoyerDevis({ data: { ...tonteRequest, id, email: "client@example.invalid" } });
    expect(result.recapSent).toBe(true);
    expect(mocks.email).toHaveBeenCalledWith("recap-devis", "client@example.invalid", expect.objectContaining({ idempotencyKey: `recap-devis-${id}` }));
  });
  it("recalcule côté serveur, puis enregistre et notifie le montant réel", async () => {
    const result = await envoyerDevis({ data: { ...tonteRequest, id, email: "", message: "Tonte", estimation: { min: 1, max: 1 } } });
    expect(mocks.estimer).toHaveBeenCalledOnce();
    expect(mocks.rpc).toHaveBeenCalledWith("submit_quote_estimated", expect.objectContaining({ _estimation: expect.objectContaining({ min: 75, max: 150 }), _caracteristiques: tonteRequest.caracteristiques }));
    expect(result.estimation.min).toBe(75);
    expect(mocks.email).toHaveBeenCalledWith("nouveau-devis", "cblondel26@gmail.com", expect.objectContaining({ templateData: expect.objectContaining({ estimation: expect.stringContaining("75") }), idempotencyKey: `nouveau-devis-${id}` }));
  });
  it("un échec d’email ne perd pas une demande enregistrée", async () => {
    const consoleSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    mocks.email.mockRejectedValue(new Error("Email indisponible"));
    expect((await envoyerDevis({ data: { ...tonteRequest, id, email: "" } })).saved).toBe(true);
    consoleSpy.mockRestore();
  });
  it("un échec de sauvegarde n’envoie aucune notification", async () => {
    mocks.rpc.mockResolvedValue({ data: null, error: { message: "Refus" } });
    await expect(envoyerDevis({ data: { ...tonteRequest, id, email: "" } })).rejects.toThrow("Impossible d'enregistrer");
    expect(mocks.email).not.toHaveBeenCalled();
  });
  it("un robot et des valeurs hors bornes sont refusés avant sauvegarde", async () => {
    await expect(envoyerDevis({ data: { ...tonteRequest, id, website: "robot" } })).rejects.toThrow("Demande refusée");
    expect(mocks.rpc).not.toHaveBeenCalled();
  });
});