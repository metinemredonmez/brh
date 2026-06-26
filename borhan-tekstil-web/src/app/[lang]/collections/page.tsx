import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { products } from "@/data/collections";
import { PageHeader } from "@/components/site/page-header";
import { CollectionsGrid } from "@/components/site/collections-grid";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return { title: dict.nav.collections, description: dict.collections.desc };
}

export default async function CollectionsPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const locale = lang as Locale;
  const dict = await getDictionary(locale);
  const c = dict.collections;

  return (
    <>
      <PageHeader badge={c.badge} title={c.title} subtitle={c.desc} />
      <section className="bg-background py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CollectionsGrid products={products} lang={locale} allLabel={c.filterAll} />
        </div>
      </section>
    </>
  );
}
