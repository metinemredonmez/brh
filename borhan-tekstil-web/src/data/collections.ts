import type { Locale } from "@/i18n/config";

export type Category = "men" | "women" | "kids" | "fabric";

export interface Localized {
  tr: string;
  en: string;
}

export interface Product {
  slug: string;
  name: Localized;
  category: Category;
  tagline: Localized;
  fabric: Localized;
  composition: Localized;
  sizes: string[];
  colors: { name: Localized; hex: string }[];
  moq: string;
  model: "OEM" | "ODM" | "Private Label";
  seed: string;
}

/** Kategoriye göre alakalı moda/tekstil anahtar kelimeleri (LoremFlickr). */
const CATEGORY_KEYWORDS: Record<Category, string> = {
  men: "menswear,fashion",
  women: "fashion,woman,dress",
  kids: "kids,clothing",
  fabric: "textile,fabric",
};

function lockFromSeed(seed: string): number {
  let h = 5381;
  for (let i = 0; i < seed.length; i++) h = ((h * 33) ^ seed.charCodeAt(i)) >>> 0;
  return h % 100000;
}

/**
 * LoremFlickr — anahtar kelimeye göre GERÇEK (alakalı) moda/tekstil fotoğrafı,
 * `lock` ile sabit. Gerçek ürün fotoğrafları gelince kolayca değiştirilir.
 */
export function flickr(keywords: string, lock: string | number, w = 800, h = 1000): string {
  const l = typeof lock === "number" ? lock : lockFromSeed(lock);
  return `https://loremflickr.com/${w}/${h}/${keywords}?lock=${l}`;
}

/** Ürünün kategorisine uygun görsel. `variant` ile aynı üründen farklı kareler (galeri). */
export function productImage(product: Product, w = 800, h = 1000, variant = ""): string {
  return flickr(CATEGORY_KEYWORDS[product.category], product.seed + variant, w, h);
}

const WHITE = { name: { tr: "Beyaz", en: "White" }, hex: "#f5f5f0" };
const NAVY = { name: { tr: "Lacivert", en: "Navy" }, hex: "#0e2138" };
const GOLD = { name: { tr: "Hardal", en: "Mustard" }, hex: "#d4a84a" };
const STONE = { name: { tr: "Taş", en: "Stone" }, hex: "#b8b2a3" };
const BLACK = { name: { tr: "Siyah", en: "Black" }, hex: "#1a1a1a" };
const SAGE = { name: { tr: "Adaçayı", en: "Sage" }, hex: "#9aa88f" };

