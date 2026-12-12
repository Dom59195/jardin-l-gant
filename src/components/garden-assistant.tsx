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
  const dialog = useRef<HTMLDialogElement>(null);
  const visible = ["/", "/index", "/projets", "/contact"].includes(pathname);
  useEffect(() => {
    const element = dialog.current;
    if (!open || !visible || !element) return;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    element.showModal();
    return () => {
      element.close();
      document.body.style.overflow = overflow;
      launcher.current?.focus({ preventScroll: true });
    };
  }, [open, visible]);
  useEffect(() => {
    const viewport = window.visualViewport;
    const sync = () => {
      const height = viewport?.height ?? window.innerHeight;
      wrapper.current?.style.setProperty("--assistant-top", `${viewport?.offsetTop ?? 0}px`);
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
  };
  if (!visible) return null;
  return (
    <div ref={wrapper} className="garden-assistant">
      <dialog
        ref={dialog}
        className="assistant-modal bg-background text-foreground"
        aria-label="Assistant Blondel Jardin"
        aria-modal="true"
        onCancel={(event) => {
          event.preventDefault();
          close();
        }}
        onKeyDown={(event) => {
          if (event.key !== "Tab") return;
          const controls = Array.from(event.currentTarget.querySelectorAll<HTMLElement>(
            'button, a[href], input, textarea, select, [tabindex]',
          )).filter((element) => element.tabIndex >= 0 && !element.matches(':disabled, [aria-disabled="true"]') && element.getClientRects().length > 0);
          const first = controls.at(0);
          const last = controls.at(-1);
          if (!first || !last) {
            event.preventDefault();
            event.currentTarget.focus({ preventScroll: true });
            return;
          }
          if (event.shiftKey && (document.activeElement === first || document.activeElement === event.currentTarget)) {
            event.preventDefault();
            last.focus({ preventScroll: true });
          } else if (!event.shiftKey && (document.activeElement === last || document.activeElement === event.currentTarget)) {
            event.preventDefault();
            first.focus({ preventScroll: true });
          }
        }}
      >
      {loaded && (
        <Suspense
          fallback={
            open ? (
              <div className="assistant-panel bg-background">
                <Button variant="ghost" size="icon-sm" className="absolute right-4 top-4" aria-label="Fermer l’assistant" onClick={close}>
                  <X />
                </Button>
                <p className="m-auto text-sm text-muted-foreground" role="status">Ouverture de votre conseiller…</p>
              </div>
            ) : null
          }
        >
          <AssistantPanel open={open} onClose={close} />
        </Suspense>
      )}
      </dialog>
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
