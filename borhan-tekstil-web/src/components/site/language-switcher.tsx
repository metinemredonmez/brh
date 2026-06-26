"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, type Locale } from "@/i18n/config";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({ current, className }: { current: Locale; className?: string }) {
  const pathname = usePathname() || `/${current}`;

  function swap(locale: Locale): string {
    const segments = pathname.split("/");
    segments[1] = locale;
    return segments.join("/") || `/${locale}`;
  }

  return (
    <div className={cn("flex items-center gap-1.5 text-sm font-medium", className)}>
      {locales.map((l, i) => (
        <span key={l} className="flex items-center">
          {i > 0 && <span className="mx-1.5 opacity-30">/</span>}
          <Link
            href={swap(l)}
            aria-current={l === current ? "true" : undefined}
            className={cn(
              "uppercase tracking-wide transition-colors",
              l === current ? "text-gold" : "opacity-55 hover:opacity-100",
            )}
          >
            {l}
          </Link>
        </span>
      ))}
    </div>
  );
}