export const products: Product[] = [
  {
    slug: "premium-oxford-shirt",
    name: { tr: "Premium Oxford Gömlek", en: "Premium Oxford Shirt" },
    category: "men",
    tagline: { tr: "Klasik kesim, yüksek gramaj", en: "Classic fit, high grammage" },
    fabric: { tr: "Oxford Dokuma", en: "Oxford Weave" },
    composition: { tr: "%100 Pamuk", en: "100% Cotton" },
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [WHITE, NAVY, STONE],
    moq: "300",
    model: "Private Label",
    seed: "men-shirt-1",
  },
  {
    slug: "merino-knit-sweater",
    name: { tr: "Merino Triko Kazak", en: "Merino Knit Sweater" },
    category: "men",
    tagline: { tr: "İnce örgü, nefes alan yapı", en: "Fine knit, breathable" },
    fabric: { tr: "Merino Örme", en: "Merino Knit" },
    composition: { tr: "%70 Yün %30 Akrilik", en: "70% Wool 30% Acrylic" },
    sizes: ["S", "M", "L", "XL"],
    colors: [NAVY, STONE, BLACK],
    moq: "250",
    model: "ODM",
    seed: "men-knit-2",
  },
  {
    slug: "tailored-chino",
    name: { tr: "Dar Kesim Chino", en: "Tailored Chino" },
    category: "men",
    tagline: { tr: "Esnek dokuma, gün boyu konfor", en: "Stretch weave, all-day comfort" },
    fabric: { tr: "Gabardin", en: "Gabardine" },
    composition: { tr: "%98 Pamuk %2 Elastan", en: "98% Cotton 2% Elastane" },
    sizes: ["29", "30", "31", "32", "34", "36"],
    colors: [STONE, NAVY, BLACK],
    moq: "300",
    model: "Private Label",
    seed: "men-chino-3",
  },
  {
    slug: "silk-blend-blouse",
    name: { tr: "İpek Karışım Bluz", en: "Silk-Blend Blouse" },
    category: "women",
    tagline: { tr: "Akışkan duruş, mat saten", en: "Fluid drape, matte satin" },
    fabric: { tr: "Saten Dokuma", en: "Satin Weave" },
    composition: { tr: "%60 Viskon %40 İpek", en: "60% Viscose 40% Silk" },
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [WHITE, GOLD, SAGE],
    moq: "200",
    model: "ODM",
    seed: "women-blouse-1",
  },
  {
    slug: "wrap-midi-dress",
    name: { tr: "Anvelop Midi Elbise", en: "Wrap Midi Dress" },
    category: "women",
    tagline: { tr: "Kruvaze form, zarif düşüş", en: "Cross-front, elegant fall" },
    fabric: { tr: "Krep Dokuma", en: "Crepe Weave" },
    composition: { tr: "%95 Polyester %5 Elastan", en: "95% Polyester 5% Elastane" },
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [NAVY, BLACK, GOLD],
    moq: "200",
    model: "Private Label",
    seed: "women-dress-2",
  },
  {
    slug: "oversize-knit-cardigan",
    name: { tr: "Oversize Triko Hırka", en: "Oversize Knit Cardigan" },
    category: "women",
    tagline: { tr: "Hacimli örgü, yumuşak tuşe", en: "Chunky knit, soft touch" },
    fabric: { tr: "Pamuk Örme", en: "Cotton Knit" },
    composition: { tr: "%80 Pamuk %20 Polyamid", en: "80% Cotton 20% Polyamide" },
    sizes: ["S/M", "L/XL"],
    colors: [STONE, SAGE, WHITE],
    moq: "180",
    model: "ODM",
    seed: "women-cardigan-3",
  },
  {
    slug: "kids-organic-tee",
    name: { tr: "Organik Çocuk Tişört", en: "Organic Kids Tee" },
    category: "kids",
    tagline: { tr: "Yumuşak, sertifikalı pamuk", en: "Soft, certified cotton" },
    fabric: { tr: "Süprem Örme", en: "Single Jersey" },
    composition: { tr: "%100 Organik Pamuk", en: "100% Organic Cotton" },
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y"],
    colors: [WHITE, GOLD, SAGE],
    moq: "400",
    model: "Private Label",
    seed: "kids-tee-1",
  },
  {
    slug: "kids-fleece-hoodie",
    name: { tr: "Polar Çocuk Sweatshirt", en: "Kids Fleece Hoodie" },
    category: "kids",
    tagline: { tr: "Sıcak tutan, dayanıklı", en: "Warm and durable" },
    fabric: { tr: "Üç İplik", en: "Three-Thread Fleece" },
    composition: { tr: "%65 Pamuk %35 Polyester", en: "65% Cotton 35% Polyester" },
    sizes: ["3-4Y", "5-6Y", "7-8Y", "9-10Y"],
    colors: [NAVY, STONE, BLACK],
    moq: "350",
    model: "ODM",
    seed: "kids-hoodie-2",
  },
  {
    slug: "kids-denim-set",
    name: { tr: "Çocuk Denim Takım", en: "Kids Denim Set" },
    category: "kids",
    tagline: { tr: "İkili takım, esnek denim", en: "Two-piece, stretch denim" },
    fabric: { tr: "Denim", en: "Denim" },
    composition: { tr: "%92 Pamuk %8 Elastan", en: "92% Cotton 8% Elastane" },
    sizes: ["2-3Y", "4-5Y", "6-7Y"],
    colors: [NAVY, STONE],
    moq: "300",
    model: "Private Label",
    seed: "kids-denim-3",
  },
  {
    slug: "poplin-fabric-roll",
    name: { tr: "Poplin Kumaş (Top)", en: "Poplin Fabric (Roll)" },
    category: "fabric",
    tagline: { tr: "Gömleklik, ince poplin", en: "Shirting, fine poplin" },
    fabric: { tr: "Poplin Dokuma", en: "Poplin Weave" },
    composition: { tr: "%100 Pamuk · 120 g/m²", en: "100% Cotton · 120 gsm" },
    sizes: ["En 150 cm"],
    colors: [WHITE, NAVY, STONE, SAGE],
    moq: "1000 m",
    model: "OEM",
    seed: "fabric-poplin-1",
  },
  {
    slug: "interlock-jersey-roll",
    name: { tr: "İnterlok Örme (Top)", en: "Interlock Jersey (Roll)" },
    category: "fabric",
    tagline: { tr: "Çift yüz, yüksek gramaj", en: "Double-face, high grammage" },
    fabric: { tr: "İnterlok Örme", en: "Interlock Knit" },
    composition: { tr: "%95 Pamuk %5 Elastan · 220 g/m²", en: "95% Cotton 5% Elastane · 220 gsm" },
    sizes: ["En 180 cm"],
    colors: [WHITE, BLACK, NAVY, GOLD],
    moq: "800 kg",
    model: "OEM",
    seed: "fabric-interlock-2",
  },
  {
    slug: "twill-fabric-roll",
    name: { tr: "Gabardin Kumaş (Top)", en: "Twill Fabric (Roll)" },
    category: "fabric",
    tagline: { tr: "Pantolonluk, esnek dokuma", en: "Trouser-weight, stretch weave" },
    fabric: { tr: "Gabardin Dokuma", en: "Twill Weave" },
    composition: { tr: "%97 Pamuk %3 Elastan · 260 g/m²", en: "97% Cotton 3% Elastane · 260 gsm" },
    sizes: ["En 150 cm"],
    colors: [STONE, NAVY, BLACK],
    moq: "1000 m",
    model: "OEM",
    seed: "fabric-twill-3",
  },
];

export const categories: { key: Category; label: Localized; seed: string }[] = [
  { key: "men", label: { tr: "Erkek", en: "Men" }, seed: "cat-men" },
  { key: "women", label: { tr: "Kadın", en: "Women" }, seed: "cat-women" },
  { key: "kids", label: { tr: "Çocuk", en: "Kids" }, seed: "cat-kids" },
  { key: "fabric", label: { tr: "Kumaş", en: "Fabric" }, seed: "cat-fabric" },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getRelated(slug: string, category: Category, limit = 3): Product[] {
  return products
    .filter((p) => p.category === category && p.slug !== slug)
    .slice(0, limit);
}

export function localize(value: Localized, locale: Locale): string {
  return value[locale] ?? value.tr;
}
