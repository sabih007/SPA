import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { BLOG_POSTS, getPost, type BlogPost } from "@/lib/blog-data";
import { ArrowLeft, ArrowRight } from "lucide-react";

const SITE = "https://spa-selfpubagency.lovable.app";

export const Route = createFileRoute("/publishing-blog/$slug")({
  loader: ({ params }) => {
    const post = getPost(params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ params, loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Article not found | Self Publication Agency" }, { name: "robots", content: "noindex" }],
      };
    }
    const p = loaderData.post;
    const url = `${SITE}/publishing-blog/${params.slug}`;
    return {
      meta: [
        { title: p.metaTitle },
        { name: "description", content: p.metaDescription },
        { property: "og:title", content: p.metaTitle },
        { property: "og:description", content: p.metaDescription },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: p.title,
            description: p.metaDescription,
            datePublished: p.iso,
            articleSection: p.category,
            mainEntityOfPage: url,
            author: { "@type": "Organization", name: "Self Publication Agency" },
            publisher: { "@type": "Organization", name: "Self Publication Agency" },
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: SITE },
              { "@type": "ListItem", position: 2, name: "Publishing Blog", item: `${SITE}/publishing-blog` },
              { "@type": "ListItem", position: 3, name: p.title, item: url },
            ],
          }),
        },
      ],
    };
  },
  notFoundComponent: PostNotFound,
  component: BlogPostPage,
});

function PostNotFound() {
  return (
    <SiteLayout>
      <section className="container-editorial py-32 text-center">
        <h1 className="font-serif text-4xl text-ink">Article not found</h1>
        <p className="mt-4 text-muted-foreground">
          That post doesn&apos;t exist. Browse every guide on the{" "}
          <Link to="/publishing-blog" className="text-teal underline underline-offset-4">
            publishing blog
          </Link>
          .
        </p>
      </section>
    </SiteLayout>
  );
}

function BlogPostPage() {
  const { post } = Route.useLoaderData() as { post: BlogPost };
  const related = post.relatedPosts
    .map((slug: string) => BLOG_POSTS.find((p) => p.slug === slug))
    .filter((p): p is BlogPost => Boolean(p));

  return (
    <SiteLayout>
      <article>
        <header className="bg-ink text-white pt-32 pb-16">
          <div className="container-editorial max-w-3xl">
            <nav aria-label="Breadcrumb" className="text-xs text-white/60">
              <Link to="/" className="hover:text-teal-soft">
                Home
              </Link>
              <span className="mx-2">/</span>
              <Link to="/publishing-blog" className="hover:text-teal-soft">
                Publishing Blog
              </Link>
              <span className="mx-2">/</span>
              <span className="text-white/80">{post.category}</span>
            </nav>
            <h1 className="mt-6 font-serif text-4xl md:text-5xl leading-tight">{post.h1}</h1>
            <div className="mt-5 flex items-center gap-3 text-sm text-white/60">
              <time dateTime={post.iso}>{post.date}</time>
              <span>·</span>
              <span>{post.read} read</span>
              <span>·</span>
              <span>{post.category}</span>
            </div>
          </div>
        </header>

        <div className="bg-background py-16 md:py-20">
          <div className="container-editorial grid gap-14 lg:grid-cols-[minmax(0,1fr)_300px]">
            <div className="max-w-3xl">
              <p className="text-lg leading-relaxed text-ink">{post.intro}</p>

              {post.sections.map((s: BlogPost["sections"][number]) => (
                <section key={s.heading} className="mt-12">
                  <h2 className="font-serif text-2xl md:text-3xl text-ink leading-snug">{s.heading}</h2>
                  {s.body.map((para: string, i: number) => (
                    <p key={i} className="mt-4 leading-relaxed text-muted-foreground">
                      {para}
                    </p>
                  ))}
                </section>
              ))}

              <section className="mt-14 rounded-2xl border border-border bg-cream p-8 md:p-10">
                <h2 className="font-serif text-2xl text-ink">Want this handled for you?</h2>
                <p className="mt-3 text-muted-foreground">
                  Our team runs editing, design, publishing, distribution and marketing under one roof. Compare{" "}
                  <Link to="/publishing-packages" className="text-teal font-medium hover:underline">
                    publishing packages
                  </Link>{" "}
                  or see how{" "}
                  <Link to="/author-journey" className="text-teal font-medium hover:underline">
                    the author journey
                  </Link>{" "}
                  works.
                </p>
                <Link
                  to="/consultation"
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-teal px-6 py-3 text-sm font-semibold text-white hover:bg-teal-deep"
                >
                  Book a free consultation <ArrowRight className="h-4 w-4" />
                </Link>
              </section>
            </div>

            <aside className="lg:sticky lg:top-28 h-fit space-y-8">
              <div className="rounded-2xl border border-border bg-white p-6">
                <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-deep">
                  Related services
                </h2>
                <ul className="mt-4 space-y-3 text-sm">
                  {post.related.map((r: BlogPost["related"][number]) => (
                    <li key={r.to}>
                      <Link to={r.to} className="text-ink hover:text-teal">
                        {r.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-border bg-white p-6">
                <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-deep">
                  Keep reading
                </h2>
                <ul className="mt-4 space-y-4 text-sm">
                  {related.map((r) => (
                    <li key={r.slug}>
                      <Link
                        to="/publishing-blog/$slug"
                        params={{ slug: r.slug }}
                        className="font-medium text-ink hover:text-teal"
                      >
                        {r.title}
                      </Link>
                      <div className="mt-1 text-xs text-muted-foreground">{r.read} read</div>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                to="/publishing-blog"
                className="inline-flex items-center gap-2 text-sm font-semibold text-teal hover:underline"
              >
                <ArrowLeft className="h-4 w-4" /> All articles
              </Link>
            </aside>
          </div>
        </div>
      </article>
    </SiteLayout>
  );
}
