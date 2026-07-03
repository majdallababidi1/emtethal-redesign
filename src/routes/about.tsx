import { createFileRoute } from "@tanstack/react-router";
import { Sparkles, Users, Award, Rocket } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { Eyebrow, PageHeader } from "@/components/site/Eyebrow";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Emtethal" },
      { name: "description", content: "Emtethal — a Saudi platform redefining food compliance with technology and data." },
      { property: "og:title", content: "About — Emtethal" },
      { property: "og:description", content: "Emtethal — redefining food compliance." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  const { t } = useLang();
  const perks = [
    { i: Rocket, t: t("about.perk.1.t"), d: t("about.perk.1.d") },
    { i: Users, t: t("about.perk.2.t"), d: t("about.perk.2.d") },
    { i: Sparkles, t: t("about.perk.3.t"), d: t("about.perk.3.d") },
    { i: Award, t: t("about.perk.4.t"), d: t("about.perk.4.d") },
  ];
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />
      <main>
        <PageHeader eyebrow={t("about.eyebrow")} title={t("about.title")} desc={t("about.desc")} />

        <section className="py-20 sm:py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl border border-border bg-card p-8 sm:p-12 shadow-elegant">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">{t("about.vision.t")}</h2>
              <div className="mt-6 space-y-4 text-muted-foreground leading-relaxed">
                <p>{t("about.vision.p1")}</p>
                <p>{t("about.vision.p2")}</p>
                <p>{t("about.vision.p3")}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-surface border-y border-border/60">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">{t("about.story.t")}</h2>
            <p className="mt-5 text-muted-foreground leading-relaxed">{t("about.story.d")}</p>
          </div>
        </section>

        <section className="py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-6">
            {[
              { t: t("about.mission.t"), d: t("about.mission.d") },
              { t: t("about.vision2.t"), d: t("about.vision2.d") },
            ].map((c) => (
              <div key={c.t} className="card-hover rounded-3xl border border-border bg-card p-8 shadow-sm">
                <h3 className="text-xl font-semibold">{c.t}</h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">{c.d}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="py-20 sm:py-24 bg-surface border-y border-border/60">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mx-auto text-center">
              <Eyebrow>{t("about.join.t")}</Eyebrow>
              <p className="mt-4 text-muted-foreground leading-relaxed">{t("about.join.d")}</p>
              <a
                href="mailto:career@emtethal.com"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-primary-glow text-primary-foreground text-sm font-semibold px-6 py-3 shadow-glow hover:opacity-95 transition"
              >
                {t("about.join.cta")}
              </a>
            </div>
            <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {perks.map(({ i: Icon, t: title, d }) => (
                <div key={title} className="card-hover rounded-2xl border border-border bg-card p-6 shadow-sm">
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-base font-semibold">{title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
