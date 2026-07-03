import { createFileRoute } from "@tanstack/react-router";
import { useLang } from "@/lib/i18n";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { PageHeader } from "@/components/site/Eyebrow";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Emtethal" },
      { name: "description", content: "Emtethal privacy policy." },
      { property: "og:title", content: "Privacy Policy — Emtethal" },
      { property: "og:description", content: "Emtethal privacy policy." },
    ],
  }),
  component: PrivacyPage,
});

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-3xl border border-border bg-card p-6 sm:p-8 shadow-sm">
      <h2 className="text-xl sm:text-2xl font-bold tracking-tight">{title}</h2>
      <div className="mt-4 text-muted-foreground leading-relaxed space-y-3">{children}</div>
    </section>
  );
}

function PrivacyPage() {
  const { t } = useLang();
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />
      <main>
        <PageHeader eyebrow={t("priv.eyebrow")} title={t("priv.title")} desc={t("priv.desc")} />
        <section className="pb-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-6">
            <Block title={t("priv.s1.t")}>
              <p>{t("priv.s1.p1")}</p>
              <p>{t("priv.s1.p2")}</p>
            </Block>

            <Block title={t("priv.s2.t")}>
              <ul className="grid sm:grid-cols-2 gap-4">
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <li key={n} className="rounded-2xl border border-border p-4 bg-surface">
                    <div className="font-semibold text-foreground">{t(`priv.s2.${n}.t`)}</div>
                    <div className="mt-1 text-sm">{t(`priv.s2.${n}.d`)}</div>
                  </li>
                ))}
              </ul>
            </Block>

            <Block title={t("priv.s3.t")}>
              <ul className="list-disc ps-5 space-y-2">
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <li key={n}>{t(`priv.s3.${n}`)}</li>
                ))}
              </ul>
            </Block>

            <Block title={t("priv.s4.t")}>
              <ul className="list-disc ps-5 space-y-2">
                {[1, 2, 3, 4, 5].map((n) => (
                  <li key={n}>{t(`priv.s4.${n}`)}</li>
                ))}
              </ul>
            </Block>

            <Block title={t("priv.s5.t")}>
              <ul className="grid sm:grid-cols-2 gap-4">
                {[1, 2, 3, 4].map((n) => (
                  <li key={n} className="rounded-2xl border border-border p-4 bg-surface">
                    <div className="font-semibold text-foreground">{t(`priv.s5.${n}.t`)}</div>
                    <div className="mt-1 text-sm">{t(`priv.s5.${n}.d`)}</div>
                  </li>
                ))}
              </ul>
            </Block>

            <Block title={t("priv.s6.t")}>
              <ul className="grid sm:grid-cols-2 gap-4">
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <li key={n} className="rounded-2xl border border-border p-4 bg-surface">
                    <div className="font-semibold text-foreground">{t(`priv.s6.${n}.t`)}</div>
                    <div className="mt-1 text-sm">{t(`priv.s6.${n}.d`)}</div>
                  </li>
                ))}
              </ul>
            </Block>

            <Block title={t("priv.s7.t")}>
              <ul className="list-disc ps-5 space-y-2">
                {[1, 2, 3].map((n) => (
                  <li key={n}>{t(`priv.s7.${n}`)}</li>
                ))}
              </ul>
            </Block>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
