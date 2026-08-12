import { createFileRoute } from "@tanstack/react-router";
import { ServicePageTemplate } from "@/components/site/ServicePageTemplate";

export const Route = createFileRoute("/book-editing-services")({
  head: () => ({
    meta: [
      { title: "Professional Book Editing Services For Authors" },
      { name: "description", content: "Developmental, copy and proof editing by senior editors from major publishing houses. Preserve your voice, sharpen your story." },
      { property: "og:title", content: "Professional Book Editing Services" },
      { property: "og:url", content: "/book-editing-services" },
    ],
    links: [{ rel: "canonical", href: "/book-editing-services" }],
  }),
  component: () => (
    <ServicePageTemplate
      content={{
        eyebrow: "Editing",
        h1: "Professional Book Editing Services For Authors",
        intro: "Developmental, line, copy and proof editing performed by senior editors with credits at Penguin, HarperCollins and Simon & Schuster. Your voice — clearer, sharper, publishable.",
        bullets: ["Developmental editing", "Line & copy editing", "Proofreading", "Manuscript evaluation"],
        sections: [
          {
            title: "Four editorial passes, one polished book",
            body: "Every manuscript moves through structural, line, copy and proof stages. Nothing ships without a second reader.",
            items: [
              "Manuscript evaluation & editorial report",
              "Developmental editing (structure, pacing, arc)",
              "Line editing (voice, rhythm, sentence craft)",
              "Copy editing (grammar, consistency, style)",
              "Proofreading against final layout",
              "Fact-checking & sensitivity reads on request",
            ],
          },
          {
            title: "Editors matched to your genre",
            body: "Fiction, memoir, business, children's, academic and speculative — we pair you with an editor who knows the shelf your book lives on.",
            items: [
              "Literary & commercial fiction",
              "Memoir & narrative non-fiction",
              "Business, self-help & personal development",
              "Children's & YA",
              "Sci-fi, fantasy & thriller",
              "Academic & professional titles",
            ],
          },
        ],
      }}
    />
  ),
});
