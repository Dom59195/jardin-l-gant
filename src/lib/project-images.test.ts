import { describe, it, expect } from "vitest";
import { projectImageProps } from "./project-images";
import { existingProjectRenditions } from "./project-renditions";
describe("Photos originales et versions légères", () => {
  it("utilise les copies légères sans modifier la référence de l’original", () => {
    const original = Object.keys(existingProjectRenditions)[0];
    if (!original) throw new Error("Couverture absente");
    const props = projectImageProps(original);
    expect(props.src).toMatch(/\.webp$/);
    expect(props.src).not.toBe(original);
    expect(existingProjectRenditions[original]?.large).toBe(props.src);
    expect(props.srcSet).toContain("640w");
  });
  it("utilise les nouvelles copies enregistrées avec un projet", () => {
    const r = {
      small: "/small.webp",
      large: "/large.webp",
      smallWidth: 640,
      largeWidth: 1280,
      width: 4000,
      height: 3000,
    };
    expect(projectImageProps("/original.jpg", { "/original.jpg": { renditions: r } })).toEqual({
      src: "/large.webp",
      srcSet: "/small.webp 640w, /large.webp 1280w",
      sizes: expect.any(String),
      width: 4000,
      height: 3000,
    });
  });
  it("conserve un ancien original lorsqu’aucune copie n’existe", () => {
    expect(projectImageProps("/autre.jpg").src).toBe("/autre.jpg");
  });
});
