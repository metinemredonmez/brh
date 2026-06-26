import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Sparkles, Check } from "lucide-react";
import { locales, isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { lp } from "@/lib/i18n-path";
import {
  products,
  getProduct,
  getRelated,
  productImage,
  localize,
  categories,
} from "@/data/collections";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/fx/reveal";
import { ProductCard } from "@/components/site/product-card";

export function generateStaticParams() {
  return locales.flatMap((lang) => products.map((p) => ({ lang, slug: p.slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLocale(lang)) return {};
  const product = getProduct(slug);
  if (!product) return {};
  return {
    title: localize(product.name, lang),
    description: localize(product.tagline, lang),
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const locale = lang as Locale;
  const product = getProduct(slug);
  if (!product) notFound();

  const dict = await getDictionary(locale);
  const d = dict.collections.detail;
  const name = localize(product.name, locale);
  const category = categories.find((c) => c.key === product.category);
  const categoryLabel = category ? localize(category.label, locale) : product.category;
  const related = getRelated(slug, product.category);

  const specs = [
    { label: d.fabric, value: localize(product.fabric, locale) },
    { label: d.composition, value: localize(product.composition, locale) },
    { label: d.moq, value: product.moq },
    { label: d.model, value: product.model },
  ];

  return (
    <article className="pt-28 pb-24 lg:pt-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link
          href={lp(locale, "/collections")}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" /> {d.back}
        </Link>

        <div className="mt-6 grid gap-10 lg:grid-cols-2 lg:gap-14">
          {/* Galeri */}
          <Reveal>
            <div className="grid gap-3">
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-navy ring-1 ring-border">
                <Image
                  src={productImage(product, 900, 1125)}
                  alt={name}
                  fill
                  priority
                  sizes="(min-width:1024px) 45vw, 100vw"
                  className="object-cover"
                />
                <span className="absolute left-4 top-4 rounded-full bg-cream/90 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wide text-navy-deep">
                  {categoryLabel}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {["a", "b", "c"].map((s) => (
                  <div
                    key={s}
                    className="relative aspect-square overflow-hidden rounded-2xl bg-navy ring-1 ring-border"
                  >
                    <Image
                      src={productImage(product, 400, 400, `-${s}`)}
                      alt={name}
                      fill
                      sizes="180px"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Bilgi */}
          <Reveal delay={0.08}>
            <div>
              <span className="font-mono text-sm uppercase tracking-[0.18em] text-gold">
                {product.model}
              </span>
              <h1 className="mt-2 font-display text-3xl font-semibold text-foreground sm:text-4xl">
                {name}
              </h1>
              <p className="mt-3 text-lg text-muted-foreground">
                {localize(product.tagline, locale)}
              </p>

              {/* Specs */}
              <dl className="mt-7 grid grid-cols-2 gap-3">
                {specs.map((s) => (
                  <div key={s.label} className="glass px-5 py-4">
                    <dt className="font-mono text-xs uppercase tracking-wide text-muted-foreground">
                      {s.label}
                    </dt>
                    <dd className="mt-1 font-medium text-foreground">{s.value}</dd>
                  </div>
                ))}
              </dl>

              {/* Bedenler */}
              <div className="mt-7">
                <h3 className="text-sm font-semibold text-foreground">{d.sizes}</h3>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <span
                      key={size}
                      className="rounded-lg border border-border bg-muted px-3 py-1.5 text-sm font-medium text-foreground"
                    >
                      {size}
                    </span>
                  ))}
                </div>
              </div>

              {/* Renkler */}
              <div className="mt-6">
                <h3 className="text-sm font-semibold text-foreground">{d.colors}</h3>
                <div className="mt-2.5 flex flex-wrap gap-3">
                  {product.colors.map((color) => (
                    <span key={color.hex} className="inline-flex items-center gap-2">
                      <span
                        className="size-6 rounded-full ring-1 ring-border"
                        style={{ backgroundColor: color.hex }}
                      />
                      <span className="text-sm text-muted-foreground">
                        {localize(color.name, locale)}
                      </span>
                    </span>
                  ))}
                </div>
              </div>

              {/* CTA kartları */}
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="glass border-gold/30 p-5">
                  <div className="flex items-center gap-2">
                    <Sparkles className="size-4 text-gold" />
                    <h3 className="font-display font-semibold text-foreground">{d.tryOnTitle}</h3>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {d.tryOnDesc}
                  </p>
                  <Button
                    asChild
                    variant="outline"
                    className="mt-4 w-full rounded-full border-border bg-muted font-medium text-foreground hover:bg-gold hover:text-navy-deep"
                  >
                    <Link href={lp(locale, "/try-on")}>
                      {d.tryOnCta}
                      <span className="ml-1 rounded-full bg-gold/20 px-2 py-0.5 text-[10px] font-semibold text-gold-light">
                        {dict.common.comingSoon}
                      </span>
                    </Link>
                  </Button>
                </div>

                <div className="rounded-2xl border border-gold/40 bg-gradient-to-br from-gold/15 to-gold/5 p-5">
                  <div className="flex items-center gap-2">
                    <Check className="size-4 text-gold" />
                    <h3 className="font-display font-semibold text-foreground">{d.quoteTitle}</h3>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {d.quoteDesc}
                  </p>
                  <Button
                    asChild
                    className="mt-4 w-full rounded-full bg-gold font-semibold text-navy-deep hover:bg-gold-light"
                  >
                    <Link href={lp(locale, "/export")}>
                      {dict.common.getQuote}
                      <ArrowRight className="size-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Benzer ürünler */}
        {related.length > 0 && (
          <div className="mt-20">
            <h2 className="font-display text-2xl font-semibold text-foreground">{d.related}</h2>
            <div className="mt-6 grid grid-cols-2 gap-5 lg:grid-cols-3">
              {related.map((p) => (
                <ProductCard key={p.slug} product={p} lang={locale} />
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
