import { useEffect, useRef } from "react";
import { ChevronsLeftRight } from "lucide-react";

import avantAsset from "@/assets/jardin-avant.png.asset.json";
import apresAsset from "@/assets/jardin-apres.png.asset.json";

const avant = avantAsset.url;
const apres = apresAsset.url;

export function AvantApres() {
  const zone = useRef<HTMLDivElement>(null);
  const slider = useRef<HTMLInputElement>(null);
  const drag = useRef<{ pointerId: number; left: number; width: number } | null>(null);
  const frame = useRef<number | null>(null);
  const position = useRef(50);

  const afficher = () => {
    frame.current = null;
    zone.current?.style.setProperty("--comparison-position", `${position.current}%`);
    if (slider.current) slider.current.value = String(position.current);
  };

  const programmer = (value: number) => {
    position.current = Math.min(100, Math.max(0, value));
    if (frame.current === null) frame.current = requestAnimationFrame(afficher);
  };

  const deplacer = (clientX: number) => {
    const bounds = drag.current;
    if (!bounds || bounds.width <= 0) return;
    programmer(((clientX - bounds.left) / bounds.width) * 100);
  };

  useEffect(() => () => {
    if (frame.current !== null) cancelAnimationFrame(frame.current);
  }, []);

  return (
    <section className="mx-auto max-w-6xl px-6 pb-28 max-sm:px-4 max-sm:pb-16">
      <h2 className="font-display text-4xl leading-tight text-primary md:text-5xl">
        Nos <em className="text-moss">réalisations</em>
      </h2>
      <div
        ref={zone}
        className="relative mx-auto mt-10 w-full max-w-2xl select-none overflow-hidden rounded-3xl max-sm:mt-6 aspect-[4/3] sm:aspect-[3/4] touch-pan-y cursor-ew-resize [--comparison-position:50%]"
        onPointerDown={(e) => {
          if (!e.isPrimary || e.button !== 0 || e.target === slider.current) return;
          const bounds = e.currentTarget.getBoundingClientRect();
          drag.current = { pointerId: e.pointerId, left: bounds.left, width: bounds.width };
          e.currentTarget.setPointerCapture(e.pointerId);
          deplacer(e.clientX);
        }}
        onPointerMove={(e) => {
          if (drag.current?.pointerId === e.pointerId) deplacer(e.clientX);
        }}
        onPointerUp={(e) => {
          if (drag.current?.pointerId !== e.pointerId) return;
          deplacer(e.clientX);
          drag.current = null;
          if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
        }}
        onPointerCancel={() => { drag.current = null; }}
        onLostPointerCapture={() => { drag.current = null; }}
      >
        {/* Vue Après */}
        <div className="absolute inset-0">
          <img
            src={apres}
            alt="Jardin après l'intervention"
            loading="lazy"
            draggable={false}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <span className="absolute top-4 right-4 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
            Après
          </span>
        </div>

        {/* Vue Avant */}
        <div className="absolute inset-0 [clip-path:inset(0_calc(100%_-_var(--comparison-position))_0_0)] will-change-[clip-path]">
          <img
            src={avant}
            alt="Jardin avant l'intervention"
            loading="lazy"
            draggable={false}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <span className="absolute top-4 left-4 rounded-full bg-background/90 px-3 py-1 text-xs font-semibold text-primary">
            Avant
          </span>
        </div>

        {/* Séparateur et curseur */}
        <div className="absolute inset-y-0 left-[var(--comparison-position)] w-0.5 bg-background pointer-events-none">
          <div className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-background text-primary shadow-lg">
            <ChevronsLeftRight className="h-5 w-5" />
          </div>
        </div>

        <input
          ref={slider}
          type="range"
          min={0}
          max={100}
          defaultValue={50}
          onChange={(e) => programmer(Number(e.target.value))}
          aria-label="Comparer avant et après"
          className="sr-only"
        />
      </div>
    </section>
  );
}
