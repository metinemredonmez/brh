import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  ShieldCheck,
  Globe2,
  Factory,
  Truck,
  Boxes,
  Shirt,
  Camera,
  Palette,
  Ruler,
  ChevronDown,
} from "lucide-react";
import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { lp } from "@/lib/i18n-path";
import { categories, products, flickr, localize } from "@/data/collections";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/fx/reveal";
import { SectionLabel } from "@/components/site/section-label";
import { ProductCard } from "@/components/site/product-card";
import { ShimmerCta } from "@/components/site/shimmer-cta";
import { TryOnPhone } from "@/components/site/try-on-phone";
import { Marquee } from "@/components/ui/marquee";
import { NumberTicker } from "@/components/ui/number-ticker";
import { AuroraText } from "@/components/ui/aurora-text";
import { BorderBeam } from "@/components/ui/border-beam";
import { OrbitingCircles } from "@/components/ui/orbiting-circles";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";

const CAPABILITIES = [
  "Dokuma",
  "Örme",
  "Özel Kumaş",
  "OEM / ODM",
  "Private Label",
  "ISO 9001",
  "İhracat",
  "Pamuk",
  "Polyester",
  "Sürdürülebilir Üretim",
];

export default async function HomePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const locale = lang as Locale;
  const dict = await getDictionary(locale);
  const t = dict.home;

  const featured = categories
    .map((c) => products.find((p) => p.category === c.key))
    .filter((p): p is (typeof products)[number] => Boolean(p));

  return (
    <>
      {/* ───────────────────────── HERO ───────────────────────── */}
      <section className="relative isolate overflow-hidden pt-28 pb-20 lg:pt-36 lg:pb-28">
        <AnimatedGridPattern
          numSquares={40}
          maxOpacity={0.07}
          duration={4}
          className="inset-x-0 inset-y-[-30%] h-[160%] skew-y-12 fill-gold/[0.05] stroke-foreground/[0.08] text-gold/25 [mask-image:radial-gradient(620px_circle_at_center,white,transparent)]"
        />
        <div className="pointer-events-none absolute -right-24 top-0 -z-10 size-[36rem] rounded-full bg-gold/15 blur-[130px]" />
        <div className="pointer-events-none absolute -left-32 top-40 -z-10 size-[28rem] rounded-full bg-[#5b9dff]/12 blur-[130px]" />

        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-muted px-4 py-1.5 backdrop-blur">
                <Sparkles className="size-3.5 text-gold" />
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-foreground/75">
                  {t.hero.badge}
                </span>
              </span>
            </Reveal>

            <Reveal delay={0.05}>
              <h1 className="mt-6 font-display text-5xl leading-[1.03] font-semibold tracking-tight text-foreground sm:text-6xl lg:text-[4.5rem]">
                {t.hero.titleLine1}{" "}
                <AuroraText colors={["#e6c87a", "#d4a84a", "#9ec1ff", "#e6c87a"]}>
                  {t.hero.titleHighlight}
                </AuroraText>
                <br />
                {t.hero.titleLine2}
              </h1>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
                {t.hero.subtitle}
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button
                  asChild
                  size="lg"
                  className="rounded-full bg-gold px-7 text-base font-semibold text-navy-deep hover:bg-gold-light glow-gold"
                >
                  <Link href={lp(locale, "/collections")}>
                    {t.hero.ctaPrimary}
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="group rounded-full border-border bg-muted px-6 text-base font-medium text-foreground hover:bg-accent hover:text-foreground"
                >
                  <Link href={lp(locale, "/try-on")}>
                    {t.hero.ctaSecondary}
                    <span className="ml-1 rounded-full bg-gold/20 px-2 py-0.5 text-[11px] font-semibold text-gold-light">
                      {t.tryOn.badge}
                    </span>
                  </Link>
                </Button>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 font-mono text-xs uppercase tracking-wider text-muted-foreground">
                <span className="inline-flex items-center gap-2">
                  <ShieldCheck className="size-4 text-gold" /> ISO 9001
                </span>
                <span className="inline-flex items-center gap-2">
                  <Globe2 className="size-4 text-gold" /> AB · MENA · Afrika
                </span>
                <span className="inline-flex items-center gap-2">
                  <Factory className="size-4 text-gold" /> OEM / ODM · 2006
                </span>
              </div>
            </Reveal>
          </div>

          {/* AI Try-On telefon mockup */}
          <Reveal delay={0.1} className="relative hidden lg:block">
            <div className="relative mx-auto flex h-[36rem] w-full max-w-md items-center justify-center">
              <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 size-[26rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/15 blur-[120px]" />
              <div className="pointer-events-none absolute inset-0 -z-10 bg-grid-navy opacity-50 [mask-image:radial-gradient(280px_circle_at_center,white,transparent)]" />

              <TryOnPhone
                modelImage={flickr("model,fashion,fullbody", "hero-tryon", 640, 1320)}
                garmentThumbs={[
                  flickr("model,fashion,fullbody", "studio-2", 140, 170),
                  flickr("model,fashion,fullbody", "studio-4", 140, 170),
                  flickr("model,fashion,fullbody", "tryon-result", 140, 170),
                  flickr("model,fashion,fullbody", "studio-3", 140, 170),
                ]}
                labels={{
                  app: locale === "tr" ? "AI Deneme Kabini" : "AI Try-On",
                  live: locale === "tr" ? "Canlı" : "Live",
                  choose: locale === "tr" ? "Ürünü seç, dene" : "Pick & try on",
                  cta: locale === "tr" ? "Üzerimde Dene" : "Try it on me",
                  badge: t.tryOn.badge,
                  alt: locale === "tr" ? "Sanal deneme kabini" : "Virtual try-on",
                }}
              />

              {/* Yüzen 'önce' fotoğrafı */}
              <div className="absolute left-0 top-14 z-30 w-28">
                <div className="glass-strong overflow-hidden rounded-2xl p-1.5">
                  <div className="relative aspect-square overflow-hidden rounded-xl">
                    <Image
                      src={flickr("model,fashion,fullbody", "hero-tryon", 320, 480)}
                      alt=""
                      fill
                      sizes="112px"
                      className="object-cover grayscale"
                    />
                    <span className="absolute bottom-1 left-1 rounded bg-navy-deep/70 px-1.5 py-0.5 font-mono text-[9px] text-cream">
                      {locale === "tr" ? "Önce" : "Before"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Yüzen metrik */}
              <div className="glass-strong absolute bottom-12 right-0 z-30 rounded-2xl px-4 py-3">
                <div className="font-display text-2xl font-semibold text-gold">+35%</div>
                <div className="font-mono text-[10px] uppercase tracking-wide text-muted-foreground">
                  {locale === "tr" ? "Dönüşüm" : "Conversion"}
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-16 flex justify-center lg:hidden">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-muted-foreground">
            <ChevronDown className="size-4 animate-bounce" /> {t.hero.scroll}
          </span>
        </div>
      </section>

      {/* ─────────────────── KAPASİTE MARQUEE ─────────────────── */}
      <section className="border-y border-border bg-muted py-5">
        <Marquee pauseOnHover className="[--duration:38s] [--gap:1.25rem]">
          {CAPABILITIES.map((word) => (
            <span
              key={word}
              className="mx-1 inline-flex items-center gap-2 rounded-full border border-border bg-muted px-5 py-2 text-sm font-medium text-foreground/80"
            >
              <span className="size-1.5 rounded-full bg-gold" />
              {word}
            </span>
          ))}
        </Marquee>
      </section>

      {/* ───────────────────────── STATS ──────────────────────── */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {[
              { value: t.stats.foundedValue, label: t.stats.founded },
              { value: t.stats.marketsValue, label: t.stats.markets },
              { value: t.stats.qualityValue, label: t.stats.quality },
              { value: t.stats.capacityValue, label: t.stats.capacity },
            ].map((s, i) => (
              <Reveal key={s.label} delay={i * 0.07}>
                <div className="glass flex h-full flex-col items-center justify-center px-4 py-9 text-center">
                  <span className="font-display text-3xl font-semibold text-gradient-gold lg:text-4xl">
                    {s.value}
                  </span>
                  <span className="mt-2 font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
                    {s.label}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────── KOLEKSİYONLAR ────────────────── */}
      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <Reveal>
                <SectionLabel>{t.collections.label}</SectionLabel>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="mt-4 font-display text-3xl font-semibold text-foreground sm:text-4xl">
                  {t.collections.title}
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-3 text-muted-foreground">{t.collections.desc}</p>
              </Reveal>
            </div>
            <Reveal delay={0.1}>
              <Link
                href={lp(locale, "/collections")}
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-foreground transition-colors hover:text-gold"
              >
                {t.collections.cta}
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </Reveal>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-5 lg:grid-cols-4">
            {featured.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.06}>
                <ProductCard product={p} lang={locale} priority={i === 0} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ────────────────────── AI TRY-ON ─────────────────────── */}
      <section className="relative isolate overflow-hidden border-y border-border py-20 lg:py-28">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-grid-navy opacity-50" />
        <div className="pointer-events-none absolute right-1/4 top-0 -z-10 size-[30rem] rounded-full bg-gold/12 blur-[130px]" />
        <div className="pointer-events-none absolute left-0 bottom-0 -z-10 size-96 rounded-full bg-[#8b7bff]/10 blur-[130px]" />

        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <Reveal>
              <SectionLabel>{t.tryOn.label}</SectionLabel>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
                <span className="text-gradient-ai">{t.tryOn.title}</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
                {t.tryOn.desc}
              </p>
            </Reveal>

            <div className="mt-9 grid gap-4 sm:grid-cols-3">
              {[
                { v: 35, sign: "+", label: locale === "tr" ? "Satış dönüşümü" : "Sales conversion" },
                { v: 28, sign: "−", label: locale === "tr" ? "İade oranı" : "Return rate" },
                { v: 18, sign: "+", label: locale === "tr" ? "Ortalama sepet" : "Average cart" },
              ].map((m, i) => (
                <Reveal key={m.label} delay={0.1 + i * 0.07}>
                  <div className="glass p-5">
                    <div className="font-display text-3xl font-semibold text-gold">
                      {m.sign}
                      <NumberTicker value={m.v} className="text-gold" />%
                    </div>
                    <p className="mt-1.5 text-xs leading-snug text-muted-foreground">{m.label}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.25}>
              <div className="mt-9">
                <Button
                  asChild
                  size="lg"
                  className="rounded-full bg-gold px-7 text-base font-semibold text-navy-deep hover:bg-gold-light glow-gold"
                >
                  <Link href={lp(locale, "/try-on")}>
                    {t.tryOn.cta}
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="hidden lg:block">
            <div className="glass relative mx-auto flex h-[26rem] w-full max-w-md items-center justify-center overflow-hidden">
              <BorderBeam size={120} duration={9} colorFrom="#d4a84a" colorTo="#9ec1ff" />
              <div className="relative z-10 flex size-24 flex-col items-center justify-center rounded-2xl bg-gradient-to-b from-gold to-gold-dark text-navy-deep shadow-xl">
                <Sparkles className="size-7" />
                <span className="mt-1 font-mono text-xs font-bold tracking-wide">AI</span>
              </div>

              <OrbitingCircles radius={110} duration={22} iconSize={46} path={false}>
                <OrbIcon icon={<Shirt className="size-5" />} />
                <OrbIcon icon={<Camera className="size-5" />} />
                <OrbIcon icon={<Palette className="size-5" />} />
                <OrbIcon icon={<Ruler className="size-5" />} />
              </OrbitingCircles>
              <OrbitingCircles radius={170} duration={28} reverse iconSize={40} path={false}>
                <OrbIcon icon={<Sparkles className="size-4" />} muted />
                <OrbIcon icon={<Globe2 className="size-4" />} muted />
                <OrbIcon icon={<Boxes className="size-4" />} muted />
              </OrbitingCircles>

              <span className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full border border-border bg-navy/60 px-3 py-1 font-mono text-[10px] uppercase tracking-wide text-gold-light backdrop-blur">
                {t.tryOn.badge}
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ─────────────────────── EXPORT & B2B ─────────────────── */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <Reveal>
              <SectionLabel>{t.export.label}</SectionLabel>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-4 font-display text-3xl font-semibold text-foreground sm:text-4xl">
                {t.export.title}
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-3 text-muted-foreground">{t.export.desc}</p>
            </Reveal>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              { icon: Factory, title: t.export.feature1Title, desc: t.export.feature1Desc },
              { icon: Truck, title: t.export.feature2Title, desc: t.export.feature2Desc },
              { icon: Boxes, title: t.export.feature3Title, desc: t.export.feature3Desc },
            ].map((f, i) => (
              <Reveal key={f.title} delay={i * 0.07}>
                <div className="group glass h-full p-7 transition-all hover:border-gold/40 hover:bg-secondary">
                  <span className="grid size-12 place-items-center rounded-xl bg-gold/15 text-gold transition-colors group-hover:bg-gold group-hover:text-navy-deep">
                    <f.icon className="size-6" />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-semibold text-foreground">
                    {f.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <div className="mt-9">
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-full border-border bg-muted px-7 text-base font-semibold text-foreground hover:bg-accent hover:text-foreground"
              >
                <Link href={lp(locale, "/export")}>
                  {t.export.cta}
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ─────────────────────── FINAL CTA ────────────────────── */}
      <section className="relative px-4 pb-24 sm:px-6 lg:px-8">
        <div className="glass-strong relative mx-auto max-w-5xl overflow-hidden px-6 py-16 text-center sm:py-20">
          <BorderBeam size={180} duration={12} colorFrom="#d4a84a" colorTo="#9ec1ff" />
          <div className="pointer-events-none absolute inset-0 -z-10 bg-grid-navy opacity-50" />
          <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 size-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/12 blur-[120px]" />
          <Reveal>
            <h2 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
              <span className="text-gradient-cream">{t.cta.title}</span>
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mx-auto mt-5 max-w-xl text-lg text-muted-foreground">{t.cta.desc}</p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <ShimmerCta href={lp(locale, "/export")} background="#d4a84a" shimmerColor="#ffffff">
                <span className="font-semibold text-navy-deep">{t.cta.primary}</span>
                <ArrowRight className="ml-1.5 size-4 text-navy-deep" />
              </ShimmerCta>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-full border-border bg-muted px-7 text-base font-medium text-foreground hover:bg-accent hover:text-foreground"
              >
                <Link href={lp(locale, "/contact")}>{t.cta.secondary}</Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

function OrbIcon({ icon, muted = false }: { icon: React.ReactNode; muted?: boolean }) {
  return (
    <span
      className={
        muted
          ? "grid size-full place-items-center rounded-xl border border-border bg-muted text-muted-foreground backdrop-blur"
          : "grid size-full place-items-center rounded-xl border border-gold/30 bg-navy text-gold shadow-lg"
      }
    >
      {icon}
    </span>
  );
}
