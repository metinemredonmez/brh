"use client";

import { useRouter } from "next/navigation";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { cn } from "@/lib/utils";

export function ShimmerCta({
  href,
  children,
  className,
  background = "#0e2138",
  shimmerColor = "#d4a84a",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  background?: string;
  shimmerColor?: string;
}) {
  const router = useRouter();
  return (
    <ShimmerButton
      onClick={() => router.push(href)}
      background={background}
      shimmerColor={shimmerColor}
      className={cn("px-7 py-3.5 text-base font-semibold text-cream", className)}
    >
      {children}
    </ShimmerButton>
  );
}
