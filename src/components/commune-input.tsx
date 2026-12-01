import { useEffect, useId, useRef, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { libelleCommune, suggererCommunes, type Commune } from "@/lib/communes";

export function CommuneInput({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const id = useId();
  const conteneur = useRef<HTMLDivElement>(null);
  const [ouvert, setOuvert] = useState(false);
  const [actif, setActif] = useState(-1);
  const suggestions = suggererCommunes(value);
  const visible = ouvert && suggestions.length > 0;

  useEffect(() => {
    function fermerHorsDuChamp(event: PointerEvent) {
      if (event.target instanceof Node && !conteneur.current?.contains(event.target)) setOuvert(false);
    }
    document.addEventListener("pointerdown", fermerHorsDuChamp);
    return () => document.removeEventListener("pointerdown", fermerHorsDuChamp);
  }, []);

  function choisir(commune: Commune) {
    onChange(libelleCommune(commune));
    setOuvert(false);
    setActif(-1);
  }

  return (
    <div ref={conteneur} className="relative" onBlur={(e) => {
      // Safari peut donner relatedTarget=null au toucher : conserver la liste jusqu'au clic.
      if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOuvert(false);
    }}>
      <label htmlFor={id} className="text-sm font-medium">Lieu</label>
      <Input
        id={id}
        role="combobox"
        aria-autocomplete="list"
        aria-expanded={visible}
        aria-controls={visible ? `${id}-liste` : undefined}
        aria-activedescendant={visible && actif >= 0 ? `${id}-${actif}` : undefined}
        autoComplete="off"
        value={value}
        placeholder="Ville du chantier"
        className="mt-1 rounded-xl"
        onFocus={() => setOuvert(true)}
        onChange={(e) => { onChange(e.target.value); setOuvert(true); setActif(-1); }}
        onKeyDown={(e) => {
          if (e.key === "Escape") { setOuvert(false); return; }
          if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault();
            setOuvert(true);
            setActif((index) => e.key === "ArrowDown" ? Math.min(index + 1, suggestions.length - 1) : Math.max(index - 1, 0));
          }
          if (e.key === "Enter" && visible) {
            e.preventDefault();
            const commune = suggestions[actif < 0 ? 0 : actif];
            if (commune) choisir(commune);
          }
        }}
      />
      {visible && (
        <div id={`${id}-liste`} role="listbox" aria-label="Villes du Nord" className="absolute inset-x-0 top-full z-30 mt-1 max-h-64 overflow-y-auto rounded-md border border-border bg-background p-1 shadow-md">
          {suggestions.map((commune, index) => (
            <Button
              key={commune.nom}
              id={`${id}-${index}`}
              type="button"
              role="option"
              aria-selected={actif === index}
              variant="ghost"
              className={`h-auto min-h-10 w-full justify-between gap-3 whitespace-normal text-left ${actif === index ? "bg-muted" : ""}`}
              onPointerDown={(e) => {
                if (e.pointerType === "mouse") e.preventDefault();
              }}
              onClick={() => choisir(commune)}
            >
              <span>{commune.nom}</span>
              <span className="text-xs text-muted-foreground">{commune.codesPostaux.join(" / ")}</span>
            </Button>
          ))}
        </div>
      )}
    </div>
  );
}