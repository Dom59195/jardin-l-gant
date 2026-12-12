import { beforeEach, describe, expect, it, vi } from "vitest";

const { rpc, inference } = vi.hoisted(() => ({ rpc: vi.fn(), inference: vi.fn() }));
vi.mock("@/integrations/supabase/client.server", () => ({ supabaseAdmin: { rpc } }));
vi.mock("@lovable.dev/ai-gateway", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@lovable.dev/ai-gateway")>()),
  streamResponse: inference,
}));
import { handleAssistant } from "./assistant.server";

const request = (text = "Quand tailler mon photinia ?", origin = "https://blondeljardin.com") =>
  new Request("https://blondeljardin.com/api/public/assistant", {
    method: "POST",
    headers: { Origin: origin, "Content-Type": "application/json" },
    body: JSON.stringify({
      messages: [{ id: "question", role: "user", parts: [{ type: "text", text }] }],
    }),
  });

describe("assistant server protection", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });
  it("refuses another website before inference", async () => {
    expect((await handleAssistant(request("Une question", "https://other.example"))).status).toBe(
      403,
    );
    expect(inference).not.toHaveBeenCalled();
    expect(rpc).not.toHaveBeenCalled();
  });
  it("refuses overlong questions before inference", async () => {
    expect((await handleAssistant(request("a".repeat(1001)))).status).toBe(400);
    expect(inference).not.toHaveBeenCalled();
  });
  it("does not spend AI credits when the atomic quota is exhausted", async () => {
    rpc.mockResolvedValue({ data: false, error: null });
    expect((await handleAssistant(request())).status).toBe(429);
    expect(rpc).toHaveBeenCalledWith("claim_assistant_question", {
      _fingerprint: expect.stringMatching(/^[a-f0-9]{64}$/),
    });
    expect(inference).not.toHaveBeenCalled();
  });
  it("fails closed when quota checking is unavailable", async () => {
    rpc.mockResolvedValue({ data: null, error: { message: "unavailable" } });
    expect((await handleAssistant(request())).status).toBe(503);
    expect(inference).not.toHaveBeenCalled();
  });
});
