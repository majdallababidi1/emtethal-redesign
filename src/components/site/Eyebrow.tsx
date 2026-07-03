import type { ReactNode } from "react";

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary">
      <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
      {children}
    </span>
  );
}

export function PageHeader({
  eyebrow,
  title,
  desc,
}: {
  eyebrow: string;
  title: string;
  desc?: string;
}) {
  return (
    <section className="relative hero-bg pt-16 pb-14 sm:pt-24 sm:pb-20">
      <div className="absolute inset-0 grid-pattern pointer-events-none" />
      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.15] tracking-tight">
          {title}
        </h1>
        {desc && (
          <p className="mt-5 text-base sm:text-lg text-muted-foreground leading-relaxed">{desc}</p>
        )}
      </div>
    </section>
  );
}
