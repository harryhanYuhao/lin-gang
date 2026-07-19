import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { ProductGrid } from "@/components/ProductGrid";
import { CTASection } from "@/components/CTASection";
import { products } from "@/content/site";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Explore Lingang Packaging's molded-pulp trays (electronic, industrial, bottle, daily-use, gift, beverage, footwear) and corrugated cartons — all customizable for your products.",
  alternates: { canonical: "/products/" },
};

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Products"
        title="Packaging solutions for every product category"
        description="Browse our molded-pulp and corrugated-carton range. Every product can be custom-molded to your geometry, printed with your brand, and produced at the scale you need."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Products" }]}
      />

      <section className="section">
        <Container>
          <ProductGrid products={products} />
        </Container>
      </section>

      <CTASection
        title="Don't see your exact format?"
        description="Most of our work is custom. Send us your product specs, drawings, or a reference sample — we'll engineer a packaging solution around it."
        primaryLabel="Start a Custom Project"
      />
    </>
  );
}
