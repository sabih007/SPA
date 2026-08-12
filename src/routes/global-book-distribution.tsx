import { createFileRoute } from "@tanstack/react-router";
import { ServicePageTemplate } from "@/components/site/ServicePageTemplate";

export const Route = createFileRoute("/global-book-distribution")({
  head: () => ({
    meta: [
      { title: "Global Book Distribution | 40,000+ Retailers Worldwide" },
      { name: "description", content: "Reach readers worldwide through global book distribution. Amazon, Ingram, Barnes & Noble, Apple Books, libraries and universities." },
      { property: "og:title", content: "Global Book Distribution" },
      { property: "og:url", content: "/global-book-distribution" },
    ],
    links: [{ rel: "canonical", href: "/global-book-distribution" }],
  }),
  component: () => (
    <ServicePageTemplate
      content={{
        eyebrow: "Global Distribution",
        h1: "Reach Readers Worldwide Through Global Book Distribution",
        intro: "40,000+ retailers, libraries, universities and online storefronts across every major English-speaking market — and beyond. If a reader can order a book, they can order yours.",
        bullets: ["Amazon (all 15 stores)", "Barnes & Noble", "IngramSpark network", "Libraries & universities"],
        sections: [
          {
            title: "Every store your reader shops in",
            body: "We distribute across the world's biggest catalogues and every relevant regional platform.",
            items: [
              "Amazon Kindle & print (all 15 regional stores)",
              "Barnes & Noble Press",
              "IngramSpark (40,000+ retailers)",
              "Apple Books, Kobo, Google Play Books",
              "OverDrive, Scribd & library networks",
              "University & academic distribution",
            ],
          },
          {
            title: "Royalty tracking & rights management",
            body: "One dashboard, every royalty stream. You keep 100% of royalties — we make sure they arrive.",
            items: [
              "Consolidated royalty reporting",
              "Multi-currency payment routing",
              "Territory rights management",
              "Foreign rights & translation opportunities",
              "Print-on-demand + short-run offset",
              "Returnable print for bookstore programs",
            ],
          },
        ],
      }}
    />
  ),
});
