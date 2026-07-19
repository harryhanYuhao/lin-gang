import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import type { BusinessLine } from "@/content/site";

type BusinessLineCardProps = {
  line: BusinessLine;
};

/** Highlights one of the two core business lines (pulp vs cartons). */
export function BusinessLineCard({ line }: BusinessLineCardProps) {
  return (
    <article className="card card-hover group flex flex-col overflow-hidden">
      <div className="relative aspect-[16/9] overflow-hidden bg-gradient-to-br from-brand-700 to-brand-500 p-6">
        <div aria-hidden className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-white/10" />
        <div aria-hidden className="absolute -bottom-12 -left-8 h-32 w-32 rounded-full bg-white/10" />
        <div className="relative flex h-full flex-col justify-between">
          <span className="inline-flex w-fit items-center rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white backdrop-blur-sm">
            {line.tagline}
          </span>
          <h3 className="text-2xl font-bold text-white">{line.name}</h3>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-sm leading-relaxed text-slate-600">{line.description}</p>
        <ul className="mt-4 space-y-2">
          {line.highlights.map((h) => (
            <li key={h} className="flex items-start gap-2 text-sm text-slate-700">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
              <span>{h}</span>
            </li>
          ))}
        </ul>
        <Link
          href="/products/"
          className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700"
        >
          Explore products
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </article>
  );
}
