"use client";

import { useMemo, useState } from "react";
import { ProductCard } from "./ProductCard";
import type { Product } from "@/content/site";

type ProductGridProps = {
  products: Product[];
};

const FILTERS = ["All", "Molded Pulp", "Cartons"] as const;
type Filter = (typeof FILTERS)[number];

/** Client-side category filter for the products grid. */
export function ProductGrid({ products }: ProductGridProps) {
  const [filter, setFilter] = useState<Filter>("All");

  const visible = useMemo(
    () => (filter === "All" ? products : products.filter((p) => p.category === filter)),
    [filter, products],
  );

  return (
    <div>
      <div className="mb-10 flex flex-wrap items-center justify-center gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${
              filter === f
                ? "bg-brand-700 text-white shadow-sm"
                : "border border-slate-200 bg-white text-slate-700 hover:border-brand-300 hover:text-brand-700"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="py-16 text-center text-slate-500">No products in this category yet.</p>
      ) : null}
    </div>
  );
}
