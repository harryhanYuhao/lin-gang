import type { Metadata } from "next";
import Image from "next/image";
import {
  Factory,
  Printer,
  Leaf,
  ShieldCheck,
  FlaskConical,
  Award,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { SectionHeading } from "@/components/SectionHeading";
import { CTASection } from "@/components/CTASection";
import { capabilities, certifications, type Capability } from "@/content/site";

export const metadata: Metadata = {
  title: "Capabilities",
  description:
    "Lingang Packaging's manufacturing capabilities: intelligent corrugated lines, automated pulp-molding, water-based printing, in-house testing, ISO 9001/14001 certification, and 30+ patents.",
  alternates: { canonical: "/capabilities/" },
};

const iconMap: Record<Capability["icon"], LucideIcon> = {
  factory: Factory,
  printing: Printer,
  leaf: Leaf,
  "shield-check": ShieldCheck,
  beaker: FlaskConical,
  award: Award,
};

export default function CapabilitiesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Capabilities"
        title="Manufacturing depth you can scale with"
        description="From intelligent corrugated lines to automated pulp-molding, every stage of our production is engineered for consistency, sustainability, and the volumes global brands demand."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Capabilities" }]}
      />

      {/* Capability grid */}
      <section className="section">
        <Container>
          <SectionHeading
            eyebrow="Equipment & systems"
            title="Production lines built for quality at scale"
            className="mb-12"
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((cap) => {
              const Icon = iconMap[cap.icon];
              return (
                <article key={cap.title} className="card card-hover p-7">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold text-slate-900">{cap.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{cap.description}</p>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Process spotlight */}
      <section className="section bg-slate-50">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="relative">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-slate-200 shadow-card">
                <Image
                  src="/images/banner/banner-2.jpg"
                  alt="Lingang Packaging production line"
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div>
              <SectionHeading
                eyebrow="How we work"
                title="A workflow built around your timeline"
              />
              <ol className="mt-6 space-y-6">
                {processSteps.map((step, i) => (
                  <li key={step.title} className="relative flex gap-4">
                    <div className="flex flex-col items-center">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-700 text-sm font-bold text-white">
                        {i + 1}
                      </span>
                      {i < processSteps.length - 1 ? (
                        <span aria-hidden className="mt-1 h-full w-px flex-1 bg-slate-200" />
                      ) : null}
                    </div>
                    <div className="pb-2">
                      <h3 className="text-base font-semibold text-slate-900">{step.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">{step.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Container>
      </section>

      {/* Certifications */}
      <section className="section">
        <Container>
          <SectionHeading
            align="center"
            eyebrow="Compliance"
            title="Independently certified, audit-ready"
            description="Our quality and environmental management systems are certified to international standards — ready for your supplier qualification process."
            className="mb-12"
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {certifications.map((c) => (
              <figure key={c.name} className="card card-hover group overflow-hidden">
                <div className="relative aspect-[3/4] overflow-hidden bg-slate-100">
                  <Image
                    src={c.image}
                    alt={c.name}
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <figcaption className="px-4 py-3 text-center text-xs font-medium text-slate-700">
                  {c.name}
                </figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </section>

      <CTASection
        title="Ready to qualify a new supplier?"
        description="Share your packaging specs and qualification checklist — we'll provide documentation, samples, and a production plan to fit your audit calendar."
        primaryLabel="Start the Conversation"
      />
    </>
  );
}

const processSteps = [
  {
    title: "Share your requirements",
    body: "Send product dimensions, target volume, materials, and timeline. The more detail, the faster and more accurate our quote.",
  },
  {
    title: "Engineering & sampling",
    body: "Our in-house prototyping center designs the tooling and produces physical samples for your validation — typically within days.",
  },
  {
    title: "Production & quality control",
    body: "We run your order on our intelligent lines under ISO 9001 controls, with in-line testing and a final QC pass before packing.",
  },
  {
    title: "Export & delivery",
    body: "Cartons are export-packed and shipped per your Incoterms, with documentation support for smooth customs clearance.",
  },
];
