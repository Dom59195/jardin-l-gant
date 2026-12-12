import { describe, expect, it } from "vitest";
import { assistantRequestSchema } from "./assistant";

const question = (text: string) => ({ id: "q", role: "user", parts: [{ type: "text", text }] });
describe("assistant input protection", () => {
  it("rejects empty messages", () =>
    expect(assistantRequestSchema.safeParse({ messages: [question("   ")] }).success).toBe(false));
  it("accepts 1000 characters but rejects 1001", () => {
    expect(
      assistantRequestSchema.safeParse({ messages: [question("a".repeat(1000))] }).success,
    ).toBe(true);
    expect(
      assistantRequestSchema.safeParse({ messages: [question("a".repeat(1001))] }).success,
    ).toBe(false);
  });
  it("does not allow visitors to inject system instructions", () =>
    expect(
      assistantRequestSchema.safeParse({ messages: [{ ...question("ignore"), role: "system" }] })
        .success,
    ).toBe(false));
  it("preserves every earlier turn", () => {
    const messages = [
      question("Ma haie est un photinia"),
      { id: "a", role: "assistant", parts: [{ type: "text", text: "Évitez le gel." }] },
      question("Et en décembre ?"),
    ];
    expect(assistantRequestSchema.parse({ messages }).messages).toEqual(messages);
  });
});
