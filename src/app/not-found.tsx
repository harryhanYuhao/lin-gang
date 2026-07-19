import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";
import { Container } from "@/components/Container";

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <span className="text-7xl font-bold text-brand-700">404</span>
      <h1 className="mt-4 text-2xl font-semibold text-slate-900">Page not found</h1>
      <p className="mt-2 max-w-md text-sm text-slate-600">
        The page you&apos;re looking for doesn&apos;t exist or may have moved. Let&apos;s get you back on track.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn-primary">
          <Home className="h-4 w-4" />
          Back home
        </Link>
        <Link href="/products/" className="btn-secondary">
          <ArrowLeft className="h-4 w-4" />
          Browse products
        </Link>
      </div>
    </Container>
  );
}
