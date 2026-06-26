"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { ChevronsLeftRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function ImageCompareSlider({
  src,
  alt,
  beforeLabel,
  afterLabel,
  className,
  sizes = "(min-width:1024px) 40vw, 100vw",
}: {
  src: string;
  alt: string;
  beforeLabel: string;
  afterLabel: string;
  className?: string;
  sizes?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const [pos, setPos] = useState(52);

  const setFromClientX = useCallback((clientX: number) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const p = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(3, Math.min(97, p)));
  }, []);

  return (
    <div
      ref={ref}
      className={cn("relative select-none overflow-hidden", className)}
      style={{ touchAction: "none" }}
      onPointerDown={(e) => {
        dragging.current = true;
        (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
        setFromClientX(e.clientX);
      }}
      onPointerMove={(e) => dragging.current && setFromClientX(e.clientX)}
      onPointerUp={() => (dragging.current = false)}
      onPointerCancel={() => (dragging.current = false)}
    >
      {/* AFTER (renkli — AI sonucu) */}
      <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" priority />

      {/* BEFORE (gri — yüklenen fotoğraf), slider kadar görünür */}
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          className="object-cover grayscale contrast-[1.05] brightness-95"
        />
        <div className="absolute inset-0 bg-navy-deep/10" />
      </div>

      {/* Etiketler */}
      <span className="pointer-events-none absolute left-3 top-3 z-10 rounded-full bg-navy-deep/70 px-2.5 py-1 font-mono text-[11px] font-medium text-cream backdrop-blur">
        {beforeLabel}
      </span>
      <span className="pointer-events-none absolute right-3 top-3 z-10 inline-flex items-center gap-1 rounded-full bg-gold px-2.5 py-1 font-mono text-[11px] font-semibold text-navy-deep">
        {afterLabel}
      </span>

      {/* Tutamak */}
      <div className="pointer-events-none absolute inset-y-0 z-10" style={{ left: `${pos}%` }}>
        <div className="absolute inset-y-0 -ml-[1.5px] w-[3px] bg-gold/90" />
        <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 grid size-10 cursor-ew-resize place-items-center rounded-full border-2 border-cream/80 bg-gold text-navy-deep shadow-xl">
          <ChevronsLeftRight className="size-4" />
        </div>
      </div>
    </div>
  );
}
