"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { lp } from "@/lib/i18n-path";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";
import { LanguageSwitcher } from "./language-switcher";
import { ThemeToggle } from "./theme-toggle";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export interface NavLabels {
  home: string;
  about: string;
  collections: string;
  tryOn: string;
  export: string;
  contact: string;
  cta: string;
}

export function Navbar({ lang, nav }: { lang: Locale; nav: NavLabels }) {
  const pathname = usePathname() || lp(lang, "/");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const isHome = pathname === lp(lang, "/");
  const solid = scrolled || !isHome || open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const items = [
    { href: "/collections", label: nav.collections },
    { href: "/try-on", label: nav.tryOn },
    { href: "/export", label: nav.export },
    { href: "/about", label: nav.about },
    { href: "/contact", label: nav.contact },
  ];

  const isActive = (href: string) =>
    pathname === lp(lang, href) || pathname.startsWith(lp(lang, href) + "/");

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        solid
          ? "border-b border-border bg-background/80 backdrop-blur-xl"
          : "bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href={lp(lang, "/")} aria-label="Borhan Tekstil" className="shrink-0 text-foreground">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {items.map((item) => (
            <Link
              key={item.href}
              href={lp(lang, item.href)}
              className={cn(
                "rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                isActive(item.href)
                  ? "text-gold"
                  : "text-foreground/65 hover:text-foreground",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageSwitcher current={lang} className="hidden text-foreground sm:flex" />
          <ThemeToggle className="hidden sm:inline-flex" />
          <Button
            asChild
            className="hidden rounded-full bg-gold font-semibold text-navy-deep hover:bg-gold-light sm:inline-flex"
          >
            <Link href={lp(lang, "/export")}>{nav.cta}</Link>
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button
                aria-label={nav.cta}
                className="inline-flex size-10 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-accent lg:hidden"
              >
                <Menu className="size-5" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] border-l-border bg-background p-0">
              <SheetHeader className="border-b border-border px-6 py-5 text-left">
                <SheetTitle asChild>
                  <span className="text-foreground">
                    <Logo />
                  </span>
                </SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col px-3 py-4">
                {items.map((item) => (
                  <Link
                    key={item.href}
                    href={lp(lang, item.href)}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "rounded-lg px-3 py-3 text-base font-medium transition-colors",
                      isActive(item.href)
                        ? "bg-muted text-gold"
                        : "text-foreground/80 hover:bg-muted",
                    )}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
              <div className="mt-auto flex flex-col gap-4 border-t border-border px-6 py-5">
                <div className="flex items-center justify-between">
                  <LanguageSwitcher current={lang} className="text-foreground" />
                  <ThemeToggle />
                </div>
                <Button
                  asChild
                  className="w-full rounded-full bg-gold font-semibold text-navy-deep hover:bg-gold-light"
                >
                  <Link href={lp(lang, "/export")} onClick={() => setOpen(false)}>
                    {nav.cta}
                  </Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
