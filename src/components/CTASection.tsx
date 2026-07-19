import Link from "next/link";
import { ArrowRight } from "lucide-react";

type CTASectionProps = {
  title?: string;
  description?: string;
  primaryHref?: string;
  primaryLabel?: string;
};

/** Full-width call-to-action band used near the bottom of pages. */
export function CTASection({
  title = "Have a packaging project in mind?",
  description = "Tell us about your product, volume, and timeline. Our team will respond with a tailored quote and a production plan within one business day.",
  primaryHref = "/contact/",
  primaryLabel = "Request a Quote",
}: CTASectionProps) {
  return (
    <section className="section">
      <div className="container-tight">
        <div className="relative overflow-hidden rounded-3xl bg-brand-800 px-6 py-14 shadow-lift sm:px-12 lg:px-16">
          <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10" />
          <div aria-hidden className="pointer-events-none absolute -bottom-20 -left-10 h-72 w-72 rounded-full bg-brand-600/40 blur-2xl" />
          <div className="relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
                {title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-brand-50/90">{description}</p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <Link
                href={primaryHref}
                className="btn bg-white text-brand-800 hover:bg-brand-50 hover:shadow-lg active:scale-[0.98]"
              >
                {primaryLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/products/"
                className="btn border border-white/30 bg-transparent text-white hover:bg-white/10"
              >
                View Products
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
