import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { Eyebrow, PageHeader } from "@/components/site/Eyebrow";
import { ContactForm } from "@/components/site/ContactForm";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Pricing — Emtethal" },
      { name: "description", content: "Get a custom quote from Emtethal for your compliance & inspection needs." },
      { property: "og:title", content: "Pricing — Emtethal" },
      { property: "og:description", content: "Get a custom quote from Emtethal." },
    ],
  }),
  component: PricingPage,
});

function PricingPage() {
  const { t } = useLang();
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />
      <main>
        <PageHeader eyebrow={t("price.eyebrow")} title={t("price.title")} desc={t("price.desc")} />

        <section className="py-20 sm:py-24 bg-surface border-y border-border/60">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mx-auto text-center">
              <Eyebrow>{t("price.how.eyebrow")}</Eyebrow>
              <h2 className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight">{t("price.how.title")}</h2>
              <p className="mt-4 text-muted-foreground">{t("price.how.desc")}</p>
            </div>
            <div className="mt-14 grid md:grid-cols-3 gap-6">
              {[1, 2, 3].map((n) => (
                <div key={n} className="card-hover relative rounded-3xl border border-border bg-card p-8 shadow-sm">
                  <div className="text-4xl font-bold gradient-text">{t(`price.step${n}.n`)}</div>
                  <h3 className="mt-4 text-lg font-semibold">{t(`price.step${n}.t`)}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{t(`price.step${n}.d`)}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mx-auto text-center">
              <Eyebrow>{t("price.why.eyebrow")}</Eyebrow>
              <h2 className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight">{t("price.why.title")}</h2>
            </div>
            <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {[1, 2, 3, 4, 5].map((n) => (
                <div key={n} className="card-hover rounded-2xl border border-border bg-card p-6 shadow-sm">
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary">
                    <Check className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-base font-semibold">{t(`price.why.${n}.t`)}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{t(`price.why.${n}.d`)}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="pb-24">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <ContactForm withJob />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
