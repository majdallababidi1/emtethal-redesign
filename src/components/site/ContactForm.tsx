import { useState } from "react";
import { useLang } from "@/lib/i18n";
import { ArrowRight } from "lucide-react";

export function ContactForm({ withJob = false }: { withJob?: boolean }) {
  const { t } = useLang();
  const [submitted, setSubmitted] = useState(false);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
      className="rounded-3xl border border-border bg-card p-6 sm:p-8 shadow-elegant space-y-4"
    >
      <h3 className="text-sm font-semibold text-primary">#### {t("form.contactus")}</h3>
      <div className="grid sm:grid-cols-2 gap-4">
        <Field label={t("form.name")} name="name" />
        <Field label={t("form.phone")} name="phone" type="tel" />
        <Field label={t("form.email")} name="email" type="email" />
        {withJob && <Field label={t("form.job")} name="job" />}
        <Field label={t("form.company")} name="company" className={withJob ? "" : "sm:col-span-2"} />
      </div>
      <div>
        <label className="block text-xs font-medium text-muted-foreground mb-1.5">
          {t("form.msg")}
        </label>
        <textarea
          rows={4}
          className="w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition"
        />
      </div>
      <button
        type="submit"
        className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-primary-glow text-primary-foreground text-sm font-semibold px-6 py-3 shadow-glow hover:opacity-95 transition"
      >
        {submitted ? "✓" : t("form.submit")}
        <ArrowRight className="h-4 w-4 rtl:rotate-180" />
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  className = "",
}: {
  label: string;
  name: string;
  type?: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <label className="block text-xs font-medium text-muted-foreground mb-1.5">{label}</label>
      <input
        name={name}
        type={type}
        className="w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition"
      />
    </div>
  );
}
