import { createFileRoute } from "@tanstack/react-router";
import { ServicePageTemplate } from "@/components/site/ServicePageTemplate";

export const Route = createFileRoute("/book-publishing-services")({
  head: () => ({
    meta: [
      { title: "Book Publishing Services | Self Publication Agency" },
      { name: "description", content: "Publish your book professionally with global publishing experts. Amazon KDP, Barnes & Noble, IngramSpark and 40+ platforms handled end to end." },
      { property: "og:title", content: "Professional Book Publishing Services" },
      { property: "og:description", content: "End-to-end publishing on Amazon KDP, Ingram and 40+ global retailers." },
      { property: "og:url", content: "/book-publishing-services" },
    ],
    links: [{ rel: "canonical", href: "/book-publishing-services" }],
  }),
  component: () => (
    <ServicePageTemplate
      content={{
        eyebrow: "Book Publishing",
        h1: "Publish Your Book Professionally With Global Publishing Experts",
        intro: "From ISBN registration to Amazon KDP, Ingram, Barnes & Noble and 40+ global retailers — we handle every technical detail so your book launches like it came from a major house.",
        bullets: ["Amazon KDP & KDP Print", "Barnes & Noble Press", "IngramSpark global network", "Apple Books, Kobo, Google Play"],
        sections: [
          {
            title: "A publishing partner, not a platform",
            body: "Our senior publishing managers have shipped books at Penguin, HarperCollins and Hachette. You keep 100% of your royalties and rights — we handle the machinery.",
            items: [
              "ISBN, LCCN and copyright registration",
              "Metadata & keyword optimization for discovery",
              "Print-on-demand setup with proof approval",
              "Kindle & EPUB conversion validated on every device",
              "Author central profiles configured across platforms",
              "Pre-order, launch and pricing strategy",
            ],
          },
          {
            title: "Every format, every platform",
            body: "Paperback, hardcover, eBook and audiobook — we prepare and distribute the formats today's readers actually buy.",
            items: [
              "Paperback (trade & mass market)",
              "Premium hardcover with dust jacket",
              "Reflowable & fixed-layout eBook",
              "Large print editions",
              "Audiobook production & ACX/Findaway distribution",
              "Print-on-demand + short-run offset options",
            ],
          },
        ],
      }}
    />
  ),
});
