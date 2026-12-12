import { createUIMessageStream, createUIMessageStreamResponse } from "ai";
import { GatewayError, streamResponse } from "@lovable.dev/ai-gateway";
import { assistantInstructions, assistantRequestSchema } from "./assistant";

function safeError(error: unknown): string {
  if (error instanceof GatewayError) {
    console.error("Assistant gateway", {
      code: error.code,
      ids: error.ids,
      outcome: error.outcome,
    });
    if (error.code === "rate_limited")
      return "L’assistant reçoit trop de questions. Réessayez un peu plus tard.";
    if (error.code === "payment_required")
      return "L’assistant est momentanément indisponible. Vous pouvez nous contacter directement.";
    if (error.code === "configuration_error" || error.code === "authentication_error")
      return "L’assistant n’est pas disponible pour le moment. Contactez Blondel Jardin au 07 83 55 19 69.";
  }
  return "La réponse n’a pas pu être terminée. Votre question est conservée ; réessayez plus tard.";
}

const failure = (message: string, status: number) =>
  new Response(message, {
    status,
    headers: { "Cache-Control": "no-store", "Content-Type": "text/plain; charset=utf-8" },
  });

export async function handleAssistant(request: Request): Promise<Response> {
  const origin = request.headers.get("origin");
  const url = new URL(request.url);
  if (!origin || origin !== url.origin || request.headers.get("sec-fetch-site") === "cross-site")
    return failure("Cette demande n’est pas autorisée.", 403);
  if (!request.headers.get("content-type")?.includes("application/json"))
    return failure("Demande invalide.", 415);
  // Read with a byte limit before parsing, including chunked bodies.
  const reader = request.body?.getReader();
  if (!reader) return failure("Ajoutez une question.", 400);
  let bytes = 0;
  const chunks: Uint8Array[] = [];
  while (true) {
    const item = await reader.read();
    if (item.done) break;
    bytes += item.value.byteLength;
    if (bytes > 72000) {
      await reader.cancel();
      return failure("Conversation trop longue. Commencez une nouvelle discussion.", 413);
    }
    chunks.push(item.value);
  }
  const body = new Uint8Array(bytes);
  let offset = 0;
  for (const chunk of chunks) {
    body.set(chunk, offset);
    offset += chunk.byteLength;
  }
  let raw: unknown;
  try {
    raw = JSON.parse(new TextDecoder().decode(body));
  } catch {
    return failure("Demande invalide.", 400);
  }
  const parsed = assistantRequestSchema.safeParse(raw);
  if (!parsed.success)
    return failure(
      "Question invalide ou conversation trop longue. Limitez votre question à 1 000 caractères.",
      400,
    );
  try {
    // The platform supplies this IP header; never accept a client-supplied identity in the body.
    const ip = request.headers.get("cf-connecting-ip") ?? "shared-unidentified-connection";
    const digest = await crypto.subtle.digest(
      "SHA-256",
      new TextEncoder().encode(`${new Date().toISOString().slice(0, 10)}:${ip}`),
    );
    const fingerprint = Array.from(new Uint8Array(digest), (byte) =>
      byte.toString(16).padStart(2, "0"),
    ).join("");
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: allowed, error } = await supabaseAdmin.rpc("claim_assistant_question", {
      _fingerprint: fingerprint,
    });
    if (error) return failure("L’assistant est momentanément indisponible.", 503);
    if (!allowed)
      return new Response(
        "La limite de questions est atteinte. Réessayez plus tard ou contactez Blondel Jardin.",
        { status: 429, headers: { "Retry-After": "60", "Cache-Control": "no-store" } },
      );
    const native = await streamResponse({
      model: "openai/gpt-6-astra",
      instructions: assistantInstructions(
        new Date().toLocaleDateString("fr-FR", { timeZone: "Europe/Paris" }),
      ),
      input: parsed.data.messages.map((message) => ({
        role: message.role,
        content: message.parts.map((part) => part.text).join(""),
      })),
      reasoning: { effort: "low" },
      max_output_tokens: 1200,
      text: { verbosity: "low" },
    });
    const stream = createUIMessageStream({
      execute: async ({ writer }) => {
        const id = crypto.randomUUID();
        writer.write({ type: "start", messageId: crypto.randomUUID() });
        writer.write({ type: "text-start", id });
        let completed = false;
        let hasText = false;
        for await (const event of native) {
          if (
            event.type === "response.output_text.delta" ||
            event.type === "response.refusal.delta"
          ) {
            hasText = true;
            writer.write({ type: "text-delta", id, delta: event.delta });
          }
          if (event.type === "response.completed") completed = true;
          // Gateway failures throw during iteration; incomplete responses need an explicit check.
          if (event.type === "response.incomplete")
            throw new Error("Assistant generation incomplete");
        }
        if (!completed || !hasText) throw new Error("Assistant response missing");
        writer.write({ type: "text-end", id });
        writer.write({ type: "finish", finishReason: "stop" });
      },
      onError: safeError,
    });
    return createUIMessageStreamResponse({ stream, headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    return failure(safeError(error), 503);
  }
}
