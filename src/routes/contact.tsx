import { createFileRoute } from "@tanstack/react-router";
import { Phone, Mail, MapPinned } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { PageHeader } from "@/components/site/Eyebrow";
import { ContactForm } from "@/components/site/ContactForm";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Book a demo — Emtethal" },
      { name: "description", content: "Book your Emtethal demo and discover smart compliance." },
      { property: "og:title", content: "Book a demo — Emtethal" },
      { property: "og:description", content: "Book your Emtethal demo." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const { t } = useLang();
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />
      <main>
        <PageHeader eyebrow={t("contact.eyebrow")} title={t("contact.title")} desc={t("contact.desc")} />

        <section className="pb-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1fr_1.2fr] gap-10">
            <div className="rounded-3xl border border-border bg-card p-8 shadow-elegant space-y-6 h-fit">
              <h3 className="text-lg font-semibold">{t("form.contactus")}</h3>
              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                    <Phone className="h-4 w-4" />
                  </div>
                  <a href="tel:+966571404064" dir="ltr" className="pt-2 hover:text-primary">
                    +966 57 140 4064
                  </a>
                </div>
                <div className="flex items-start gap-3">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                    <Mail className="h-4 w-4" />
                  </div>
                  <a href="mailto:Info@emtethal.com" className="pt-2 hover:text-primary">
                    Info@emtethal.com
                  </a>
                </div>
                <div className="flex items-start gap-3">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                    <MapPinned className="h-4 w-4" />
                  </div>
                  <span className="pt-2 text-muted-foreground">{t("foot.addr")}</span>
                </div>
              </div>
              <div className="rounded-2xl overflow-hidden border border-border aspect-video">
                <iframe
                  title="Emtethal location"
                  src="https://www.google.com/maps?q=Riyadh&output=embed"
                  className="w-full h-full"
                  loading="lazy"
                />
              </div>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
