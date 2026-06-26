import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { lp } from "@/lib/i18n-path";
import { cn } from "@/lib/utils";
import {
  productImage,
  categories,
  localize,
  type Product,
} from "@/data/collections";

export function ProductCard({
  product,
  lang,
  priority = false,
  className,
}: {
  product: Product;
  lang: Locale;
  priority?: boolean;
  className?: string;
}) {
  const name = localize(product.name, lang);
  const category = categories.find((c) => c.key === product.category);
  const categoryLabel = category ? localize(category.label, lang) : product.category;

  return (
    <Link
      href={lp(lang, `/collections/${product.slug}`)}
      className={cn("group block", className)}
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-navy ring-1 ring-border">
        <Image
          src={productImage(product)}
          alt={name}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        />
        {/* Marka duotone kaplaması */}
        <div className="absolute inset-0 bg-gradient-to-t from-navy/75 via-navy/15 to-transparent" />
        <div className="absolute inset-0 bg-navy/15 mix-blend-multiply" />

        <span className="absolute left-3 top-3 rounded-full bg-cream/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-navy backdrop-blur">
          {categoryLabel}
        </span>
        <span className="absolute bottom-3 right-3 rounded-full border border-cream/20 bg-navy/40 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wide text-cream/90 backdrop-blur">
          {product.model}
        </span>
      </div>

      <div className="mt-3.5 px-0.5">
        <h3 className="font-display text-lg font-semibold text-foreground transition-colors group-hover:text-gold">
          {name}
        </h3>
        <p className="mt-0.5 text-sm text-muted-foreground">{localize(product.tagline, lang)}</p>
      </div>
    </Link>
  );
}
