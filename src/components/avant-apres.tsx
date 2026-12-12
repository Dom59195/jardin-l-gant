import { useEffect, useRef } from "react";
import { ChevronsLeftRight } from "lucide-react";

import avantAsset from "@/assets/jardin-avant.png.asset.json";
import apresAsset from "@/assets/jardin-apres.png.asset.json";
import avant640 from "@/assets/jardin-avant-640.webp.asset.json";
import apres640 from "@/assets/jardin-apres-640.webp.asset.json";

const avant = avantAsset.url;
const apres = apresAsset.url;

export function AvantApres() {
  const zone = useRef<HTMLDivElement>(null);
  const slider = useRef<HTMLInputElement>(null);
  const avantCadre = useRef<HTMLDivElement>(null);
  const avantImage = useRef<HTMLDivElement>(null);
  const separateur = useRef<HTMLDivElement>(null);
  const drag = useRef<{
    pointerId: number; left: number; width: number;
    startX: number; startY: number; active: boolean;
  } | null>(null);
  const frame = useRef<number | null>(null);
  const position = useRef(50);

  const afficher = () => {
    frame.current = null;
    // Two opposite translations reveal the image without resizing or repainting it.
    if (avantCadre.current) avantCadre.current.style.transform = `translate3d(${position.current - 100}%, 0, 0)`;
    if (avantImage.current) avantImage.current.style.transform = `translate3d(${100 - position.current}%, 0, 0)`;
    if (separateur.current) separateur.current.style.transform = `translate3d(${position.current}%, 0, 0)`;
    if (slider.current) slider.current.value = String(position.current);
  };

  const programmer = (value: number) => {
    const next = Math.min(100, Math.max(0, value));
    if (next === position.current) return;
    position.current = next;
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
        className="relative mx-auto mt-10 w-full max-w-2xl select-none overflow-hidden rounded-3xl max-sm:mt-6 aspect-[4/3] sm:aspect-[3/4] touch-pan-y cursor-ew-resize"
        onPointerDown={(e) => {
          if (!e.isPrimary || e.button !== 0 || e.target === slider.current) return;
          const bounds = e.currentTarget.getBoundingClientRect();
          const active = e.pointerType !== "touch";
          drag.current = {
            pointerId: e.pointerId, left: bounds.left, width: bounds.width,
            startX: e.clientX, startY: e.clientY, active,
          };
          if (active) {
            e.currentTarget.setPointerCapture(e.pointerId);
            deplacer(e.clientX);
          }
        }}
        onPointerMove={(e) => {
          const gesture = drag.current;
          if (!gesture || gesture.pointerId !== e.pointerId) return;
          if (!gesture.active) {
            const dx = Math.abs(e.clientX - gesture.startX);
            const dy = Math.abs(e.clientY - gesture.startY);
            if (Math.max(dx, dy) < 6) return;
            // Leave vertical gestures entirely to the browser's native page scrolling.
            if (dy >= dx) { drag.current = null; return; }
            gesture.active = true;
            e.currentTarget.setPointerCapture(e.pointerId);
          }
          deplacer(e.clientX);
        }}
        onPointerUp={(e) => {
          if (drag.current?.pointerId !== e.pointerId) return;
          if (drag.current.active) deplacer(e.clientX);
          drag.current = null;
          if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
        }}
        onPointerCancel={(e) => {
          if (drag.current?.pointerId === e.pointerId) drag.current = null;
        }}
        onLostPointerCapture={(e) => {
          // Touch starts with implicit capture on the image; transferring it to
          // this frame must not end the active gesture when that event bubbles.
          if (e.target === e.currentTarget && drag.current?.pointerId === e.pointerId) drag.current = null;
        }}
      >
        {/* Vue Après */}
        <div className="absolute inset-0">
          <img
            src={apres}
            srcSet={`${apres640.url} 640w, ${apres} 1086w`}
            sizes="(min-width: 720px) 672px, calc(100vw - 32px)"
            width={1086}
            height={1448}
            alt="Jardin après l'intervention"
            loading="lazy"
            decoding="async"
            draggable={false}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <span className="absolute top-4 right-4 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
            Après
          </span>
        </div>

        {/* Vue Avant */}
        <div ref={avantCadre} className="pointer-events-none absolute inset-0 overflow-hidden [transform:translate3d(-50%,0,0)] will-change-transform">
          <div ref={avantImage} className="absolute inset-0 [transform:translate3d(50%,0,0)] will-change-transform">
          <img
            src={avant}
            srcSet={`${avant640.url} 640w, ${avant} 949w`}
            sizes="(min-width: 720px) 672px, calc(100vw - 32px)"
            width={949}
            height={1658}
            alt="Jardin avant l'intervention"
            loading="lazy"
            decoding="async"
            draggable={false}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <span className="absolute top-4 left-4 rounded-full bg-background/90 px-3 py-1 text-xs font-semibold text-primary">
            Avant
          </span>
          </div>
        </div>

        {/* Séparateur et curseur */}
        <div ref={separateur} className="pointer-events-none absolute inset-0 [transform:translate3d(50%,0,0)] will-change-transform">
          <div className="absolute inset-y-0 left-0 w-0.5 bg-background" />
          <div className="absolute top-1/2 left-0 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-background text-primary shadow-lg">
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
