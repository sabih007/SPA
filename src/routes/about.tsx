import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Section } from "@/components/site/Section";
import { STATS, BRAND } from "@/lib/site-data";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About | Self Publication Agency" },
      { name: "description", content: "Meet the senior editors, designers and marketers behind Self Publication Agency — a boutique publishing team built for independent authors." },
      { property: "og:title", content: "About Self Publication Agency" },
      { property: "og:description", content: "A boutique publishing team of senior editors, designers and marketers helping independent authors publish worldwide." },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <SiteLayout>
      <section className="bg-ink text-white pt-32 pb-20">
        <div className="container-editorial max-w-3xl">
          <div className="eyebrow text-teal-soft"><span className="h-px w-6 bg-current inline-block" /> About Us</div>
          <h1 className="mt-5 font-serif text-5xl md:text-6xl leading-tight">A boutique publishing team for independent authors.</h1>
          <p className="mt-6 text-lg text-white/75">{BRAND.name} was built to give independent authors the same craft, care and global reach that traditional publishing houses reserve for their top titles — without giving up rights, royalties or creative control.</p>
        </div>
      </section>

      <Section eyebrow="Our Story" title="Craft-first publishing, built around the author">
        <div className="grid md:grid-cols-2 gap-10 text-ink-soft leading-relaxed">
          <p>We started with a simple belief: a great manuscript deserves a great book. Every project is led by senior editors, designers and marketers who have shipped bestsellers at major publishing houses — now working directly with independent authors around the world.</p>
          <p>From first evaluation to global launch, every step is transparent, milestone-driven and built to protect your voice. You keep 100% of your rights and royalties. We provide the craft, the infrastructure and the audience.</p>
        </div>
      </Section>

      <Section variant="cream" eyebrow="By the numbers" title="A track record you can measure">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {STATS.map((s) => (
            <div key={s.label} className="rounded-2xl bg-white border border-border p-8 text-center">
              <div className="font-serif text-4xl text-teal">{s.value}</div>
              <div className="mt-2 text-sm text-ink-soft">{s.label}</div>
            </div>
          ))}
        </div>
      </Section>

      <section className="bg-ink text-white py-24">
        <div className="container-editorial text-center max-w-2xl mx-auto">
          <h2 className="font-serif text-4xl">Let's publish your book.</h2>
          <p className="mt-4 text-white/70">Book a free 30-minute call with a senior publishing consultant.</p>
          <Link to="/consultation" className="mt-8 inline-flex rounded-full bg-teal px-8 py-4 text-sm font-semibold hover:bg-teal-deep">Book Free Consultation</Link>
        </div>
      </section>
    </SiteLayout>
  );
}
