import { useState } from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CommuneInput } from "./commune-input";

function Formulaire() {
  const [lieu, setLieu] = useState("Hérin (59)");
  return <CommuneInput value={lieu} onChange={setLieu} />;
}

describe("Choix du lieu d’un projet", () => {
  it("enregistre la commune corrigée et son code postal après sélection", () => {
    render(<Formulaire />);
    const champ = screen.getByRole("combobox");
    fireEvent.change(champ, { target: { value: "Erhin" } });
    fireEvent.click(screen.getByRole("option", { name: "Hérin 59195" }));
    expect(champ).toHaveValue("Hérin (59195)");
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });

  it("permet de choisir Valenciennes au clavier", () => {
    render(<Formulaire />);
    const champ = screen.getByRole("combobox");
    fireEvent.change(champ, { target: { value: "valenc" } });
    fireEvent.keyDown(champ, { key: "ArrowDown" });
    fireEvent.keyDown(champ, { key: "Enter" });
    expect(champ).toHaveValue("Valenciennes (59300)");
  });

  it("sélectionne Valenciennes au toucher même si le champ perd le focus avant le clic", () => {
    render(<Formulaire />);
    const champ = screen.getByRole("combobox");
    fireEvent.change(champ, { target: { value: "Valenciennes  " } });
    fireEvent.blur(champ, { relatedTarget: null });
    fireEvent.click(screen.getByRole("option", { name: "Valenciennes 59300" }));
    expect(champ).toHaveValue("Valenciennes (59300)");
  });
});