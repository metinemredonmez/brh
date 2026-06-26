import Image from "next/image";
import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export interface TryOnPhoneLabels {
  app: string;
  live: string;
  choose: string;
  cta: string;
  badge: string;
  alt: string;
}

const POINTS = [
  { x: 50, y: 15 },
  { x: 40, y: 26 },
  { x: 60, y: 26 },
  { x: 50, y: 38 },
];

export function TryOnPhone({
  modelImage,
  garmentThumbs,
  labels,
  sizes = "270px",
  className,
}: {
  modelImage: string;
  garmentThumbs: string[];
  labels: TryOnPhoneLabels;
  sizes?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative aspect-[9/19] w-[270px] rounded-[2.6rem] border-[7px] border-[#0a1018] bg-[#0a1018] shadow-2xl glow-soft",
        className,
      )}
    >
      <div className="absolute inset-0 overflow-hidden rounded-[2rem]">
        {/* Ekran: renkli (AI sonucu) */}
        <Image src={modelImage} alt={labels.alt} fill sizes={sizes} className="object-cover" priority />

        {/* Gri (yüklenen foto) — otomatik yukarıdan aşağı "giydiriliyor" */}
        <div className="animate-reveal absolute inset-0">
          <Image
            src={modelImage}
            alt=""
            fill
            sizes={sizes}
            className="object-cover grayscale contrast-[1.05] brightness-95"
          />
          <div className="absolute inset-0 bg-navy-deep/15" />
        </div>

        <div className="absolute inset-0 bg-gradient-to-t from-[#0a1018]/85 via-transparent to-[#0a1018]/30" />

        {/* Tarama çizgisi */}
        <div className="pointer-events-none absolute inset-x-0 z-10 animate-scan">
          <div className="h-10 bg-gradient-to-b from-transparent via-gold/30 to-transparent" />
          <div className="h-px bg-gold/80 shadow-[0_0_12px_2px_rgba(212,168,74,0.6)]" />
        </div>

        {/* Vücut noktaları */}
        <svg className="pointer-events-none absolute inset-0 z-10 size-full" aria-hidden>
          {POINTS.map((p, i) => (
            <g key={i}>
              <circle cx={`${p.x}%`} cy={`${p.y}%`} r="5" fill="rgba(212,168,74,0.2)" />
              <circle cx={`${p.x}%`} cy={`${p.y}%`} r="2" fill="#d4a84a" />
            </g>
          ))}
        </svg>

        {/* Çentik */}
        <div className="absolute left-1/2 top-2 z-20 h-5 w-24 -translate-x-1/2 rounded-full bg-[#0a1018]" />

        {/* Üst uygulama çubuğu */}
        <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-3 pt-3.5">
          <span className="inline-flex items-center gap-1 rounded-full bg-[#0a1018]/60 px-2 py-1 font-mono text-[10px] text-gold-light backdrop-blur">
            <Sparkles className="size-3" /> {labels.app}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0a1018]/60 px-2 py-1 font-mono text-[9px] uppercase text-cream/80 backdrop-blur">
            <span className="size-1.5 animate-pulse rounded-full bg-emerald-400" /> {labels.live}
          </span>
        </div>

        {/* Alt sayfa: kıyafet seçici */}
        <div className="absolute inset-x-2 bottom-2 z-20 rounded-3xl border border-cream/15 bg-[#0a1018]/75 p-3 backdrop-blur-xl">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-cream">{labels.choose}</span>
            <span className="font-mono text-[9px] uppercase text-gold-light">{labels.badge}</span>
          </div>
          <div className="relative mt-2.5 flex items-center gap-2">
            {garmentThumbs.slice(0, 4).map((g, i) => (
              <span
                key={i}
                className="relative size-11 shrink-0 overflow-hidden rounded-xl ring-1 ring-cream/20"
              >
                <Image src={g} alt="" fill sizes="44px" className="object-cover" />
              </span>
            ))}
            {/* Otomatik gezen seçim çerçevesi */}
            <span className="animate-thumb pointer-events-none absolute left-0 top-0 z-10 size-11 rounded-xl ring-2 ring-gold" />
          </div>
          <div className="mt-3 w-full rounded-full bg-gold py-2 text-center text-sm font-semibold text-navy-deep">
            {labels.cta}
          </div>
        </div>
      </div>
    </div>
  );
}
