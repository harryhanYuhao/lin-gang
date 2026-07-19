import Link from "next/link";
import { Mail, Phone, Smartphone, MapPin } from "lucide-react";
import { Logo } from "./Logo";
import { company, contact, nav, products, site } from "@/content/site";

/** Site footer — contact details, quick links, legal. */
export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="container-tight py-14">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand + contact */}
          <div className="lg:col-span-5">
            <Logo />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-600">
              {company.shortDescription}
            </p>
            <ul className="mt-6 space-y-2.5 text-sm">
              <li>
                <a href={`mailto:${contact.email}`} className="inline-flex items-center gap-2.5 text-slate-600 hover:text-brand-700">
                  <Mail className="h-4 w-4 text-brand-600" />
                  {contact.email}
                </a>
              </li>
              <li>
                <a href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`} className="inline-flex items-center gap-2.5 text-slate-600 hover:text-brand-700">
                  <Phone className="h-4 w-4 text-brand-600" />
                  {contact.phone}
                </a>
              </li>
              <li>
                <a href={`tel:${contact.mobile.replace(/[^+\d]/g, "")}`} className="inline-flex items-center gap-2.5 text-slate-600 hover:text-brand-700">
                  <Smartphone className="h-4 w-4 text-brand-600" />
                  {contact.mobile}
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-slate-600">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                <span>{contact.addressFull}</span>
              </li>
            </ul>
          </div>

          {/* Sitemap */}
          <div className="lg:col-span-3 lg:col-start-7">
            <h3 className="text-sm font-semibold text-slate-900">Company</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-slate-600 hover:text-brand-700 link-underline">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-slate-900">Products</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {products.slice(0, 6).map((p) => (
                <li key={p.slug}>
                  <Link href={`/products/${p.slug}/`} className="text-slate-600 hover:text-brand-700 link-underline">
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {company.legalName}. All rights reserved.
          </p>
          <p>
            {company.legalNameZh} · {site.title.split("|")[1]?.trim()}
          </p>
        </div>
      </div>
    </footer>
  );
}
