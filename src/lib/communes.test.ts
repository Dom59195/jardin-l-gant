import { describe, expect, it } from "vitest";
import { libelleCommune, suggererCommunes } from "./communes";

describe("Suggestions des communes", () => {
  it("retrouve Hérin malgré la faute Erhin", () => {
    expect(suggererCommunes("Erhin").map((c) => c.nom)).toContain("Hérin");
  });
  it("complète une ville dès les premières lettres", () => {
    expect(suggererCommunes("valenc")[0]?.nom).toBe("Valenciennes");
  });
  it("ignore les accents", () => {
    expect(suggererCommunes("herin")[0]?.nom).toBe("Hérin");
  });
  it("associe Hérin à son code postal officiel", () => {
    const herin = suggererCommunes("herin")[0];
    expect(herin).toBeDefined();
    if (!herin) throw new Error("Hérin absent");
    expect(libelleCommune(herin)).toBe("Hérin (59195)");
  });
});