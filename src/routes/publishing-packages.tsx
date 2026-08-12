import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, X } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Section } from "@/components/site/Section";
import { PackageCards } from "@/components/site/PackageCards";
import { FAQS, PACKAGE_CATEGORIES, type PkgCategory } from "@/lib/site-data";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export const Route = createFileRoute("/publishing-packages")({
  head: () => ({
    meta: [
      { title: "Publishing Packages | Self Publication Agency" },
      { name: "description", content: "Starter, Professional and Bestseller publishing packages. Editing, cover design, formatting, global distribution and marketing — pick your path." },
      { property: "og:title", content: "Publishing Packages For Every Author Journey" },
      { property: "og:url", content: "/publishing-packages" },
    ],
    links: [{ rel: "canonical", href: "/publishing-packages" }],
  }),
  component: PackagesPage,
});

const compare = [
  { feature: "Copy editing & proofreading", s: "Proof only", p: "Copy + proof", b: "Dev + copy + proof" },
  { feature: "Custom cover design", s: "2 concepts", p: "4 concepts", b: "Signature + interior" },
  { feature: "Print + eBook formatting", s: true, p: true, b: true },
  { feature: "Audiobook production", s: false, p: false, b: true },
  { feature: "ISBN + copyright", s: "ISBN", p: "ISBN + LCCN", b: "Full IP filing" },
  { feature: "Amazon KDP publishing", s: true, p: true, b: true },
  { feature: "Global distribution (40k+)", s: false, p: true, b: true },
  { feature: "Amazon Ads management", s: false, p: "30 days", b: "90 days" },
  { feature: "Press releases", s: false, p: "1", b: "5" },
  { feature: "Author website", s: false, p: "5 pages", b: "Full brand kit" },
  { feature: "Post-launch support", s: "30 days", p: "90 days", b: "12 months" },
];

function Cell({ v }: { v: boolean | string }) {
  if (v === true) return <Check className="h-5 w-5 text-teal mx-auto" />;
  if (v === false) return <X className="h-5 w-5 text-muted-foreground/40 mx-auto" />;
  return <span className="text-sm text-ink-soft">{v}</span>;
}

function PackagesPage() {
  const [tab, setTab] = useState<PkgCategory>("publishing");
  const active = PACKAGE_CATEGORIES.find((c) => c.key === tab)!;
  return (
    <SiteLayout>
      <section className="bg-ink text-white pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-30" style={{ background: "radial-gradient(circle at 80% 20%, color-mix(in oklab, var(--brand-teal) 60%, transparent), transparent 55%)" }} />
        <div className="container-editorial relative text-center max-w-3xl mx-auto">
          <div className="eyebrow text-teal-soft justify-center"><span className="h-px w-6 bg-current inline-block" /> Publishing Packages</div>
          <h1 className="mt-5 font-serif text-5xl md:text-6xl leading-tight">Publishing packages designed for every author journey</h1>
          <p className="mt-5 text-lg text-white/75">Transparent pricing. Senior specialists. 100% royalties and rights retained.</p>
        </div>
      </section>

      <Section>
        <div className="mb-10 flex flex-col items-center">
          <div className="inline-flex flex-wrap justify-center gap-1 rounded-full border border-border bg-muted p-1">
            {PACKAGE_CATEGORIES.map((c) => (
              <button
                key={c.key}
                type="button"
                onClick={() => setTab(c.key)}
                aria-pressed={tab === c.key}
                className={`rounded-full px-6 py-2.5 text-sm font-semibold transition-colors ${
                  tab === c.key ? "bg-ink text-white" : "text-ink-soft hover:text-ink"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
          <p className="mt-5 max-w-2xl text-center text-muted-foreground">{active.blurb}</p>
        </div>
        <PackageCards category={tab} />
      </Section>


      <Section variant="cream" eyebrow="Side by side" title="Compare every package">
        <div className="overflow-x-auto rounded-2xl border border-border bg-white">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted">
                <th className="text-left font-serif text-base p-5 w-1/3">Feature</th>
                <th className="p-5 font-serif text-base">Starter Author</th>
                <th className="p-5 font-serif text-base bg-teal text-white">Professional</th>
                <th className="p-5 font-serif text-base">Best Seller Suite</th>
              </tr>
            </thead>
            <tbody>
              {compare.map((r, i) => (
                <tr key={r.feature} className={i % 2 ? "bg-muted/40" : ""}>
                  <td className="p-4 font-medium text-ink">{r.feature}</td>
                  <td className="p-4 text-center"><Cell v={r.s} /></td>
                  <td className="p-4 text-center bg-teal-soft/40"><Cell v={r.p} /></td>
                  <td className="p-4 text-center"><Cell v={r.b} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section title="Package FAQs" eyebrow="Common Questions">
        <div className="max-w-3xl">
          <Accordion type="single" collapsible>
            {FAQS.map((f, i) => (
              <AccordionItem key={i} value={`f-${i}`} className="border-b border-border">
                <AccordionTrigger className="font-serif text-lg text-left hover:text-teal hover:no-underline">{f.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </Section>

      <section className="bg-ink text-white py-24">
        <div className="container-editorial text-center max-w-2xl mx-auto">
          <h2 className="font-serif text-4xl">Not sure which package fits?</h2>
          <p className="mt-4 text-white/70">Book a free 30-minute call with a senior publishing consultant.</p>
          <Link to="/consultation" className="mt-8 inline-flex rounded-full bg-teal px-8 py-4 text-sm font-semibold hover:bg-teal-deep">
            Book Free Consultation
          </Link>
        </div>
      </section>
    </SiteLayout>
  );
}
