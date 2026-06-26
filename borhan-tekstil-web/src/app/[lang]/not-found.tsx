import Link from "next/link";

export default function NotFound() {
  return (
    <section className="grid min-h-[72vh] place-items-center px-4 pt-24 text-center">
      <div>
        <p className="font-display text-8xl font-semibold text-gradient-gold">404</p>
        <h1 className="mt-4 font-display text-2xl font-semibold text-foreground">
          Sayfa bulunamadı · Page not found
        </h1>
        <p className="mt-2 text-muted-foreground">
          Aradığınız sayfa taşınmış olabilir. · The page may have moved.
        </p>
        <Link
          href="/"
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-navy-deep transition-colors hover:bg-gold-light glow-gold"
        >
          Ana Sayfa · Home
        </Link>
      </div>
    </section>
  );
}
