"use client";

import { useState } from "react";
import { categories, localize, type Product, type Category } from "@/data/collections";
import type { Locale } from "@/i18n/config";
import { cn } from "@/lib/utils";
import { ProductCard } from "./product-card";

export function CollectionsGrid({
  products,
  lang,
  allLabel,
}: {
  products: Product[];
  lang: Locale;
  allLabel: string;
}) {
  const [active, setActive] = useState<Category | "all">("all");

  const tabs: { key: Category | "all"; label: string }[] = [
    { key: "all", label: allLabel },
    ...categories.map((c) => ({ key: c.key, label: localize(c.label, lang) })),
  ];

  const filtered = active === "all" ? products : products.filter((p) => p.category === active);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setActive(t.key)}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-medium transition-colors",
              active === t.key
                ? "bg-gold text-navy-deep"
                : "glass text-foreground/70 hover:text-foreground",
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="mt-9 grid grid-cols-2 gap-5 lg:grid-cols-4">
        {filtered.map((p, i) => (
          <ProductCard key={p.slug} product={p} lang={lang} priority={i < 2} />
        ))}
      </div>
    </div>
  );
}
