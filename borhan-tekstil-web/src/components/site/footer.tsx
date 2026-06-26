import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { lp } from "@/lib/i18n-path";
import { Logo } from "./logo";
import { NewsletterForm } from "./newsletter-form";

export function Footer({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const f = dict.footer;
  const nav = dict.nav;
  const year = new Date().getFullYear();

  const explore = [
    { href: "/collections", label: nav.collections },
    { href: "/try-on", label: nav.tryOn },
    { href: "/export", label: nav.export },
  ];
  const company = [
    { href: "/about", label: nav.about },
    { href: "/contact", label: nav.contact },
  ];
  const group = [
    { href: "https://www.borhanholding.com", label: f.holding },
    { href: "https://www.borhaninsat.com", label: f.construction },
    { href: "https://www.borhanmermer.com", label: f.marble },
  ];

  return (
    <footer className="relative overflow-hidden bg-navy-dark text-cream/80">
      <div className="pointer-events-none absolute inset-0 bg-grid-light opacity-40" />
      <div className="pointer-events-none absolute -left-32 top-0 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 py-16 lg:grid-cols-12">
          {/* Marka + bülten */}
          <div className="lg:col-span-5">
            <Link href={lp(lang, "/")} className="text-cream">
              <Logo />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream/60">{f.tagline}</p>

            <div className="mt-7">
              <p className="font-display text-base font-medium text-cream">{f.newsletterTitle}</p>
              <p className="mb-3 mt-1 text-sm text-cream/55">{f.newsletterDesc}</p>
              <NewsletterForm placeholder={f.newsletterPlaceholder} success={f.newsletterSuccess} />
            </div>
          </div>

          {/* Linkler */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <FooterCol title={f.explore} items={explore} lang={lang} />
            <FooterCol title={f.company} items={company} lang={lang} />
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                {f.group}
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                {group.map((g) => (
                  <li key={g.href}>
                    <a
                      href={g.href}
                      target="_blank"
                      rel="noreferrer"
                      className="text-cream/65 transition-colors hover:text-gold-light"
                    >
                      {g.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* İletişim şeridi */}
        <div className="grid gap-4 border-t border-cream/10 py-7 text-sm sm:grid-cols-3">
          <span className="inline-flex items-center gap-2.5 text-cream/65">
            <MapPin className="size-4 shrink-0 text-gold" /> {f.address}
          </span>
          <a
            href="mailto:info@borhantekstil.com"
            className="inline-flex items-center gap-2.5 text-cream/65 transition-colors hover:text-gold-light"
          >
            <Mail className="size-4 shrink-0 text-gold" /> info@borhantekstil.com
          </a>
          <a
            href="tel:+900000000000"
            className="inline-flex items-center gap-2.5 text-cream/65 transition-colors hover:text-gold-light"
          >
            <Phone className="size-4 shrink-0 text-gold" /> +90 (000) 000 00 00
          </a>
        </div>

        {/* Alt bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-cream/10 py-6 text-xs text-cream/45 sm:flex-row">
          <p>
            © {year} Borhan Tekstil A.Ş. — {f.rights}
          </p>
          <div className="flex items-center gap-5">
            <Link href={lp(lang, "/contact")} className="transition-colors hover:text-cream">
              {f.legalPrivacy}
            </Link>
            <Link href={lp(lang, "/contact")} className="transition-colors hover:text-cream">
              {f.legalTerms}
            </Link>
            <span className="h-3 w-px bg-cream/20" />
            <a
              href="https://instagram.com/borhantekstil"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="transition-colors hover:text-gold-light"
            >
              <InstagramIcon className="size-4" />
            </a>
            <a
              href="https://linkedin.com/company/borhan-holding"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="transition-colors hover:text-gold-light"
            >
              <LinkedinIcon className="size-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function FooterCol({
  title,
  items,
  lang,
}: {
  title: string;
  items: { href: string; label: string }[];
  lang: Locale;
}) {
  return (
    <div>
      <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">{title}</h3>
      <ul className="mt-4 space-y-3 text-sm">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={lp(lang, item.href)}
              className="text-cream/65 transition-colors hover:text-gold-light"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
