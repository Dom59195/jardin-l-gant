import { Link, useRouterState } from "@tanstack/react-router";
import { useState } from "react";
import { Instagram, Menu, X, Phone, Mail, MapPin } from "lucide-react";
import logoMenu from "@/assets/logo-menu-160.webp.asset.json";
import logoFooter from "@/assets/logo-blondel-192.webp.asset.json";

const nav = [
  { to: "/", label: "Accueil" },
  { to: "/prestations", label: "Prestations" },
  { to: "/projets", label: "Réalisations" },
  { to: "/a-propos", label: "À propos" },
  { to: "/contact", label: "Contact / Devis" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const onLogoClick = (e: { preventDefault: () => void }) => {
    if (pathname === "/") {
      e.preventDefault();
      setOpen(false);
      if (window.location.hash) {
        window.history.replaceState(null, "", window.location.pathname);
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <Link
          to="/"
          onClick={onLogoClick}
          className="group flex items-center gap-4"
          aria-label="Blondel Jardin — revenir en haut de la page"
        >
          <img
            src={logoMenu.url}
            alt="Blondel Jardin"
            width={160}
            height={160}
            decoding="async"
            className="h-20 w-20 shrink-0 transition-transform duration-300 group-hover:scale-105"
          />
        </Link>
        <nav className="hidden items-center gap-6 lg:flex xl:gap-10">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              preload={n.to === "/projets" ? "viewport" : false}
              activeOptions={{ exact: n.to !== "/prestations" }}
              className="eyebrow whitespace-nowrap text-muted-foreground transition-colors hover:text-primary"
              activeProps={{ className: "text-primary" }}
            >
              {n.label}
            </Link>
          ))}
          {pathname !== "/contact" && (
            <Link
              to="/contact"
              className="whitespace-nowrap rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 max-md:px-4"
            >
              Demander un devis
            </Link>
          )}
        </nav>
        <button className="text-primary lg:hidden" aria-label="Menu" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="flex flex-col gap-4 border-t border-border px-6 py-6 lg:hidden">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              preload={n.to === "/projets" ? "viewport" : false}
              onClick={() => setOpen(false)}
              className="font-display text-2xl text-primary"
            >
              {n.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="relative mt-3 overflow-hidden rounded-t-[3rem] bg-forest text-primary-foreground">
      <div className="relative mx-auto max-w-6xl px-6 pb-7 pt-12 sm:px-8 sm:pt-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr_0.8fr] lg:gap-12">
          <div className="max-w-xs">
            <Link to="/" aria-label="Blondel Jardin — Accueil" className="inline-flex">
              <img
                src={logoFooter.url}
                alt="Blondel Jardin"
                width={144}
                height={144}
                loading="lazy"
                decoding="async"
                className="h-[5.5rem] w-[5.5rem] object-contain brightness-0 invert opacity-95"
              />
            </Link>
            <p className="mt-4 max-w-[15rem] text-sm leading-6 text-primary-foreground/65">
              L’entretien de vos espaces verts, avec soin et proximité.
            </p>
          </div>

          <div>
            <h2 className="mb-4 text-sm font-semibold text-primary-foreground">Contact</h2>
            <div className="flex flex-col items-start gap-3 text-sm text-primary-foreground/75">
              <a href="tel:+33783551969" className="inline-flex items-center gap-3 transition-colors hover:text-primary-foreground">
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>07 83 55 19 69</span>
              </a>
              <a href="mailto:cblondel26@gmail.com" className="inline-flex items-center gap-3 transition-colors hover:text-primary-foreground">
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>cblondel26@gmail.com</span>
              </a>
              <span className="inline-flex items-center gap-3">
                <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Hérin 59195, France</span>
              </span>
            </div>
          </div>

          <div>
            <h2 className="mb-4 text-xs font-semibold tracking-[0.12em] text-primary-foreground/55">NAVIGATION</h2>
            <nav aria-label="Navigation de bas de page" className="flex flex-col items-start gap-3 text-sm text-white/80">
              {nav.map((item) => (
                <Link key={item.to} to={item.to} className="transition-colors hover:text-primary-foreground">
                  {item.label}
                </Link>
              ))}
              <Link to="/conseils" className="transition-colors hover:text-primary-foreground">Conseils</Link>
              <Link to="/" hash="faq" className="transition-colors hover:text-primary-foreground">FAQ</Link>
              <Link to="/credit-impot" className="transition-colors hover:text-primary-foreground">Crédit d’impôt</Link>
              <Link to="/mentions-legales" className="transition-colors hover:text-primary-foreground">Mentions légales</Link>
              <Link to="/mentions-legales" className="transition-colors hover:text-primary-foreground">Politique de confidentialité</Link>
            </nav>
          </div>

          <div>
            <h2 className="mb-4 text-xs font-semibold tracking-[0.12em] text-primary-foreground/55">SUIVEZ-NOUS</h2>
            <div className="flex items-center gap-4">
              <a
                href="https://www.instagram.com/blondel_jardin/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram Blondel Jardin"
                className="text-primary-foreground/75 transition-colors hover:text-white"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://www.tiktok.com/@blondel.jardin"
                target="_blank"
                rel="noreferrer"
                aria-label="TikTok Blondel Jardin"
                className="text-primary-foreground/75 transition-colors hover:text-white"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
                  <path d="M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-primary-foreground/20 pt-5 text-center text-xs text-primary-foreground/55">
          © {new Date().getFullYear()} Blondel Jardin — Tous droits réservés.
        </div>
      </div>
    </footer>
  );
}
