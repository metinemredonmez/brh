import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Globe2, Factory, Layers, Boxes, BadgeCheck } from "lucide-react";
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
  return { title: dict.nav.export, description: dict.exportB2b.subtitle };
}

const SERVICE_ICONS = [Factory, Layers, Boxes, BadgeCheck];

export default async function ExportPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const locale = lang as Locale;
  const dict = await getDictionary(locale);
  const e = dict.exportB2b;
  const f = e.fields;

  const formFields: Field[] = [
    { name: "company", label: f.company, required: true, half: true },
    { name: "name", label: f.name, required: true, half: true },
    { name: "email", label: f.email, type: "email", required: true, half: true },
    { name: "phone", label: f.phone, type: "tel", half: true },
    { name: "country", label: f.country, half: true },
    {
      name: "type",
      label: f.type,
      type: "select",
      half: true,
      options: [
        { value: "oem", label: f.typeOem },
        { value: "wholesale", label: f.typeWholesale },
        { value: "export", label: f.typeExport },
        { value: "other", label: f.typeOther },
      ],
    },
    { name: "quantity", label: f.quantity, half: true },
    { name: "message", label: f.message, type: "textarea" },
  ];

  return (
    <>
      <PageHeader badge={e.badge} title={e.title} subtitle={e.subtitle} />

      {/* Pazarlar */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionLabel>{e.marketsTitle}</SectionLabel>
          </Reveal>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {e.markets.map((m, i) => (
              <Reveal key={m.region} delay={i * 0.07}>
                <div className="group glass h-full p-7 transition-all hover:border-gold/40 hover:bg-secondary">
                  <span className="grid size-12 place-items-center rounded-xl bg-gold/15 text-gold">
                    <Globe2 className="size-6" />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-semibold text-foreground">
                    {m.region}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{m.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Hizmetler */}
      <section className="border-y border-border bg-muted py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionLabel>{e.servicesTitle}</SectionLabel>
          </Reveal>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {e.services.map((s, i) => {
              const Icon = SERVICE_ICONS[i % SERVICE_ICONS.length];
              return (
                <Reveal key={s.title} delay={i * 0.06}>
                  <div className="glass h-full p-6">
                    <span className="grid size-11 place-items-center rounded-xl bg-muted text-gold">
                      <Icon className="size-5" />
                    </span>
                    <h3 className="mt-4 font-display text-lg font-semibold text-foreground">
                      {s.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* B2B Form */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="glass-strong p-7 sm:p-10">
              <SectionLabel>{e.formTitle}</SectionLabel>
              <p className="mb-7 mt-3 text-muted-foreground">{e.formDesc}</p>
              <LeadForm
                fields={formFields}
                submit={e.submit}
                sendingLabel={dict.common.sending}
                success={e.success}
                error={e.error}
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
