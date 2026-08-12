import { createFileRoute } from "@tanstack/react-router";
import { ServicePageTemplate } from "@/components/site/ServicePageTemplate";

export const Route = createFileRoute("/book-marketing-services")({
  head: () => ({
    meta: [
      { title: "Strategic Book Marketing Services To Grow Your Author Brand" },
      { name: "description", content: "SEO, Amazon ads, press releases, blogs and social campaigns engineered to hit bestseller lists and build a loyal readership." },
      { property: "og:title", content: "Book Marketing & Author Branding" },
      { property: "og:url", content: "/book-marketing-services" },
    ],
    links: [{ rel: "canonical", href: "/book-marketing-services" }],
  }),
  component: () => (
    <ServicePageTemplate
      content={{
        eyebrow: "Marketing & Bestseller Growth",
        h1: "Strategic Book Marketing Services To Grow Your Author Brand",
        intro: "SEO, Amazon Ads, PR, blogs and social campaigns engineered to hit bestseller lists — and to keep selling long after launch week.",
        bullets: ["Amazon Ads", "SEO & blog content", "Press releases & PR", "Author websites"],
        sections: [
          {
            title: "A launch built for momentum, not a spike",
            body: "Bestseller flags are earned in the four weeks before launch, not on launch day. Our campaigns run 90 days deep.",
            items: [
              "Amazon KDP & AMS ad management",
              "Keyword & category ranking strategy",
              "Pre-order & launch-week promotions",
              "Author interviews & podcast pitches",
              "Advance reader copy (ARC) team recruitment",
              "Editorial review outreach",
            ],
          },
          {
            title: "Author brand systems",
            body: "Books sell books. We build the systems that turn one reader into a lifelong fan of your work.",
            items: [
              "Author website (5–10 pages)",
              "Email newsletter setup & templates",
              "Social media brand kit & content calendar",
              "SEO-optimised blog & article program",
              "Press release distribution",
              "Media & speaking exposure",
            ],
          },
        ],
      }}
    />
  ),
});
