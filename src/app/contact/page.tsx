import type { Metadata } from "next";
import { Mail, Phone, Smartphone, MapPin, Clock, MessageCircle } from "lucide-react";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { SectionHeading } from "@/components/SectionHeading";
import { ContactForm } from "@/components/ContactForm";
import { contact, company } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Lingang Packaging for molded-pulp packaging, corrugated cartons, and color boxes. Request a quote or send us your product specs for a tailored proposal.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let's build your packaging together"
        description="Send us your requirements and our team will respond within one business day with a tailored quote and production plan."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <section className="section">
        <Container>
          <div className="grid gap-10 lg:grid-cols-5">
            {/* Contact info */}
            <div className="lg:col-span-2">
              <SectionHeading eyebrow="Reach us" title="Direct lines to our team" />
              <ul className="mt-6 space-y-4">
                <ContactRow
                  icon={Mail}
                  label="Email"
                  value={contact.email}
                  href={`mailto:${contact.email}`}
                  note="For quotes, specs, and documentation."
                />
                <ContactRow
                  icon={Phone}
                  label="Telephone"
                  value={contact.phone}
                  href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`}
                  note="Mon–Sat, 09:00–18:00 (GMT+8)."
                />
                <ContactRow
                  icon={Smartphone}
                  label="Mobile / WhatsApp"
                  value={contact.mobile}
                  href={`tel:${contact.mobile.replace(/[^+\d]/g, "")}`}
                  note={`Ask for ${contact.contactPerson}.`}
                />
                <ContactRow
                  icon={MapPin}
                  label="Address"
                  value={contact.addressFull}
                  note="Visits by appointment."
                />
              </ul>

              <div className="mt-8 rounded-2xl border border-brand-100 bg-brand-50/60 p-5">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-brand-700" />
                  <span className="text-sm font-semibold text-brand-900">Response time</span>
                </div>
                <p className="mt-1.5 text-sm text-slate-600">
                  We reply to RFQs within <span className="font-semibold text-slate-900">1 business day</span>.
                  For urgent export inquiries, WhatsApp is fastest.
                </p>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              <div className="mb-6 flex items-center gap-2">
                <MessageCircle className="h-5 w-5 text-brand-700" />
                <h2 className="text-xl font-semibold text-slate-900">Request a quote</h2>
              </div>
              <ContactForm />
            </div>
          </div>
        </Container>
      </section>

      {/* Map */}
      <section className="border-t border-slate-200 bg-slate-50">
        <Container className="py-12">
          <SectionHeading
            eyebrow="Find us"
            title={`${company.legalName}`}
            description="Hongnan Road, Yueqing Bay Port Area, Yueqing City, Zhejiang Province, China."
            className="mb-6"
          />
          <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-card">
            <iframe
              title="Lingang Packaging location — Yueqing Bay Port Area"
              src={contact.mapEmbedSrc}
              width="100%"
              height="420"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </Container>
      </section>
    </>
  );
}

function ContactRow({
  icon: Icon,
  label,
  value,
  href,
  note,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  href?: string;
  note?: string;
}) {
  const content = (
    <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-brand-200">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-700">
        <Icon className="h-5 w-5" />
      </span>
      <div className="min-w-0">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</p>
        <p className="mt-0.5 break-words text-sm font-medium text-slate-900">{value}</p>
        {note ? <p className="mt-0.5 text-xs text-slate-500">{note}</p> : null}
      </div>
    </div>
  );
  return href ? <a href={href} className="block">{content}</a> : content;
}
