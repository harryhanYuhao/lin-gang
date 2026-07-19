import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, ArrowRight, Package } from "lucide-react";
import { Container } from "@/components/Container";
import { ProductCard } from "@/components/ProductCard";
import { CTASection } from "@/components/CTASection";
import { products } from "@/content/site";

type Params = { params: { slug: string } };

// Pre-render one static page per product for the static export.
export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const product = products.find((p) => p.slug === params.slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.description,
    alternates: { canonical: `/products/${product.slug}/` },
    openGraph: {
      title: `${product.name} · Lingang Packaging`,
      description: product.description,
      images: [{ url: product.image, alt: product.name }],
    },
  };
}

export default function ProductDetailPage({ params }: Params) {
  const product = products.find((p) => p.slug === params.slug);
  if (!product) notFound();

  const related = products.filter((p) => p.slug !== product.slug).slice(0, 3);

  return (
    <>
      {/* Header */}
      <section className="border-b border-slate-200 bg-gradient-to-b from-brand-50/70 to-white">
        <Container className="py-10 lg:py-14">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
              <li><Link href="/" className="hover:text-brand-700">Home</Link></li>
              <li><span>/</span></li>
              <li><Link href="/products/" className="hover:text-brand-700">Products</Link></li>
              <li><span>/</span></li>
              <li className="text-slate-700">{product.name}</li>
            </ol>
          </nav>

          <div className="grid gap-10 lg:grid-cols-2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 shadow-card">
              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="eyebrow">
                <span className="h-px w-6 bg-brand-500" aria-hidden />
                {product.category}
              </span>
              <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl text-balance">
                {product.name}
              </h1>
              <p className="mt-3 text-lg text-slate-600">{product.summary}</p>
              <p className="mt-5 text-base leading-relaxed text-slate-600">{product.description}</p>

              <div className="mt-6">
                <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-900">
                  Key features
                </h2>
                <ul className="mt-3 space-y-2">
                  {product.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-slate-700">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/contact/" className="btn-primary">
                  Request a Quote
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/products/" className="btn-secondary">
                  <ArrowLeft className="h-4 w-4" />
                  All products
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Applications */}
      <section className="section">
        <Container>
          <div className="grid gap-12 lg:grid-cols-3">
            <div className="lg:col-span-1">
              <span className="eyebrow">
                <Package className="h-3.5 w-3.5" />
                Applications
              </span>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-900">
                Where {product.name.toLowerCase()} perform
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Typical use cases for this product family. Custom formats are available for
                applications not listed here.
              </p>
            </div>
            <div className="lg:col-span-2">
              <div className="grid gap-4 sm:grid-cols-2">
                {product.applications.map((app) => (
                  <div
                    key={app}
                    className="card flex items-center gap-3 p-5"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-700">
                      <Check className="h-5 w-5" />
                    </span>
                    <span className="text-sm font-medium text-slate-800">{app}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Related */}
      <section className="section bg-slate-50">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900">Related products</h2>
            <Link href="/products/" className="text-sm font-semibold text-brand-700 hover:underline">
              View all →
            </Link>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
