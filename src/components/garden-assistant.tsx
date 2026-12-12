import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import { MessageCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const AssistantPanel = lazy(() => import("./assistant-panel"));

export function GardenAssistant() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const launcher = useRef<HTMLButtonElement>(null);
  const wrapper = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const viewport = window.visualViewport;
    const sync = () => {
      const height = viewport?.height ?? window.innerHeight;
      const keyboard = Math.max(0, window.innerHeight - height - (viewport?.offsetTop ?? 0));
      wrapper.current?.style.setProperty("--assistant-keyboard", `${keyboard}px`);
      wrapper.current?.style.setProperty("--assistant-vh", `${height}px`);
    };
    sync();
    viewport?.addEventListener("resize", sync);
    viewport?.addEventListener("scroll", sync);
    return () => {
      viewport?.removeEventListener("resize", sync);
      viewport?.removeEventListener("scroll", sync);
    };
  }, []);
  const close = () => {
    setOpen(false);
    launcher.current?.focus({ preventScroll: true });
  };
  if (!["/", "/index", "/projets", "/contact"].includes(pathname)) return null;
  return (
    <div ref={wrapper} className="garden-assistant">
      {loaded && (
        <Suspense
          fallback={
            open ? (
              <div
                className="assistant-panel flex items-center justify-center border border-border bg-background text-sm text-muted-foreground"
                role="status"
              >
                Ouverture de votre conseiller…
              </div>
            ) : null
          }
        >
          <AssistantPanel open={open} onClose={close} />
        </Suspense>
      )}
      <Button
        ref={launcher}
        size="icon"
        className="assistant-launcher rounded-full bg-forest text-primary-foreground motion-safe:animate-lb-zoom motion-safe:hover:scale-105"
        aria-label={open ? "Fermer l’assistant jardinage" : "Ouvrir l’assistant jardinage"}
        aria-expanded={open}
        title="Assistant Blondel Jardin"
        onClick={() => {
          setLoaded(true);
          setOpen(!open);
        }}
      >
        {open ? <X className="size-6" /> : <MessageCircle className="size-6" />}
      </Button>
    </div>
  );
}
