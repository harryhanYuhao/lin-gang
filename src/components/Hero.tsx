import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Leaf, ShieldCheck } from "lucide-react";
import { company, stats } from "@/content/site";
import { StatCard } from "./StatCard";

/** Homepage hero — value proposition, CTAs, trust stats, product imagery. */
export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-brand-50/60 via-white to-white">
      {/* Decorative blobs */}
      <div aria-hidden className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-brand-100/50 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-brand-50 blur-3xl" />

      <div className="container-tight relative grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
        {/* Copy */}
        <div className="max-w-xl animate-fade-up">
          <span className="eyebrow">
            <Leaf className="h-3.5 w-3.5" />
            Eco-Friendly Packaging Manufacturer · Since 2008
          </span>
          <h1 className="mt-4 text-4xl font-bold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl text-balance">
            Sustainable packaging that ships your brand{" "}
            <span className="text-brand-700">worldwide</span>.
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-slate-600">
            {company.shortDescription}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/contact/" className="btn-primary">
              Request a Quote
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/products/" className="btn-secondary">
              Browse Products
            </Link>
          </div>

          {/* Trust badges */}
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-600">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-brand-600" />
              ISO 9001 / 14001 Certified
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Leaf className="h-4 w-4 text-brand-600" />
              100% Recyclable Fiber
            </span>
          </div>

          {/* Stats */}
          <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-slate-200 pt-6 sm:grid-cols-4">
            {stats.map((s) => (
              <StatCard key={s.label} value={s.value} label={s.label} />
            ))}
          </dl>
        </div>

        {/* Imagery */}
        <div className="relative animate-fade-up [animation-delay:120ms]">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-slate-200 shadow-lift sm:aspect-[5/4] lg:aspect-[4/5]">
            <Image
              src="/images/products/daily-use-pulp-trays.jpeg"
              alt="Molded-pulp packaging trays manufactured by Lingang Packaging"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/30 to-transparent" />
          </div>
          {/* Floating product card */}
          <div className="absolute -bottom-5 -left-3 hidden w-56 rotate-[-2deg] rounded-2xl border border-slate-200 bg-white p-4 shadow-card sm:block">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-700 text-white">
                <Leaf className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-semibold text-slate-900">Biodegradable</p>
                <p className="text-[11px] text-slate-500">Plastic-free fiber</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
