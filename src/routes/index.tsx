import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CalendarClock,
  ListChecks,
  Camera,
  ShieldAlert,
  BarChart3,
  BellRing,
  LayoutDashboard,
  Users,
  Library,
  Check,
  WifiOff,
  ImageIcon,
  MessagesSquare,
  MapPin,
  Plus,
  Minus,
  Star,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useLang } from "@/lib/i18n";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { Eyebrow } from "@/components/site/Eyebrow";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Consulting />
        <MobileApp />
        <CTASection />
        <Testimonials />
        <FAQ />
        <Partners />
      </main>
      <Footer />
    </div>
  );
}

function Hero() {
  const { t } = useLang();
  return (
    <section id="home" className="relative hero-bg pt-12 pb-24 sm:pt-20 sm:pb-32">
      <div className="absolute inset-0 grid-pattern pointer-events-none" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-[1.05fr_1fr] gap-12 items-center">
          <div className="text-center lg:text-start">
            <Eyebrow>{t("hero.eyebrow")}</Eyebrow>
            <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight">
              {t("hero.title")}
            </h1>
            <p className="mt-6 text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              {t("hero.desc")}
            </p>
            <div className="mt-8 flex flex-wrap gap-3 justify-center lg:justify-start">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-primary-glow text-primary-foreground text-sm font-medium px-6 py-3 shadow-glow hover:shadow-premium transition"
              >
                {t("hero.cta")}
                <ArrowRight className="h-4 w-4 rtl:rotate-180 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 transition" />
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-primary" />{t("cta.b1")}</span>
              <span className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-primary" />{t("cta.b2")}</span>
              <span className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-primary" />{t("cta.b3")}</span>
            </div>
          </div>
          <HeroMockup />
        </div>
      </div>
    </section>
  );
}

function HeroMockup() {
  return (
    <div className="relative">
      <div className="absolute -inset-8 bg-gradient-to-br from-primary/25 to-primary-glow/10 blur-3xl rounded-full pointer-events-none" />
      <div className="relative glass-strong rounded-3xl p-3 shadow-premium">
        <div className="flex items-center gap-1.5 px-2 pb-3">
          <span className="h-2.5 w-2.5 rounded-full bg-destructive/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          <div className="mx-auto text-[10px] text-muted-foreground">emtethal.app / dashboard</div>
        </div>
        <div className="rounded-2xl bg-surface p-4 sm:p-5 space-y-3">
          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            {[
              { l: "Compliance", v: "96%", c: "text-emerald-500" },
              { l: "Open", v: "12", c: "text-amber-500" },
              { l: "Alerts", v: "3", c: "text-rose-500" },
            ].map((k) => (
              <div key={k.l} className="rounded-xl border border-border bg-card p-3">
                <div className="text-[10px] uppercase text-muted-foreground tracking-wider">{k.l}</div>
                <div className={`mt-1 text-lg sm:text-2xl font-bold ${k.c}`}>{k.v}</div>
              </div>
            ))}
          </div>
          <div className="rounded-xl border border-border bg-card p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="text-xs font-semibold">Inspections · 7d</div>
              <div className="text-[10px] text-muted-foreground">Live</div>
            </div>
            <div className="flex items-end gap-1.5 h-24">
              {[40, 65, 50, 80, 60, 90, 75].map((h, i) => (
                <div key={i} className="flex-1 rounded-t-md bg-gradient-to-t from-primary/70 to-primary-glow" style={{ height: `${h}%` }} />
              ))}
            </div>
          </div>
          <div className="rounded-xl border border-rose-500/30 bg-rose-500/5 p-3 flex items-start gap-3">
            <div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-rose-500/15 text-rose-500">
              <ShieldAlert className="h-4 w-4" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-xs font-semibold truncate">Violation: Failure to wear a head cover</div>
              <div className="text-[11px] text-muted-foreground truncate">CAM 12 · Kitchen Main · 14:35</div>
            </div>
            <span className="shrink-0 text-[10px] font-medium px-2 py-1 rounded-full bg-rose-500 text-white">HIGH</span>
          </div>
        </div>
      </div>
      <div className="hidden sm:flex absolute -bottom-6 -start-6 items-center gap-3 glass-strong rounded-2xl p-3 shadow-premium">
        <div className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-500/15 text-emerald-500">
          <ShieldCheck className="h-5 w-5" />
        </div>
        <div>
          <div className="text-xs font-semibold">SFDA compliant</div>
          <div className="text-[10px] text-muted-foreground">ISO 22000 ready</div>
        </div>
      </div>
    </div>
  );
}

