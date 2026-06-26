import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Compass, Target, Scissors, Globe2, Package, Sparkles, ArrowRight } from "lucide-react";
import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { lp } from "@/lib/i18n-path";
import { flickr } from "@/data/collections";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/fx/reveal";
import { SectionLabel } from "@/components/site/section-label";
import { PageHeader } from "@/components/site/page-header";
import { BorderBeam } from "@/components/ui/border-beam";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return { title: dict.nav.about, description: dict.about.intro };
}

const PORTFOLIO_ICONS = [Scissors, Package, Globe2, Sparkles];

export default async function AboutPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const locale = lang as Locale;
  const dict = await getDictionary(locale);
  const a = dict.about;

  return (
    <>
      <PageHeader badge={a.badge} title={a.title} subtitle={a.intro} />

      {/* Holding bağı */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <div className="relative aspect-[5/4] overflow-hidden rounded-3xl ring-1 ring-border glow-soft">
              <Image
                src={flickr("textile,factory", "about", 900, 720)}
                alt="Borhan Holding"
                fill
                sizes="(min-width:1024px) 50vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/85 via-navy/20 to-transparent" />
              <div className="absolute inset-x-5 bottom-5 grid grid-cols-3 gap-3">
                {[
                  { v: "2005", l: locale === "tr" ? "Kuruluş" : "Founded" },
                  { v: "200+", l: locale === "tr" ? "Çalışan" : "Employees" },
                  { v: "3", l: locale === "tr" ? "Sektör" : "Sectors" },
                ].map((s) => (
                  <div
                    key={s.l}
                    className="rounded-xl border border-border bg-navy/50 px-3 py-2.5 text-center backdrop-blur"
                  >
                    <div className="font-display text-xl font-semibold text-gold">{s.v}</div>
                    <div className="font-mono text-[10px] uppercase tracking-wide text-cream/70">
                      {s.l}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <SectionLabel>{dict.footer.holding}</SectionLabel>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-4 font-display text-3xl font-semibold text-foreground sm:text-4xl">
                {a.holdingTitle}
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-4 leading-relaxed text-muted-foreground">{a.holdingDesc}</p>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="mt-6 flex flex-wrap gap-3">
                {[dict.footer.holding, dict.footer.construction, dict.footer.marble].map((g) => (
                  <span
                    key={g}
                    className="rounded-full border border-border bg-muted px-4 py-1.5 text-sm font-medium text-foreground/85"
                  >
                    {g}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Vizyon & Misyon */}
      <section className="border-y border-border bg-muted py-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          {[
            { icon: Compass, title: a.visionTitle, desc: a.visionDesc },
            { icon: Target, title: a.missionTitle, desc: a.missionDesc },
          ].map((c, i) => (
            <Reveal key={c.title} delay={i * 0.08}>
              <div className="glass h-full p-8">
                <span className="grid size-12 place-items-center rounded-xl bg-gold/15 text-gold">
                  <c.icon className="size-6" />
                </span>
                <h3 className="mt-5 font-display text-2xl font-semibold text-foreground">
                  {c.title}
                </h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{c.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Portföy */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionLabel>{a.portfolioTitle}</SectionLabel>
          </Reveal>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {a.portfolio.map((p, i) => {
              const Icon = PORTFOLIO_ICONS[i % PORTFOLIO_ICONS.length];
              return (
                <Reveal key={p.title} delay={i * 0.06}>
                  <div className="group glass h-full p-6 transition-all hover:border-gold/40 hover:bg-secondary">
                    <span className="grid size-11 place-items-center rounded-xl bg-muted text-gold transition-colors group-hover:bg-gold group-hover:text-navy-deep">
                      <Icon className="size-5" />
                    </span>
                    <h3 className="mt-4 font-display text-lg font-semibold text-foreground">
                      {p.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Zaman çizelgesi */}
      <section className="border-t border-border py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionLabel>{a.timelineTitle}</SectionLabel>
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {a.timeline.map((t, i) => (
              <Reveal key={t.year} delay={i * 0.07}>
                <div className="glass h-full p-7">
                  <span className="font-display text-3xl font-semibold text-gradient-gold">
                    {t.year}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-semibold text-foreground">
                    {t.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{t.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 pb-24 sm:px-6 lg:px-8">
        <div className="glass-strong relative mx-auto max-w-5xl overflow-hidden px-6 py-16 text-center">
          <BorderBeam size={160} duration={11} colorFrom="#d4a84a" colorTo="#9ec1ff" />
          <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 size-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/12 blur-[120px]" />
          <Reveal>
            <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              <span className="text-gradient-cream">{a.ctaTitle}</span>
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground">{a.ctaDesc}</p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Button
                asChild
                size="lg"
                className="rounded-full bg-gold px-7 font-semibold text-navy-deep hover:bg-gold-light glow-gold"
              >
                <Link href={lp(locale, "/export")}>
                  {dict.nav.cta}
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-full border-border bg-muted px-7 font-medium text-foreground hover:bg-accent hover:text-foreground"
              >
                <Link href={lp(locale, "/contact")}>{dict.nav.contact}</Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
