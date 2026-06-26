import type { Locale } from "@/i18n/config";

/** Locale-önekli yol üretir: lp("tr", "/collections") -> "/tr/collections" */
export function lp(lang: Locale, path: string): string {
  if (path === "/" || path === "") return `/${lang}`;
  return `/${lang}${path.startsWith("/") ? path : `/${path}`}`;
}