function Features() {
  const { t } = useLang();
  const items = [
    { i: CalendarClock, t: t("features.1.t"), d: t("features.1.d") },
    { i: ListChecks, t: t("features.2.t"), d: t("features.2.d") },
    { i: Camera, t: t("features.3.t"), d: t("features.3.d") },
    { i: ShieldAlert, t: t("features.4.t"), d: t("features.4.d") },
    { i: BarChart3, t: t("features.5.t"), d: t("features.5.d") },
    { i: BellRing, t: t("features.6.t"), d: t("features.6.d") },
  ];
  return (
    <section id="how" className="py-24 sm:py-32 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <Eyebrow>{t("features.eyebrow")}</Eyebrow>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">{t("features.title")}</h2>
          <p className="mt-4 text-muted-foreground">{t("features.desc")}</p>
        </div>
        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map(({ i: Icon, t: title, d }) => (
            <div key={title} className="group card-hover rounded-2xl border border-border bg-card p-6 shadow-sm">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-primary/10 to-primary-glow/10 text-primary group-hover:from-primary group-hover:to-primary-glow group-hover:text-primary-foreground transition-all">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Consulting() {
  const { t } = useLang();
  const items = [
    { i: LayoutDashboard, t: t("consult.1.t"), d: t("consult.1.d") },
    { i: Users, t: t("consult.2.t"), d: t("consult.2.d") },
    { i: Library, t: t("consult.3.t"), d: t("consult.3.d") },
  ];
  return (
    <section id="sectors" className="py-24 sm:py-32 bg-surface border-y border-border/60 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none opacity-60" style={{ background: "var(--gradient-mesh)" }} />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <Eyebrow>{t("consult.eyebrow")}</Eyebrow>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">{t("consult.title")}</h2>
          <p className="mt-4 text-muted-foreground">{t("consult.desc")}</p>
        </div>
        <div className="mt-16 grid lg:grid-cols-3 gap-6">
          {items.map(({ i: Icon, t: title, d }) => (
            <article key={title} className="card-hover rounded-3xl border border-border bg-card p-6 shadow-sm flex flex-col">
              <div className="rounded-2xl h-44 bg-gradient-to-br from-primary/15 via-primary-glow/10 to-transparent border border-border grid place-items-center relative overflow-hidden">
                <div className="absolute inset-0 grid-pattern opacity-50" />
                <Icon className="h-12 w-12 text-primary relative" />
              </div>
              <h3 className="mt-6 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{d}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function MobileApp() {
  const { t } = useLang();
  const items = [
    { i: WifiOff, t: t("mobile.1.t"), d: t("mobile.1.d") },
    { i: ImageIcon, t: t("mobile.2.t"), d: t("mobile.2.d") },
    { i: MessagesSquare, t: t("mobile.3.t"), d: t("mobile.3.d") },
    { i: MapPin, t: t("mobile.4.t"), d: t("mobile.4.d") },
  ];
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-[1fr_1.1fr] gap-16 items-center">
          <PhoneMockup />
          <div>
            <Eyebrow>{t("mobile.eyebrow")}</Eyebrow>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">{t("mobile.title")}</h2>
            <p className="mt-4 text-muted-foreground max-w-xl">{t("mobile.desc")}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="https://play.google.com/store/apps/details?id=com.emtethal.app" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-foreground text-background px-4 py-2.5 text-sm font-medium hover:opacity-90 transition">
                {t("mobile.gplay")}
              </a>
              <a href="https://apps.apple.com/sa/app/emtethal/id6756307905" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-foreground text-background px-4 py-2.5 text-sm font-medium hover:opacity-90 transition">
                {t("mobile.appstore")}
              </a>
            </div>
            <div className="mt-10 grid sm:grid-cols-2 gap-5">
              {items.map(({ i: Icon, t: title, d }) => (
                <div key={title} className="flex gap-3">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-semibold text-sm">{title}</div>
                    <div className="text-sm text-muted-foreground mt-0.5">{d}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PhoneMockup() {
  return (
    <div className="relative mx-auto w-fit">
      <div className="absolute -inset-12 bg-gradient-to-br from-primary/30 to-primary-glow/10 blur-3xl rounded-full pointer-events-none" />
      <div className="relative w-[280px] sm:w-[320px] aspect-[9/19] rounded-[3rem] border-[10px] border-foreground/90 bg-foreground shadow-premium overflow-hidden">
        <div className="absolute top-0 inset-x-0 h-6 flex justify-center">
          <div className="mt-1 h-5 w-24 rounded-full bg-background/20" />
        </div>
        <div className="w-full h-full bg-gradient-to-b from-primary via-primary-glow to-primary p-4 pt-8">
          <div className="rounded-2xl bg-white/95 backdrop-blur p-3 space-y-3 h-full text-foreground">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[10px] text-muted-foreground">Today</div>
                <div className="text-sm font-bold">Inspections</div>
              </div>
              <div className="grid h-8 w-8 place-items-center rounded-full bg-primary text-primary-foreground text-xs font-bold">R</div>
            </div>
            {[
              { s: "Kitchen · Branch 04", st: "In progress", c: "bg-amber-500" },
              { s: "Storage · Branch 02", st: "Completed", c: "bg-emerald-500" },
              { s: "Prep area · Branch 07", st: "Scheduled", c: "bg-primary" },
              { s: "Fridge · Branch 01", st: "Alert", c: "bg-rose-500" },
            ].map((r) => (
              <div key={r.s} className="rounded-xl border border-border p-2.5 flex items-center gap-2">
                <span className={`h-2 w-2 rounded-full ${r.c}`} />
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] font-semibold truncate">{r.s}</div>
                  <div className="text-[10px] text-muted-foreground">{r.st}</div>
                </div>
                <Check className="h-3.5 w-3.5 text-muted-foreground" />
              </div>
            ))}
            <div className="rounded-xl bg-gradient-to-br from-primary to-primary-glow text-primary-foreground p-3">
              <div className="text-[10px] opacity-80">Compliance score</div>
              <div className="text-2xl font-bold">96%</div>
              <div className="mt-2 h-1.5 rounded-full bg-white/25">
                <div className="h-full w-[96%] rounded-full bg-white" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CTASection() {
  const { t } = useLang();
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-primary via-primary to-primary-glow p-10 sm:p-16 text-primary-foreground shadow-premium">
          <div className="absolute inset-0 grid-pattern opacity-20" />
          <div className="absolute -top-24 -end-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
          <div className="relative max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur px-3 py-1 text-xs font-medium">
              <Sparkles className="h-3.5 w-3.5" />
              {t("cta.eyebrow")}
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">{t("cta.title")}</h2>
            <p className="mt-4 text-primary-foreground/85 max-w-2xl">{t("cta.desc")}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-white text-primary text-sm font-semibold px-6 py-3 hover:bg-white/90 transition">
                {t("cta.btn")}
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-xs text-primary-foreground/85">
              <span className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5" />{t("cta.b1")}</span>
              <span className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5" />{t("cta.b2")}</span>
              <span className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5" />{t("cta.b3")}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const { t } = useLang();
  return (
    <section className="py-24 sm:py-32 bg-surface border-y border-border/60">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
        <Eyebrow>{t("test.eyebrow")}</Eyebrow>
        <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">{t("test.title")}</h2>
        <figure className="mt-12 mx-auto max-w-3xl rounded-3xl bg-card border border-border p-8 sm:p-12 shadow-elegant text-start">
          <div className="flex gap-0.5 mb-6">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
            ))}
          </div>
          <blockquote className="text-lg sm:text-xl leading-relaxed">“{t("test.quote")}”</blockquote>
          <figcaption className="mt-8 flex items-center gap-4">
            <div className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-primary to-primary-glow text-primary-foreground font-bold">أ</div>
            <div>
              <div className="font-semibold">{t("test.name")}</div>
              <div className="text-sm text-muted-foreground">{t("test.role")}</div>
            </div>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

function FAQ() {
  const { t } = useLang();
  const qs = ["faq.q1", "faq.q2", "faq.q3", "faq.q4", "faq.q5", "faq.q6"];
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <Eyebrow>{t("faq.eyebrow")}</Eyebrow>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">{t("faq.title")}</h2>
          <p className="mt-4 text-muted-foreground">{t("faq.desc")}</p>
        </div>
        <Accordion type="single" collapsible className="mt-12 space-y-3">
          {qs.map((q) => (
            <AccordionItem key={q} value={q} className="rounded-2xl border border-border bg-card px-5 shadow-sm data-[state=open]:shadow-md transition">
              <AccordionTrigger className="text-start hover:no-underline py-5 text-base font-semibold [&>svg]:hidden group">
                <span className="flex-1 pe-4">{t(q)}</span>
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary/10 text-primary group-data-[state=open]:bg-primary group-data-[state=open]:text-primary-foreground transition">
                  <Plus className="h-4 w-4 group-data-[state=open]:hidden" />
                  <Minus className="h-4 w-4 hidden group-data-[state=open]:block" />
                </span>
              </AccordionTrigger>
              <AccordionContent className="pb-5 text-muted-foreground leading-relaxed">—</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

function Partners() {
  const { t } = useLang();
  const logos = [
    "https://framerusercontent.com/images/sdoHJEbEJWWXMPommQ06tsa8E.svg",
    "https://framerusercontent.com/images/2zGqYvLr2snkZNeJvdN6pe4u4.svg",
    "https://framerusercontent.com/images/SQ0ID3G5bwC9dcWy9tp9WYDsEU.svg",
  ];
  return (
    <section className="py-20 border-t border-border/60">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center text-sm font-medium text-muted-foreground uppercase tracking-widest">{t("partners.title")}</div>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-12 gap-y-8">
          {logos.map((src, i) => (
            <img key={i} src={src} alt="Partner logo" className="h-10 sm:h-12 opacity-60 hover:opacity-100 grayscale hover:grayscale-0 transition" loading="lazy" />
          ))}
        </div>
      </div>
    </section>
  );
}
