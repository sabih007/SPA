import { createFileRoute, Link } from "@tanstack/react-router";
import { Mail, Phone, MessageCircle, MapPin } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Section } from "@/components/site/Section";
import { BRAND } from "@/lib/site-data";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact | Self Publication Agency" },
      { name: "description", content: "Talk to a senior publishing consultant. Email, phone or WhatsApp — or book a free 30-minute consultation." },
      { property: "og:title", content: "Contact Self Publication Agency" },
      { property: "og:description", content: "Talk to a senior publishing consultant — email, phone, WhatsApp or a free 30-minute call." },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <SiteLayout>
      <section className="bg-ink text-white pt-32 pb-20">
        <div className="container-editorial max-w-3xl">
          <div className="eyebrow text-teal-soft"><span className="h-px w-6 bg-current inline-block" /> Contact</div>
          <h1 className="mt-5 font-serif text-5xl md:text-6xl leading-tight">Talk to a senior publishing consultant.</h1>
          <p className="mt-6 text-lg text-white/75">We reply to every author within one business day.</p>
        </div>
      </section>

      <Section>
        <div className="grid md:grid-cols-3 gap-6">
          <a href={`mailto:${BRAND.email}`} className="rounded-2xl border border-border bg-white p-8 hover:border-teal transition-colors">
            <Mail className="h-6 w-6 text-teal" />
            <h3 className="mt-4 font-serif text-xl text-ink">Email</h3>
            <p className="mt-2 text-ink-soft break-all">{BRAND.email}</p>
          </a>
          <a href={`tel:${BRAND.phone.replace(/\s/g, "")}`} className="rounded-2xl border border-border bg-white p-8 hover:border-teal transition-colors">
            <Phone className="h-6 w-6 text-teal" />
            <h3 className="mt-4 font-serif text-xl text-ink">Phone</h3>
            <p className="mt-2 text-ink-soft">{BRAND.phone}</p>
          </a>
          <a href={`https://wa.me/${BRAND.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noreferrer" className="rounded-2xl border border-border bg-white p-8 hover:border-teal transition-colors">
            <MessageCircle className="h-6 w-6 text-teal" />
            <h3 className="mt-4 font-serif text-xl text-ink">WhatsApp</h3>
            <p className="mt-2 text-ink-soft">{BRAND.whatsapp}</p>
          </a>
        </div>
        <a
          href={`https://maps.google.com/?q=${encodeURIComponent(BRAND.address)}`}
          target="_blank"
          rel="noreferrer"
          className="mt-6 block rounded-2xl border border-border bg-white p-8 hover:border-teal transition-colors"
        >
          <MapPin className="h-6 w-6 text-teal" />
          <h3 className="mt-4 font-serif text-xl text-ink">Office</h3>
          <p className="mt-2 text-ink-soft">{BRAND.address}</p>
        </a>
      </Section>

      <section className="bg-ink text-white py-24">
        <div className="container-editorial text-center max-w-2xl mx-auto">
          <h2 className="font-serif text-4xl">Prefer a scheduled call?</h2>
          <p className="mt-4 text-white/70">Book a free 30-minute consultation with a senior publishing strategist.</p>
          <Link to="/consultation" className="mt-8 inline-flex rounded-full bg-teal px-8 py-4 text-sm font-semibold hover:bg-teal-deep">Book Free Consultation</Link>
        </div>
      </section>
    </SiteLayout>
  );
}
