import Image from "next/image";
import Link from "next/link";
import {
  Leaf,
  Factory,
  Globe2,
  Clock,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { Hero } from "@/components/Hero";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { BusinessLineCard } from "@/components/BusinessLineCard";
import { ProductCard } from "@/components/ProductCard";
import { ClientMarquee } from "@/components/ClientMarquee";
import { CTASection } from "@/components/CTASection";
import { businessLines, products, certifications, clients } from "@/content/site";

export default function Home() {
  const featured = products.filter((p) => p.featured).slice(0, 6);

  return (
    <>
      <Hero />

      {/* Client trust strip */}
      <section className="border-b border-slate-200 bg-white py-10">
        <Container>
          <p className="text-center text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
            Trusted by leading brands
          </p>
          <div className="mt-6">
            <ClientMarquee />
          </div>
        </Container>
      </section>

      {/* About teaser */}
      <section className="section">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="relative">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-slate-200 shadow-card">
                <Image
                  src="/images/factory/about-main.jpg"
                  alt="Lingang Packaging manufacturing facility in Yueqing, Zhejiang"
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-4 hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-lift sm:block">
                <p className="text-3xl font-bold text-brand-700">16+</p>
                <p className="text-xs text-slate-600">years of manufacturing</p>
              </div>
            </div>
            <div>
              <SectionHeading
                eyebrow="About Lingang"
                title={<>A national high-tech packaging partner, built on green technology.</>}
                description="Founded in 2008 in Yueqing, Zhejiang, Lingang Packaging integrates design, manufacturing, and service across molded-pulp products, corrugated cartons, and color boxes — equipped with intelligent production lines and backed by an in-house testing center."
              />
              <ul className="mt-6 space-y-3">
                {[
                  "ISO 9001 / ISO 14001 certified quality & environmental systems",
                  "30+ national patents and National High-Tech Enterprise status",
                  "Intelligent corrugated + automated pulp-molding production lines",
                  "Trusted by CHINT, Delixi, Supor, and Uni-President",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/about/" className="btn-primary">
                  Learn about us
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/capabilities/" className="btn-secondary">
                  Our capabilities
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Business lines */}
      <section className="section bg-slate-50">
        <Container>
          <SectionHeading
            align="center"
            eyebrow="What we make"
            title="Two core business lines, one reliable partner"
            description="From sustainable molded-pulp trays to industrial-scale corrugated cartons — we cover the full spectrum of protective and retail packaging."
            className="mb-12"
          />
          <div className="grid gap-6 md:grid-cols-2">
            {businessLines.map((line) => (
              <BusinessLineCard key={line.slug} line={line} />
            ))}
          </div>
        </Container>
      </section>

      {/* Featured products */}
      <section className="section">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              eyebrow="Featured products"
              title="Packaging engineered for your products"
              description="A selection of our molded-pulp and carton solutions. Every item can be custom-molded, printed, and tooled to your specifications."
            />
            <Link href="/products/" className="btn-secondary shrink-0">
              View all products
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((p, i) => (
              <ProductCard key={p.slug} product={p} priority={i < 3} />
            ))}
          </div>
        </Container>
      </section>

      {/* Why choose us */}
      <section className="section bg-slate-950 text-white">
        <Container>
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-brand-400">
              <span className="h-px w-6 bg-brand-400" aria-hidden />
              Why Lingang
            </span>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl text-balance">
              Built for global B2B buyers who can&apos;t afford packaging failures.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              We combine manufacturing depth with export-ready service — consistent quality,
              documented compliance, and responsive communication across time zones.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {whyChoose.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/10 bg-white/5 p-6 transition-colors hover:border-brand-400/40 hover:bg-white/[0.07]"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-500/20 text-brand-300">
                  <item.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-base font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Certifications */}
      <section className="section">
        <Container>
          <SectionHeading
            align="center"
            eyebrow="Certifications"
            title="Quality and compliance, documented"
            description="Our management systems and products are independently certified — so you can onboard us with confidence."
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

      {/* Clients */}
      <section className="border-y border-slate-200 bg-slate-50 py-16">
        <Container>
          <SectionHeading
            align="center"
            eyebrow="Strategic clients"
            title="Packaging partner to category leaders"
            description="Our products protect and present goods for some of China's most recognized brands — and we're ready to do the same for yours."
            className="mb-10"
          />
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {clients.map((name) => (
              <div
                key={name}
                className="flex items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-8 text-center shadow-sm"
              >
                <span className="text-lg font-bold tracking-tight text-slate-700">{name}</span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}

const whyChoose = [
  {
    icon: Leaf,
    title: "Sustainable by design",
    description: "Biodegradable, recyclable fiber packaging that helps you meet ESG and plastic-reduction targets.",
  },
  {
    icon: Factory,
    title: "Industrial-scale capacity",
    description: "Intelligent corrugated and automated pulp-molding lines deliver consistent quality at volume.",
  },
  {
    icon: Globe2,
    title: "Export-ready service",
    description: "Documentation, compliance, and English-language support built for cross-border B2B trade.",
  },
  {
    icon: Clock,
    title: "Fast sampling",
    description: "In-house tooling and prototyping center turns samples around quickly so you can validate faster.",
  },
];
