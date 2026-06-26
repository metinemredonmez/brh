import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export function SectionLabel({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
  /** @deprecated tema dark-first olduğu için kullanılmıyor */
  light?: boolean;
}) {
  return (
    <span className={cn("eyebrow", className)}>
      <span aria-hidden className="text-gold/45">
        //
      </span>
      {children}
    </span>
  );
}
