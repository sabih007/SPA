import { createFileRoute } from "@tanstack/react-router";
import { ServicePageTemplate } from "@/components/site/ServicePageTemplate";

export const Route = createFileRoute("/book-cover-design-services")({
  head: () => ({
    meta: [
      { title: "Book Cover Design Services That Sell | Self Publication Agency" },
      { name: "description", content: "Bestseller-grade book cover design by award-winning illustrators and typographers. Covers engineered for Amazon thumbnails and bookstore shelves." },
      { property: "og:title", content: "Creative Book Cover Design" },
      { property: "og:url", content: "/book-cover-design-services" },
    ],
    links: [{ rel: "canonical", href: "/book-cover-design-services" }],
  }),
  component: () => (
    <ServicePageTemplate
      content={{
        eyebrow: "Cover Design",
        h1: "Creative Book Cover Design That Captures Readers",
        intro: "Bestseller-grade covers designed by award-winning illustrators and typographers. Every cover is tested at Amazon thumbnail size and bookstore shelf scale before final delivery.",
        bullets: ["Illustrated covers", "Typographic covers", "Hardcover jackets", "Series design"],
        sections: [
          {
            title: "Covers designed to sell, not just to look pretty",
            body: "Every concept is designed to read at 200×300 pixels — because that's where 90% of book buying decisions actually happen.",
            items: [
              "3–4 unique concept directions",
              "Category benchmarking against comparable bestsellers",
              "A/B tested thumbnail readability",
              "Custom illustration, photography or type",
              "Full paperback jacket (front, spine, back, flaps)",
              "eBook + hardcover + audiobook variants",
            ],
          },
          {
            title: "Series & author brand systems",
            body: "Building a shelf of five books? We design a system that scales across every future title without losing coherence.",
            items: [
              "Cohesive series design language",
              "Author monogram & type system",
              "Foil, embossing & spot UV finish specs",
              "Print production consultation",
              "Marketing derivatives (mockups, ads, banners)",
              "Unlimited revisions until you love it",
            ],
          },
        ],
      }}
    />
  ),
});
