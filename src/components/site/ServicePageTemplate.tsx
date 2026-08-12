import { Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { SiteLayout } from "./SiteLayout";
import { Section } from "./Section";

export type ServiceContent = {
  eyebrow: string;
  h1: string;
  intro: string;
  bullets: string[];
  sections: { title: string; body: string; items?: string[] }[];
  faqs?: { q: string; a: string }[];
};

export function ServicePageTemplate({ content }: { content: ServiceContent }) {
  return (
    <SiteLayout>
      <section className="relative bg-ink text-white pt-32 pb-24 overflow-hidden">
        <div className="absolute inset-0 opacity-30" style={{ background: "radial-gradient(circle at 20% 30%, color-mix(in oklab, var(--brand-teal) 60%, transparent), transparent 55%)" }} />
        <div className="container-editorial relative">
          <div className="eyebrow text-teal-soft"><span className="h-px w-6 bg-current inline-block" /> {content.eyebrow}</div>
          <h1 className="mt-5 max-w-4xl font-serif text-5xl md:text-6xl leading-[1.05] font-medium">{content.h1}</h1>
          <p className="mt-6 max-w-2xl text-lg text-white/75 leading-relaxed">{content.intro}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link to="/consultation" className="inline-flex items-center gap-2 rounded-full bg-teal px-7 py-4 text-sm font-semibold text-white hover:bg-teal-deep transition-colors">
              Start Your Publishing Journey <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/publishing-packages" className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-4 text-sm font-semibold text-white hover:bg-white/10 transition-colors">
              View Publishing Packages
            </Link>
          </div>
        </div>
      </section>

      <Section variant="cream">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {content.bullets.map((b) => (
            <div key={b} className="rounded-xl border border-border bg-white p-5">
              <Check className="h-5 w-5 text-teal" />
              <div className="mt-3 text-sm font-medium text-ink">{b}</div>
            </div>
          ))}
        </div>
      </Section>

      {content.sections.map((s, i) => (
        <Section key={s.title} variant={i % 2 === 0 ? "light" : "cream"} eyebrow={`0${i + 1}`} title={s.title} intro={s.body}>
          {s.items && (
            <ul className="grid gap-4 md:grid-cols-2">
              {s.items.map((item) => (
                <li key={item} className="flex gap-3 rounded-xl border border-border bg-white p-5">
                  <Check className="h-5 w-5 text-teal mt-0.5 shrink-0" />
                  <span className="text-sm text-ink-soft">{item}</span>
                </li>
              ))}
            </ul>
          )}
        </Section>
      ))}

      <section className="bg-ink text-white py-24">
        <div className="container-editorial text-center max-w-3xl mx-auto">
          <h2 className="font-serif text-4xl md:text-5xl">Ready to publish professionally?</h2>
          <p className="mt-4 text-white/70">Speak with a senior publishing consultant. Free, no obligation.</p>
          <Link to="/consultation" className="mt-8 inline-flex items-center gap-2 rounded-full bg-teal px-8 py-4 text-sm font-semibold text-white hover:bg-teal-deep transition-colors">
            Book Your Free Consultation <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </SiteLayout>
  );
}
