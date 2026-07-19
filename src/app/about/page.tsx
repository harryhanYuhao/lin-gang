import type { Metadata } from "next";
import Image from "next/image";
import { Target, Eye, Heart, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { SectionHeading } from "@/components/SectionHeading";
import { StatCard } from "@/components/StatCard";
import { CTASection } from "@/components/CTASection";
import { company, milestones, stats, coreValueDetails } from "@/content/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Founded in 2008 in Yueqing, Zhejiang, Lingang Packaging is a national high-tech manufacturer of molded-pulp packaging, corrugated cartons, and color boxes.",
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Us"
        title="Green-tech packaging, manufactured in Zhejiang since 2008."
        description={company.longDescription}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
      />

      {/* Story + image */}
      <section className="section">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="relative order-2 lg:order-1">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-slate-200 shadow-card">
                <Image
                  src="/images/factory/about-main.jpg"
                  alt="Lingang Packaging facility"
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <SectionHeading eyebrow="Our story" title="From a regional workshop to a high-tech manufacturer." />
              <div className="mt-5 space-y-4 text-base leading-relaxed text-slate-600">
                <p>
                  Wenzhou Lingang Packaging Co., Ltd. was founded in 2008 in the Yueqing Bay Port
                  Area of Zhejiang Province. What began as a regional packaging supplier has grown
                  into a comprehensive enterprise spanning design, manufacturing, and service across
                  molded-pulp products, corrugated cartons, and color boxes.
                </p>
                <p>
                  We are recognized as a National High-Tech Enterprise with more than 30 national
                  patents, certified to both ISO 9001 and ISO 14001. Our facility pairs an
                  intelligent corrugated-board production line with automated pulp-molding lines and
                  a complete in-house testing and sampling center.
                </p>
                <p>
                  Today we serve strategic clients including CHINT, Delixi, Supor, and Uni-President
                  — and we are now extending our sustainable packaging solutions to overseas B2B
                  customers worldwide.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Stats band */}
      <section className="border-y border-slate-200 bg-slate-50 py-14">
        <Container>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <StatCard value={s.value} label={s.label} />
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Vision / Mission / Values */}
      <section className="section">
        <Container>
          <SectionHeading
            align="center"
            eyebrow="What drives us"
            title="Vision, mission, and the values behind every order"
            className="mb-12"
          />
          <div className="grid gap-6 md:grid-cols-3">
            <ValueCard
              icon={Eye}
              title="Vision"
              body={company.vision}
            />
            <ValueCard
              icon={Target}
              title="Mission"
              body={company.mission}
            />
            <ValueCard
              icon={Heart}
              title="Operating Philosophy"
              body={company.operatingPhilosophy}
            />
          </div>

          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {coreValueDetails.map((v) => (
              <div
                key={v}
                className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                <span className="text-sm text-slate-700">{v}</span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Milestones */}
      <section className="section bg-slate-50">
        <Container>
          <SectionHeading
            eyebrow="Milestones"
            title="Two decades of growth — and going global"
            className="mb-12"
          />
          <ol className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {milestones.map((m, i) => (
              <li key={m.year} className="relative">
                <div className="card h-full p-6">
                  <span className="text-xs font-semibold uppercase tracking-wide text-brand-700">
                    {m.year}
                  </span>
                  <h3 className="mt-2 text-base font-semibold text-slate-900">{m.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{m.description}</p>
                </div>
                {i < milestones.length - 1 ? (
                  <div
                    aria-hidden
                    className="absolute right-0 top-1/2 hidden h-px w-8 -translate-y-1/2 translate-x-full bg-slate-300 lg:block"
                  />
                ) : null}
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <CTASection />
    </>
  );
}

function ValueCard({
  icon: Icon,
  title,
  body,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  body: string;
}) {
  return (
    <div className="card card-hover p-7 text-center">
      <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
        <Icon className="h-6 w-6" />
      </span>
      <h3 className="mt-4 text-lg font-semibold text-slate-900">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">{body}</p>
    </div>
  );
}
