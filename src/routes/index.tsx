import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Award, Globe2, PenTool, Star, Quote } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { HeroSlider } from "@/components/site/HeroSlider";
import { Section } from "@/components/site/Section";
import { PackageCards } from "@/components/site/PackageCards";
import { VideoReviews } from "@/components/site/VideoReviews";
import { SERVICES as DS, JOURNEY as DJ, TESTIMONIALS as DT, STATS as DST, FAQS as DF } from "@/lib/site-data";
import { useSiteContent } from "@/lib/site-content";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Self Publication Agency | Professional Book Publishing Services" },
      { name: "description", content: "Publish your book globally with Self Publication Agency. Editing, cover design, formatting, distribution and bestseller marketing for authors." },
      { property: "og:title", content: "Self Publication Agency | Professional Book Publishing Services" },
      { property: "og:description", content: "Publish your book globally with Self Publication Agency. Editing, cover design, formatting, distribution and bestseller marketing for authors." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HomePage,
});

const serviceIcons = [BookOpen, PenTool, Award, Globe2, Star, Globe2, Award, PenTool];

function HomePage() {
  const SERVICES = useSiteContent<typeof DS>("services") ?? DS;
  const JOURNEY = useSiteContent<typeof DJ>("journey") ?? DJ;
  const TESTIMONIALS = useSiteContent<typeof DT>("testimonials") ?? DT;
  const STATS = useSiteContent<typeof DST>("stats") ?? DST;
  const FAQS = useSiteContent<typeof DF>("faqs") ?? DF;
  const cta = useSiteContent<{ eyebrow: string; title: string; subtitle: string }>("cta");

  return (
    <SiteLayout transparentHeader>

      <HeroSlider />

      {/* Stats */}
      <section className="bg-white border-b border-border">
        <div className="container-editorial grid grid-cols-2 md:grid-cols-4 divide-x divide-border">
          {STATS.map((s) => (
            <div key={s.label} className="py-10 px-4 text-center">
              <div className="font-serif text-4xl md:text-5xl font-medium gradient-text">{s.value}</div>
              <div className="mt-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <Section
        eyebrow="Full-Service Publishing"
        title="Every craft your book needs, under one editorial roof"
        intro="From the first chapter edit to the final Amazon ad, every stage is handled by senior specialists who have worked with the world's leading publishing houses."
      >
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s, i) => {
            const Icon = serviceIcons[i % serviceIcons.length];
            return (
              <Link
                key={s.title}
                to={s.href}
                className="group relative overflow-hidden rounded-2xl border border-border bg-white p-7 transition-all hover:-translate-y-1 hover:border-teal hover:shadow-elegant"
              >
                <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-teal-soft text-teal group-hover:bg-teal group-hover:text-white transition-colors">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-serif text-xl font-medium text-ink">{s.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                <div className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-teal">
                  Learn more <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            );
          })}
        </div>
      </Section>

      {/* Journey */}
      <Section
        variant="cream"
        eyebrow="The Author Journey"
        title="From manuscript to bestseller in six deliberate stages"
        intro="Every book we publish moves through a proven editorial workflow. Transparent milestones, senior craftsmanship, no surprises."
      >
        <div className="relative">
          <div className="absolute left-8 top-4 bottom-4 w-px bg-border md:left-1/2" aria-hidden />
          <div className="space-y-10">
            {JOURNEY.map((j, i) => (
              <div key={j.step} className={`relative grid gap-6 md:grid-cols-2 md:items-center ${i % 2 ? "md:[direction:rtl]" : ""}`}>
                <div className={`pl-20 md:pl-0 ${i % 2 ? "md:pr-16 md:text-right" : "md:pl-16"}`} style={{ direction: "ltr" }}>
                  <div className="eyebrow">Step {j.step}</div>
                  <h3 className="mt-2 font-serif text-2xl text-ink">{j.title}</h3>
                  <p className="mt-3 text-muted-foreground leading-relaxed">{j.desc}</p>
                </div>
                <div className="hidden md:block" />
                <div className="absolute left-8 md:left-1/2 top-2 -translate-x-1/2 h-12 w-12 rounded-full bg-teal text-white flex items-center justify-center font-serif text-lg shadow-teal">
                  {j.step}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Packages */}
      <Section
        eyebrow="Publishing Packages"
        title="Choose the package that matches your ambition"
        intro="Starter, Professional or Bestseller — every path includes senior editors, designers and distribution partners. Payment plans available."
      >
        <PackageCards category="publishing" />
      </Section>

      {/* Testimonials */}
      <Section variant="dark" eyebrow="Author Voices" title="Trusted by authors who've reached global readers">
        <div className="grid gap-6 md:grid-cols-2">
          {TESTIMONIALS.map((t) => {
            const author = t as typeof t & { image?: string };
            return (
              <figure key={author.name} className="rounded-2xl border border-white/10 bg-white/[0.03] p-8">
                <Quote className="h-8 w-8 text-teal" />
                <blockquote className="mt-4 font-serif text-xl leading-relaxed text-white">"{author.quote}"</blockquote>
                <figcaption className="mt-6 flex items-center gap-4 text-sm">
                  {author.image ? (
                    <img src={author.image} alt={author.name} className="h-14 w-14 rounded-full object-cover ring-2 ring-teal/40" />
                  ) : (
                    <div className="h-14 w-14 rounded-full bg-teal/20 flex items-center justify-center font-serif text-lg text-teal-soft ring-2 ring-teal/40">
                      {author.name.charAt(0)}
                    </div>
                  )}
                  <div>
                    <div className="font-semibold text-white">{author.name}</div>
                    <div className="text-teal-soft italic">{author.book}</div>
                  </div>
                </figcaption>
              </figure>
            );
          })}

        </div>
      </Section>

      {/* Video reviews */}
      <VideoReviews />

      {/* FAQ */}
      <Section eyebrow="Common Questions" title="Everything you need to know before publishing" variant="cream">
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full">
            {FAQS.map((f, i) => (
              <AccordionItem key={i} value={`f-${i}`} className="border-b border-border">
                <AccordionTrigger className="font-serif text-lg text-left hover:text-teal hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </Section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-ink text-white py-24">
        <div className="absolute inset-0 opacity-25" style={{ background: "radial-gradient(circle at 70% 40%, color-mix(in oklab, var(--brand-teal) 70%, transparent), transparent 50%)" }} />
        <div className="container-editorial relative text-center max-w-3xl mx-auto">
          <div className="eyebrow text-teal-soft justify-center"><span className="h-px w-6 bg-current inline-block" /> {cta.eyebrow}</div>
          <h2 className="mt-5 font-serif text-4xl md:text-6xl leading-tight">
            {cta.title}
          </h2>
          <p className="mt-5 text-lg text-white/75">{cta.subtitle}</p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link to="/consultation" className="inline-flex items-center gap-2 rounded-full bg-teal px-8 py-4 text-sm font-semibold text-white hover:bg-teal-deep transition-colors">
              Start Your Publishing Journey <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/publishing-packages" className="inline-flex items-center gap-2 rounded-full border border-white/25 px-8 py-4 text-sm font-semibold text-white hover:bg-white/10 transition-colors">
              Explore Packages
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
