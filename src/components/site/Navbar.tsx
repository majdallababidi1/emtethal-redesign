import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X, Globe, ArrowUpRight } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { Logo } from "./Logo";

function LangToggle() {
  const { lang, setLang } = useLang();
  return (
    <button
      onClick={() => setLang(lang === "ar" ? "en" : "ar")}
      className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-surface-elevated/60 backdrop-blur px-3 py-1.5 text-xs font-medium text-foreground/80 hover:text-foreground hover:border-primary/40 transition"
      aria-label="Toggle language"
    >
      <Globe className="h-3.5 w-3.5" />
      {lang === "ar" ? "EN" : "AR"}
    </button>
  );
}

export function Navbar() {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Home-page anchor links + separate routed pages, matching original nav
  const homeAnchors = [
    { href: "#home", label: t("nav.home") },
    { href: "#how", label: t("nav.how") },
    { href: "#sectors", label: t("nav.sectors") },
  ];
  const pages: Array<{ to: "/pricing" | "/about" | "/contact"; label: string }> = [
    { to: "/pricing", label: t("nav.pricing") },
    { to: "/about", label: t("nav.about") },
    { to: "/contact", label: t("nav.contact") },
  ];

  const anchorHref = (h: string) => (isHome ? h : `/${h}`);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled || !isHome
          ? "backdrop-blur-xl bg-background/75 border-b border-border/60"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-[auto_1fr_auto] items-center h-16 gap-4">
          <Logo />
          <nav className="hidden lg:flex justify-center items-center gap-1">
            {homeAnchors.map((l) => (
              <a
                key={l.href}
                href={anchorHref(l.href)}
                className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground rounded-md transition-colors"
              >
                {l.label}
              </a>
            ))}
            {pages.map((p) => (
              <Link
                key={p.to}
                to={p.to}
                className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground rounded-md transition-colors"
                activeProps={{ className: "px-3 py-2 text-sm text-foreground font-semibold rounded-md" }}
              >
                {p.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2 justify-end">
            <LangToggle />
            <Link
              to="/contact"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-primary to-primary-glow text-primary-foreground text-sm font-medium px-4 py-2 shadow-glow hover:opacity-95 transition"
            >
              {t("nav.cta")}
              <ArrowUpRight className="h-4 w-4 rtl:rotate-[-90deg]" />
            </Link>
            <button
              className="lg:hidden inline-grid place-items-center h-9 w-9 rounded-md border border-border"
              onClick={() => setOpen((v) => !v)}
              aria-label="Menu"
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
        {open && (
          <div className="lg:hidden pb-4 border-t border-border/60 pt-3">
            <div className="flex flex-col gap-1">
              {homeAnchors.map((l) => (
                <a
                  key={l.href}
                  href={anchorHref(l.href)}
                  onClick={() => setOpen(false)}
                  className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground rounded-md"
                >
                  {l.label}
                </a>
              ))}
              {pages.map((p) => (
                <Link
                  key={p.to}
                  to={p.to}
                  onClick={() => setOpen(false)}
                  className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground rounded-md"
                >
                  {p.label}
                </Link>
              ))}
              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-primary to-primary-glow text-primary-foreground text-sm font-medium px-4 py-2"
              >
                {t("nav.cta")}
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
