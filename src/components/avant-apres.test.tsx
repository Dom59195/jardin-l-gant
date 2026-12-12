import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AvantApres } from "./avant-apres";

describe("Comparateur avant/après", () => {
  let callback: FrameRequestCallback | undefined;
  const requestFrame = vi.fn((next: FrameRequestCallback) => { callback = next; return 1; });
  const cancelFrame = vi.fn();

  beforeEach(() => {
    callback = undefined;
    requestFrame.mockClear();
    cancelFrame.mockClear();
    vi.stubGlobal("requestAnimationFrame", requestFrame);
    vi.stubGlobal("cancelAnimationFrame", cancelFrame);
    vi.stubGlobal("PointerEvent", MouseEvent);
  });
  afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

  function setup() {
    render(<AvantApres />);
    const input = screen.getByRole("slider") as HTMLInputElement;
    const zone = input.parentElement;
    if (!zone) throw new Error("Comparateur absent");
    const bounds = vi.spyOn(zone, "getBoundingClientRect").mockReturnValue({
      left: 10, width: 200, right: 210, top: 0, bottom: 100, height: 100, x: 10, y: 0, toJSON: () => ({}),
    });
    Object.assign(zone, { setPointerCapture: vi.fn(), hasPointerCapture: () => true, releasePointerCapture: vi.fn() });
    const pointer = (type: string, x: number, y = 0, pointerType = "mouse") => {
      const event = new MouseEvent(type, { bubbles: true, clientX: x, clientY: y, button: 0 });
      Object.defineProperties(event, { pointerId: { value: 1 }, isPrimary: { value: true }, pointerType: { value: pointerType } });
      fireEvent(zone, event);
    };
    const flush = () => { const next = callback; callback = undefined; act(() => next?.(0)); };
    return { input, zone, bounds, pointer, flush };
  }

  it("regroupe les déplacements dans une seule image sans relire les dimensions", () => {
    const { input, bounds, pointer, flush } = setup();
    pointer("pointerdown", 110);
    pointer("pointermove", 130);
    pointer("pointermove", 170);
    expect(requestFrame).toHaveBeenCalledTimes(1);
    expect(bounds).toHaveBeenCalledTimes(1);
    flush();
    expect(input.value).toBe("80");
  });

  it("atteint le bord hors cadre puis arrête le déplacement au relâchement", () => {
    const { input, zone, pointer, flush } = setup();
    pointer("pointerdown", 110);
    pointer("pointerup", 240);
    flush();
    expect(input.value).toBe("100");
    expect(zone.setPointerCapture).toHaveBeenCalledWith(1);
    expect(zone.releasePointerCapture).toHaveBeenCalledWith(1);
    pointer("pointermove", 10);
    flush();
    expect(input.value).toBe("100");
  });

  it("arrête le déplacement lorsque le téléphone reprend le défilement", () => {
    const { input, pointer, flush } = setup();
    pointer("pointerdown", 110);
    pointer("pointercancel", 110);
    flush();
    pointer("pointermove", 190);
    flush();
    expect(input.value).toBe("50");
  });

  it("conserve le contrôle du curseur au clavier", () => {
    const { input, flush } = setup();
    fireEvent.change(input, { target: { value: "65" } });
    flush();
    expect(input.value).toBe("65");
  });

  it("ne déplace pas le curseur lors d'un défilement vertical au doigt", () => {
    const { input, zone, pointer, flush } = setup();
    pointer("pointerdown", 60, 100, "touch");
    pointer("pointermove", 62, 80, "touch");
    pointer("pointermove", 90, 40, "touch");
    pointer("pointerup", 90, 40, "touch");
    flush();
    expect(input.value).toBe("50");
    expect(requestFrame).not.toHaveBeenCalled();
    expect(zone.setPointerCapture).not.toHaveBeenCalled();
  });

  it("attend un glissement horizontal au doigt avant de capturer le geste", () => {
    const { input, zone, bounds, pointer, flush } = setup();
    pointer("pointerdown", 110, 100, "touch");
    pointer("pointermove", 113, 102, "touch");
    expect(zone.setPointerCapture).not.toHaveBeenCalled();
    pointer("pointermove", 170, 104, "touch");
    flush();
    expect(input.value).toBe("80");
    expect(zone.setPointerCapture).toHaveBeenCalledWith(1);
    expect(bounds).toHaveBeenCalledTimes(1);
  });

  it("n'ajoute pas d'image de rendu lorsque la position reste identique", () => {
    const { pointer, flush } = setup();
    pointer("pointerdown", 170);
    flush();
    pointer("pointermove", 170);
    pointer("pointerup", 170);
    expect(requestFrame).toHaveBeenCalledTimes(1);
  });

  it("continue après le transfert de la capture tactile de l'image au cadre", () => {
    const { input, pointer, flush } = setup();
    pointer("pointerdown", 110, 100, "touch");
    pointer("pointermove", 130, 100, "touch");
    const lost = new MouseEvent("lostpointercapture", { bubbles: true });
    Object.defineProperty(lost, "pointerId", { value: 1 });
    fireEvent(screen.getByAltText("Jardin après l'intervention"), lost);
    pointer("pointermove", 170, 100, "touch");
    flush();
    expect(input.value).toBe("80");
  });
});