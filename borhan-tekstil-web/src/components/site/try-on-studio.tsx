import Image from "next/image";
import { Sparkles, Plus } from "lucide-react";
import { ImageCompareSlider } from "./image-compare-slider";
import { BorderBeam } from "@/components/ui/border-beam";

export interface TryOnStudioProps {
  image: string;
  thumbs: string[];
  alt: string;
  studioLabel: string;
  liveLabel: string;
  beforeLabel: string;
  afterLabel: string;
  badge: string;
  sizes?: string;
}

const COLORS = ["#0e2138", "#d4a84a", "#9aa88f", "#b8b2a3", "#1a1a1a"];
const SIZES = ["S", "M", "L", "XL"];
// Dekoratif vücut analizi noktaları (AI landmark hissi)
const POINTS = [
  { x: 50, y: 18 },
  { x: 38, y: 33 },
  { x: 62, y: 33 },
  { x: 50, y: 46 },
  { x: 42, y: 64 },
  { x: 58, y: 64 },
];

export function TryOnStudio({
  image,
  thumbs,
  alt,
  studioLabel,
  liveLabel,
  beforeLabel,
  afterLabel,
  badge,
  sizes,
}: TryOnStudioProps) {
  return (
    <div className="glass-strong relative overflow-hidden rounded-3xl p-3 sm:p-4">
      <BorderBeam size={170} duration={10} colorFrom="#d4a84a" colorTo="#9ec1ff" />

      {/* Üst bar */}
      <div className="mb-3 flex items-center justify-between px-1">
        <div className="flex items-center gap-2.5">
          <span className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-gold/80" />
            <span className="size-2.5 rounded-full bg-muted-foreground/40" />
            <span className="size-2.5 rounded-full bg-muted-foreground/40" />
          </span>
          <span className="font-mono text-xs text-muted-foreground">{studioLabel}</span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wide text-gold">
          <span className="size-1.5 animate-pulse rounded-full bg-emerald-400" />
          {liveLabel}
        </span>
      </div>

      {/* Slider + AI katmanları */}
      <div className="relative">
        <ImageCompareSlider
          src={image}
          alt={alt}
          beforeLabel={beforeLabel}
          afterLabel={afterLabel}
          sizes={sizes}
          className="aspect-[4/5] rounded-2xl ring-1 ring-border"
        />

        {/* Vücut analizi noktaları */}
        <svg className="pointer-events-none absolute inset-0 z-20 size-full" aria-hidden>
          {POINTS.map((p, i) => (
            <g key={i}>
              <circle cx={`${p.x}%`} cy={`${p.y}%`} r="6" fill="rgba(212,168,74,0.18)" />
              <circle cx={`${p.x}%`} cy={`${p.y}%`} r="2.5" fill="#d4a84a" />
            </g>
          ))}
        </svg>

        <span className="pointer-events-none absolute bottom-3 left-3 z-20 inline-flex items-center gap-1.5 rounded-full bg-navy-deep/70 px-3 py-1 font-mono text-[10px] uppercase tracking-wide text-gold-light backdrop-blur">
          <Sparkles className="size-3" /> {badge}
        </span>
      </div>

      {/* Araç çubuğu: kıyafet seçici + renk + beden */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-muted/60 p-2.5">
        <div className="flex items-center gap-2">
          {thumbs.slice(0, 3).map((t, i) => (
            <span
              key={i}
              className="relative size-10 overflow-hidden rounded-lg ring-1 ring-border first:ring-2 first:ring-gold"
            >
              <Image src={t} alt="" fill sizes="40px" className="object-cover" />
            </span>
          ))}
          <span className="grid size-10 place-items-center rounded-lg border border-dashed border-border text-muted-foreground">
            <Plus className="size-4" />
          </span>
        </div>

        <div className="hidden items-center gap-1.5 sm:flex">
          {COLORS.map((c) => (
            <span
              key={c}
              className="size-5 rounded-full ring-1 ring-border"
              style={{ backgroundColor: c }}
            />
          ))}
        </div>

        <div className="flex items-center gap-1">
          {SIZES.map((s, i) => (
            <span
              key={s}
              className={
                i === 1
                  ? "rounded-md bg-gold px-2 py-0.5 text-xs font-semibold text-navy-deep"
                  : "rounded-md border border-border px-2 py-0.5 text-xs text-muted-foreground"
              }
            >
              {s}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
