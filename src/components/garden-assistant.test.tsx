import { fireEvent, render, screen, waitFor, cleanup } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { GardenAssistant } from "./garden-assistant";

vi.mock("@tanstack/react-router", () => ({ useRouterState: () => "/" }));
vi.mock("./assistant-panel", () => ({
  default: ({ open, onClose }: { open: boolean; onClose: () => void }) => (
    <div hidden={!open}>
      <input aria-label="Question" />
      <button onClick={onClose}>Fermer l’assistant</button>
    </div>
  ),
}));

beforeEach(() => {
  vi.spyOn(HTMLElement.prototype, "getClientRects").mockReturnValue({ length: 1 } as DOMRectList);
  HTMLDialogElement.prototype.showModal = vi.fn(function (this: HTMLDialogElement) {
    this.setAttribute("open", "");
  });
  HTMLDialogElement.prototype.close = vi.fn(function (this: HTMLDialogElement) {
    this.removeAttribute("open");
  });
});
afterEach(() => { cleanup(); vi.restoreAllMocks(); });

describe("Assistant en fenêtre exclusive", () => {
  it("ouvre en modal et bloque le défilement jusqu’à la fermeture", async () => {
    document.body.style.overflow = "auto";
    render(<GardenAssistant />);
    fireEvent.click(screen.getByRole("button", { name: "Ouvrir l’assistant jardinage" }));
    expect(HTMLDialogElement.prototype.showModal).toHaveBeenCalledOnce();
    expect(document.body.style.overflow).toBe("hidden");
    fireEvent.click(await screen.findByRole("button", { name: "Fermer l’assistant" }));
    expect(document.body.style.overflow).toBe("auto");
    expect(HTMLDialogElement.prototype.close).toHaveBeenCalledOnce();
    expect(screen.getByRole("button", { name: "Ouvrir l’assistant jardinage" })).toHaveFocus();
  });

  it("conserve la saisie entre fermeture et réouverture et accepte Échap", async () => {
    render(<GardenAssistant />);
    const launcher = screen.getByRole("button", { name: "Ouvrir l’assistant jardinage" });
    fireEvent.click(launcher);
    fireEvent.change(await screen.findByRole("textbox", { name: "Question" }), { target: { value: "Ma haie" } });
    fireEvent(screen.getByRole("dialog"), new Event("cancel", { bubbles: true, cancelable: true }));
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
    expect(launcher).toHaveFocus();
    fireEvent.click(launcher);
    expect(await screen.findByRole("textbox", { name: "Question" })).toHaveValue("Ma haie");
  });

  it("ramène Tab du dernier contrôle au premier", async () => {
    render(<GardenAssistant />);
    fireEvent.click(screen.getByRole("button", { name: "Ouvrir l’assistant jardinage" }));
    const last = await screen.findByRole("button", { name: "Fermer l’assistant" });
    last.focus();
    fireEvent.keyDown(last, { key: "Tab" });
    expect(screen.getByRole("textbox", { name: "Question" })).toHaveFocus();
  });

  it("ramène Maj+Tab du premier contrôle au dernier", async () => {
    render(<GardenAssistant />);
    fireEvent.click(screen.getByRole("button", { name: "Ouvrir l’assistant jardinage" }));
    const first = await screen.findByRole("textbox", { name: "Question" });
    first.focus();
    fireEvent.keyDown(first, { key: "Tab", shiftKey: true });
    expect(screen.getByRole("button", { name: "Fermer l’assistant" })).toHaveFocus();
  });
});