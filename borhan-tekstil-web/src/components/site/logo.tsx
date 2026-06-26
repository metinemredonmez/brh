import { cn } from "@/lib/utils";

export function Logo({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span className="grid size-9 place-items-center rounded-md bg-gold font-display text-lg font-bold text-navy shadow-sm">
        B
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-base font-semibold tracking-wide">BORHAN</span>
          <span className="mt-1 text-[10px] font-semibold tracking-[0.32em] text-gold">
            TEKSTİL
          </span>
        </span>
      )}
    </span>
  );
}
