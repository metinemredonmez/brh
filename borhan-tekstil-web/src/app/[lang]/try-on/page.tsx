import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  Sparkles,
  Upload,
  ScanLine,
  Shirt,
  MousePointerClick,
  Share2,
  ShieldCheck,
} from "lucide-react";
import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { flickr } from "@/data/collections";
import { Reveal } from "@/components/fx/reveal";
import { SectionLabel } from "@/components/site/section-label";
import { PageHeader } from "@/components/site/page-header";
import { NewsletterForm } from "@/components/site/newsletter-form";
import { TryOnStudio } from "@/components/site/try-on-studio";
import { BorderBeam } from "@/components/ui/border-beam";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return { title: dict.tryOn.title, description: dict.tryOn.subtitle };
}

const STEP_ICONS = [Upload, ScanLine, Shirt, MousePointerClick, Share2];

export default async function TryOnPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const locale = lang as Locale;
  const dict = await getDictionary(locale);
  const t = dict.tryOn;

  return (
    <>
      <PageHeader badge={t.badge} title={t.title} subtitle={t.subtitle} />

      {/* Nedir + önce/sonra */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <Reveal>
              <SectionLabel>{t.whatTitle}</SectionLabel>
            </Reveal>
            <Reveal delay={0.05}>
              <p className="mt-5 text-lg leading-relaxed text-foreground/90">{t.whatDesc}</p>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="glass mt-6 border-gold/30 p-5">
                <p className="text-sm leading-relaxed text-foreground/85">
                  <Sparkles className="mr-1.5 inline size-4 text-gold" />
                  {t.opportunity.replace(/\*\*/g, "")}
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <TryOnStudio
              image={flickr("model,fashion,fullbody", "tryon-result", 800, 1100)}
              thumbs={[
                flickr("model,fashion,fullbody", "studio-2", 200, 250),
                flickr("model,fashion,fullbody", "studio-4", 200, 250),
                flickr("model,fashion,fullbody", "hero-alt", 200, 250),
              ]}
              alt={locale === "tr" ? "AI Sanal Deneme Kabini" : "AI Virtual Try-On"}
              studioLabel={locale === "tr" ? "AI Deneme Kabini" : "AI Try-On Studio"}
              liveLabel={locale === "tr" ? "Canlı" : "Live"}
              beforeLabel={locale === "tr" ? "Fotoğraf" : "Photo"}
              afterLabel={locale === "tr" ? "AI Sonuç" : "AI Result"}
              badge={t.badge}
              sizes="(min-width:1024px) 42vw, 90vw"
            />
          </Reveal>
        </div>
      </section>

      {/* Nasıl çalışır */}
      <section className="relative border-y border-border py-20 lg:py-24">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-grid-navy opacity-50" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionLabel>{t.howTitle}</SectionLabel>
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {t.steps.map((s, i) => {
              const Icon = STEP_ICONS[i % STEP_ICONS.length];
              return (
                <Reveal key={s.step} delay={i * 0.06}>
                  <div className="glass h-full p-6">
                    <div className="flex items-center justify-between">
                      <span className="grid size-11 place-items-center rounded-xl bg-gold/15 text-gold">
                        <Icon className="size-5" />
                      </span>
                      <span className="font-display text-2xl font-semibold text-foreground/15">
                        {s.step}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-lg font-semibold text-foreground">
                      {s.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Faydalar */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionLabel>{t.benefitsTitle}</SectionLabel>
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {t.benefits.map((b, i) => (
              <Reveal key={b.metric} delay={i * 0.07}>
                <div className="glass h-full p-7">
                  <div className="font-display text-4xl font-semibold text-gradient-gold">
                    {b.value}
                  </div>
                  <h3 className="mt-3 font-display text-base font-semibold text-foreground">
                    {b.metric}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{b.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Bekleme listesi + KVKK */}
      <section className="px-4 pb-24 sm:px-6 lg:px-8">
        <div className="glass-strong relative mx-auto max-w-3xl overflow-hidden px-6 py-16 text-center">
          <BorderBeam size={160} duration={11} colorFrom="#d4a84a" colorTo="#9ec1ff" />
          <div className="pointer-events-none absolute right-1/4 top-0 -z-10 size-96 rounded-full bg-gold/12 blur-[120px]" />
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 font-mono text-xs uppercase tracking-wide text-gold-light">
              <Sparkles className="size-4" /> {t.badge}
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              <span className="text-gradient-cream">{t.waitlistTitle}</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mx-auto mt-4 max-w-lg text-muted-foreground">{t.waitlistDesc}</p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-7 flex justify-center">
              <NewsletterForm placeholder={t.waitlistPlaceholder} success={t.waitlistSuccess} />
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mx-auto mt-8 inline-flex max-w-xl items-start gap-2 text-left text-xs leading-relaxed text-muted-foreground">
              <ShieldCheck className="mt-0.5 size-4 shrink-0 text-gold" />
              {t.privacyNote}
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
