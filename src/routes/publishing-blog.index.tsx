import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Section } from "@/components/site/Section";
import { BLOG_POSTS } from "@/lib/blog-data";
import { ArrowRight } from "lucide-react";

const SITE = "https://spa-selfpubagency.lovable.app";

export const Route = createFileRoute("/publishing-blog/")({
  head: () => ({
    meta: [
      { title: "Publishing Blog | Book Marketing, Editing & Distribution Guides" },
      {
        name: "description",
        content:
          "Practical self-publishing guides from Self Publication Agency: Amazon bestseller strategy, professional editing passes, cover design, distribution and author marketing.",
      },
      { property: "og:title", content: "Publishing Blog | Self Publication Agency" },
      {
        property: "og:description",
        content:
          "Practical self-publishing guides on bestseller strategy, editing, cover design, distribution and author marketing.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE}/publishing-blog` },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${SITE}/publishing-blog` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Blog",
          name: "Self Publication Agency Publishing Blog",
          url: `${SITE}/publishing-blog`,
          blogPost: BLOG_POSTS.map((p) => ({
            "@type": "BlogPosting",
            headline: p.title,
            datePublished: p.iso,
            url: `${SITE}/publishing-blog/${p.slug}`,
            description: p.metaDescription,
          })),
        }),
      },
    ],
  }),
  component: BlogIndex,
});

function BlogIndex() {
  const [featured, ...rest] = BLOG_POSTS;

  return (
    <SiteLayout>
      <section className="bg-ink text-white pt-32 pb-20">
        <div className="container-editorial max-w-3xl">
          <div className="eyebrow text-teal-soft">
            <span className="h-px w-6 bg-current inline-block" /> Publishing Blog
          </div>
          <h1 className="mt-5 font-serif text-5xl md:text-6xl leading-tight">
            Publishing insights, writing tips &amp; author resources
          </h1>
          <p className="mt-5 text-lg text-white/75">
            Playbooks from the editors, designers and marketers behind our{" "}
            <Link to="/publishing-packages" className="text-teal-soft underline underline-offset-4">
              publishing packages
            </Link>{" "}
            — written for authors taking a manuscript to a global audience.
          </p>
        </div>
      </section>

      <Section>
        <h2 className="sr-only">Featured article</h2>
        <Link
          to="/publishing-blog/$slug"
          params={{ slug: featured.slug }}
          className="group grid gap-8 md:grid-cols-2 rounded-2xl border border-border bg-white overflow-hidden hover:shadow-elegant transition-all"
        >
          <div className="relative min-h-[240px] bg-gradient-to-br from-teal-soft via-white to-cream">
            <div className="absolute top-5 left-5 rounded-full bg-white/90 backdrop-blur px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-teal-deep">
              {featured.category}
            </div>
          </div>
          <div className="p-8 md:p-10 flex flex-col justify-center">
            <h3 className="font-serif text-3xl text-ink group-hover:text-teal transition-colors">
              {featured.title}
            </h3>
            <p className="mt-4 text-muted-foreground leading-relaxed">{featured.excerpt}</p>
            <div className="mt-5 flex items-center gap-3 text-xs text-muted-foreground">
              <time dateTime={featured.iso}>{featured.date}</time>
              <span>·</span>
              <span>{featured.read} read</span>
            </div>
            <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-teal">
              Read the guide <ArrowRight className="h-4 w-4" />
            </span>
          </div>
        </Link>

        <h2 className="mt-20 font-serif text-3xl text-ink">Latest articles</h2>
        <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((p) => (
            <article
              key={p.slug}
              className="group rounded-2xl border border-border bg-white overflow-hidden hover:-translate-y-1 hover:shadow-elegant transition-all"
            >
              <Link to="/publishing-blog/$slug" params={{ slug: p.slug }} className="block">
                <div className="aspect-[4/3] relative overflow-hidden bg-gradient-to-br from-teal-soft via-white to-cream">
                  <div className="absolute top-4 left-4 rounded-full bg-white/90 backdrop-blur px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-teal-deep">
                    {p.category}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-xl text-ink group-hover:text-teal transition-colors">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{p.excerpt}</p>
                  <div className="mt-4 flex items-center gap-3 text-xs text-muted-foreground">
                    <time dateTime={p.iso}>{p.date}</time>
                    <span>·</span>
                    <span>{p.read} read</span>
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>

        <h2 className="mt-20 font-serif text-3xl text-ink">Explore our services</h2>
        <div className="mt-6 flex flex-wrap gap-3">
          {[
            { label: "Book publishing", to: "/book-publishing-services" as const },
            { label: "Book editing", to: "/book-editing-services" as const },
            { label: "Book formatting", to: "/book-formatting-services" as const },
            { label: "Cover design", to: "/book-cover-design-services" as const },
            { label: "Book marketing", to: "/book-marketing-services" as const },
            { label: "Global distribution", to: "/global-book-distribution" as const },
            { label: "Author journey", to: "/author-journey" as const },
          ].map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="rounded-full border border-border px-4 py-2 text-sm font-medium text-ink hover:border-teal hover:text-teal transition-colors"
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="mt-16 rounded-2xl border border-border bg-cream p-10 md:p-14 text-center">
          <h2 className="font-serif text-3xl">Get monthly publishing insights</h2>
          <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
            One editorial letter a month — market trends, author interviews and practical playbooks. Never spammy.
          </p>
          <form onSubmit={(e) => e.preventDefault()} className="mt-6 flex max-w-md mx-auto gap-2">
            <label htmlFor="blog-email" className="sr-only">
              Email address
            </label>
            <input
              id="blog-email"
              type="email"
              placeholder="you@example.com"
              className="flex-1 rounded-full border border-input bg-white px-5 py-3 text-sm focus:outline-none focus:border-teal"
            />
            <button className="rounded-full bg-teal px-6 py-3 text-sm font-semibold text-white hover:bg-teal-deep">
              Subscribe
            </button>
          </form>
          <div className="mt-6">
            <Link to="/consultation" className="text-sm font-semibold text-teal hover:underline">
              Or book a free publishing consultation →
            </Link>
          </div>
        </div>
      </Section>
    </SiteLayout>
  );
}
