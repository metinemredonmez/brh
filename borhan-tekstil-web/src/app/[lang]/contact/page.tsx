import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MapPin, Mail, Phone, Globe } from "lucide-react";
import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { Reveal } from "@/components/fx/reveal";
import { SectionLabel } from "@/components/site/section-label";
import { PageHeader } from "@/components/site/page-header";
import { LeadForm, type Field } from "@/components/site/lead-form";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return { title: dict.nav.contact, description: dict.contact.subtitle };
}

export default async function ContactPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const locale = lang as Locale;
  const dict = await getDictionary(locale);
  const c = dict.contact;

  const formFields: Field[] = [
    { name: "name", label: c.fields.name, required: true, half: true },
    { name: "email", label: c.fields.email, type: "email", required: true, half: true },
    { name: "subject", label: c.fields.subject, required: true },
    { name: "message", label: c.fields.message, type: "textarea", required: true },
  ];

  const info = [
    { icon: MapPin, label: c.address, value: c.addressValue, href: undefined },
    { icon: Mail, label: c.email, value: "info@borhantekstil.com", href: "mailto:info@borhantekstil.com" },
    { icon: Phone, label: c.phone, value: "+90 (000) 000 00 00", href: "tel:+900000000000" },
    { icon: Globe, label: c.web, value: "borhantekstil.com", href: "https://www.borhantekstil.com" },
  ];

  return (
    <>
      <PageHeader badge={c.badge} title={c.title} subtitle={c.subtitle} />

      <section className="py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-5 lg:px-8">
          {/* Bilgiler */}
          <div className="lg:col-span-2">
            <Reveal>
              <SectionLabel>{c.infoTitle}</SectionLabel>
            </Reveal>
            <div className="mt-6 space-y-4">
              {info.map((item, i) => (
                <Reveal key={item.label} delay={i * 0.06}>
                  <div className="glass flex items-start gap-4 p-5">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gold/15 text-gold">
                      <item.icon className="size-5" />
                    </span>
                    <div className="min-w-0">
                      <div className="font-mono text-xs uppercase tracking-wide text-muted-foreground">
                        {item.label}
                      </div>
                      {item.href ? (
                        <a
                          href={item.href}
                          target={item.href.startsWith("http") ? "_blank" : undefined}
                          rel="noreferrer"
                          className="break-words font-medium text-foreground transition-colors hover:text-gold"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <div className="font-medium text-foreground">{item.value}</div>
                      )}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.3}>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <span className="text-sm text-muted-foreground">{c.social}:</span>
                <a
                  href="https://instagram.com/borhantekstil"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-border bg-muted px-3.5 py-1.5 text-sm font-medium text-foreground transition-colors hover:bg-gold hover:text-navy-deep"
                >
                  Instagram
                </a>
                <a
                  href="https://linkedin.com/company/borhan-holding"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-border bg-muted px-3.5 py-1.5 text-sm font-medium text-foreground transition-colors hover:bg-gold hover:text-navy-deep"
                >
                  LinkedIn
                </a>
              </div>
            </Reveal>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <Reveal delay={0.1}>
              <div className="glass-strong p-7 sm:p-9">
                <SectionLabel>{c.formTitle}</SectionLabel>
                <div className="mt-6">
                  <LeadForm
                    fields={formFields}
                    submit={c.submit}
                    sendingLabel={dict.common.sending}
                    success={c.success}
                    error={c.error}
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
