import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Section } from "@/components/site/Section";
import { JOURNEY } from "@/lib/site-data";

export const Route = createFileRoute("/author-journey")({
  head: () => ({
    meta: [
      { title: "Author Journey | Self Publication Agency" },
      { name: "description", content: "From manuscript to bestseller — a six-step publishing journey with senior editors, designers and marketers guiding every stage." },
      { property: "og:title", content: "The Author Journey — From Manuscript to Bestseller" },
      { property: "og:description", content: "A transparent, milestone-driven six-step publishing journey for independent authors." },
    ],
    links: [{ rel: "canonical", href: "/author-journey" }],
  }),
  component: JourneyPage,
});

function JourneyPage() {
  return (
    <SiteLayout>
      <section className="bg-ink text-white pt-32 pb-20">
        <div className="container-editorial max-w-3xl">
          <div className="eyebrow text-teal-soft"><span className="h-px w-6 bg-current inline-block" /> Author Journey</div>
          <h1 className="mt-5 font-serif text-5xl md:text-6xl leading-tight">From manuscript to bestseller in six clear steps.</h1>
          <p className="mt-6 text-lg text-white/75">A transparent, milestone-driven publishing journey — with a senior consultant guiding every stage.</p>
        </div>
      </section>

      <Section>
        <div className="grid gap-6">
          {JOURNEY.map((j) => (
            <div key={j.step} className="grid md:grid-cols-[120px_1fr] gap-6 rounded-2xl border border-border bg-white p-8">
              <div className="font-serif text-5xl text-teal">{j.step}</div>
              <div>
                <h3 className="font-serif text-2xl text-ink">{j.title}</h3>
                <p className="mt-3 text-ink-soft leading-relaxed">{j.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <section className="bg-ink text-white py-24">
        <div className="container-editorial text-center max-w-2xl mx-auto">
          <h2 className="font-serif text-4xl">Start your journey today.</h2>
          <p className="mt-4 text-white/70">Book a free 30-minute call with a senior publishing consultant.</p>
          <Link to="/consultation" className="mt-8 inline-flex rounded-full bg-teal px-8 py-4 text-sm font-semibold hover:bg-teal-deep">Book Free Consultation</Link>
        </div>
      </section>
    </SiteLayout>
  );
}
