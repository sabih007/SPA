import { createFileRoute } from "@tanstack/react-router";
import { ServicePageTemplate } from "@/components/site/ServicePageTemplate";

export const Route = createFileRoute("/book-formatting-services")({
  head: () => ({
    meta: [
      { title: "Book Formatting Services For Print & Digital Publishing" },
      { name: "description", content: "Interior typesetting and eBook conversion engineered for KDP, IngramSpark, Apple Books and Kobo. Bookstore-grade formatting on every device." },
      { property: "og:title", content: "Book Formatting Services" },
      { property: "og:url", content: "/book-formatting-services" },
    ],
    links: [{ rel: "canonical", href: "/book-formatting-services" }],
  }),
  component: () => (
    <ServicePageTemplate
      content={{
        eyebrow: "Formatting & Typesetting",
        h1: "Professional Book Formatting For Print And Digital Publishing",
        intro: "Interior typesetting and eBook conversion engineered for KDP, IngramSpark, Apple Books and Kobo — your book reads like it came off a Penguin press on every device.",
        bullets: ["Print typesetting", "Reflowable EPUB", "Fixed-layout eBook", "KDP & Ingram spec"],
        sections: [
          {
            title: "Typesetting authors and designers can be proud of",
            body: "Bespoke chapter openers, drop caps, running heads and typography curated by editorial designers.",
            items: [
              "Custom chapter titling & drop caps",
              "Running heads, folios, front & back matter",
              "Widow & orphan control on every page",
              "Print-ready PDF (KDP & Ingram trim sizes)",
              "InDesign source files delivered on request",
              "Illustrated & full-colour interiors",
            ],
          },
          {
            title: "eBooks that pass every store's validator",
            body: "We hand-code EPUB where automation falls short and validate on Kindle, Apple, Kobo and Google Play devices.",
            items: [
              "Reflowable EPUB 3",
              "Fixed-layout eBook for illustrated titles",
              "MOBI/KPF for Kindle",
              "Accessibility metadata & alt text",
              "Table of contents & metadata optimization",
              "Kindle Previewer + real-device QA",
            ],
          },
        ],
      }}
    />
  ),
});
