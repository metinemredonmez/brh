import { SectionLabel } from "./section-label";
import { Reveal } from "@/components/fx/reveal";

export function PageHeader({
  badge,
  title,
  subtitle,
}: {
  badge: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden pt-32 pb-16 lg:pt-40 lg:pb-20">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grid-navy opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="pointer-events-none absolute -right-10 top-0 -z-10 size-[34rem] rounded-full bg-gold/10 blur-[130px]" />
      <div className="pointer-events-none absolute -left-20 top-10 -z-10 size-80 rounded-full bg-[#5b9dff]/10 blur-[120px]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionLabel>{badge}</SectionLabel>
        </Reveal>
        <Reveal delay={0.05}>
          <h1 className="mt-5 max-w-3xl font-display text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            <span className="text-gradient-cream">{title}</span>
          </h1>
        </Reveal>
        {subtitle && (
          <Reveal delay={0.1}>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              {subtitle}
            </p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
