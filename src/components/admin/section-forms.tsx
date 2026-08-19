import { Field, TextInput, TextArea, NumberInput, Toggle, ImageUpload, Repeatable, StringList, Select } from "./fields";
import type { NavItem, Pkg, VideoReview } from "@/lib/site-data";

type Brand = { name: string; short: string; tagline: string; email: string; phone: string; whatsapp: string; address?: string };
export function BrandForm({ value, onChange }: { value: Brand; onChange: (v: Brand) => void }) {
  const v = value ?? ({} as Brand);
  const set = (patch: Partial<Brand>) => onChange({ ...v, ...patch });
  return (
    <div className="grid gap-5 md:grid-cols-2">
      <Field label="Brand name"><TextInput value={v.name} onChange={(x) => set({ name: x })} /></Field>
      <Field label="Short name / initials"><TextInput value={v.short} onChange={(x) => set({ short: x })} /></Field>
      <div className="md:col-span-2"><Field label="Tagline"><TextInput value={v.tagline} onChange={(x) => set({ tagline: x })} /></Field></div>
      <Field label="Contact email"><TextInput value={v.email} onChange={(x) => set({ email: x })} /></Field>
      <Field label="Phone"><TextInput value={v.phone} onChange={(x) => set({ phone: x })} /></Field>
      <Field label="WhatsApp number" hint="Digits only, incl. country code, e.g. +18880000000"><TextInput value={v.whatsapp} onChange={(x) => set({ whatsapp: x })} /></Field>
      <Field label="Business address"><TextInput value={v.address ?? ""} onChange={(x) => set({ address: x })} placeholder="229 Main St, Marlborough MA, 01752" /></Field>
    </div>
  );
}

export function VideoReviewsForm({ value, onChange }: { value: VideoReview[]; onChange: (v: VideoReview[]) => void }) {
  return (
    <Repeatable<VideoReview>
      items={value ?? []}
      onChange={onChange}
      label="Video testimonials"
      addLabel="Add video review"
      add={(): VideoReview => ({ name: "Author name", book: "Book title", quote: "", videoUrl: "", thumbnail: "", orientation: "landscape" })}
      render={(item, update) => (
        <div className="grid gap-4 md:grid-cols-[220px_1fr]">
          <ImageUpload label="Custom thumbnail" value={item.thumbnail} onChange={(url) => update({ thumbnail: url })} hint="Optional — YouTube videos use their own thumbnail." />
          <div className="grid gap-3">
            <div className="grid gap-3 md:grid-cols-2">
              <Field label="Author name"><TextInput value={item.name} onChange={(x) => update({ name: x })} /></Field>
              <Field label="Book title"><TextInput value={item.book} onChange={(x) => update({ book: x })} /></Field>
            </div>
            <Field label="Video link" hint="YouTube, Vimeo, or a direct .mp4 URL.">
              <TextInput value={item.videoUrl} onChange={(x) => update({ videoUrl: x })} placeholder="https://youtube.com/watch?v=..." />
            </Field>
            <div className="grid gap-3 md:grid-cols-2">
              <Field label="Orientation" hint="Portrait for phone-recorded clips (9:16).">
                <Select
                  value={item.orientation ?? "landscape"}
                  onChange={(x) => update({ orientation: x as VideoReview["orientation"] })}
                  options={[
                    { value: "landscape", label: "Landscape (16:9)" },
                    { value: "portrait", label: "Portrait (9:16)" },
                  ]}
                />
              </Field>
            </div>
            <Field label="Short caption (optional)"><TextArea value={item.quote ?? ""} onChange={(x) => update({ quote: x })} rows={2} /></Field>
          </div>
        </div>
      )}
    />
  );
}

export function NavForm({ value, onChange }: { value: NavItem[]; onChange: (v: NavItem[]) => void }) {
  return (
    <Repeatable
      items={value ?? []}
      onChange={onChange}
      label="Navigation links"
      addLabel="Add link"
      add={() => ({ label: "New link", to: "/" })}
      render={(item, update) => (
        <div className="grid gap-3 md:grid-cols-2">
          <Field label="Label"><TextInput value={item.label} onChange={(x) => update({ label: x })} /></Field>
          <Field label="URL / path"><TextInput value={item.to} onChange={(x) => update({ to: x })} placeholder="/page" /></Field>
        </div>
      )}
    />
  );
}

type Slide = { eyebrow: string; title: string; subtitle: string; cta: string; ctaHref?: string; image?: string };
type Hero = { slides: Slide[] };
export function HeroForm({ value, onChange }: { value: Hero; onChange: (v: Hero) => void }) {
  const slides: Slide[] = (value?.slides ?? []) as Slide[];
  return (
    <Repeatable<Slide>
      items={slides}
      onChange={(s) => onChange({ ...(value ?? {}), slides: s })}
      label="Hero slides"
      addLabel="Add slide"
      add={(): Slide => ({ eyebrow: "New eyebrow", title: "Slide title", subtitle: "Supporting copy.", cta: "Learn more", ctaHref: "/consultation", image: "" })}
      render={(item, update) => (
        <div className="grid gap-4">
          <ImageUpload label="Banner image" value={item.image} onChange={(url) => update({ image: url })} hint="Recommended: 1920×1080 or larger. JPG/PNG/WEBP." />
          <Field label="Eyebrow"><TextInput value={item.eyebrow} onChange={(x) => update({ eyebrow: x })} /></Field>
          <Field label="Title"><TextInput value={item.title} onChange={(x) => update({ title: x })} /></Field>
          <Field label="Subtitle / body"><TextArea value={item.subtitle} onChange={(x) => update({ subtitle: x })} rows={3} /></Field>
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="CTA label"><TextInput value={item.cta} onChange={(x) => update({ cta: x })} /></Field>
            <Field label="CTA link"><TextInput value={item.ctaHref ?? ""} onChange={(x) => update({ ctaHref: x })} placeholder="/publishing-packages" /></Field>
          </div>
        </div>
      )}
    />
  );
}


type Service = { title: string; href: string; desc: string };
export function ServicesForm({ value, onChange }: { value: Service[]; onChange: (v: Service[]) => void }) {
  return (
    <Repeatable
      items={value ?? []}
      onChange={onChange}
      label="Services"
      addLabel="Add service"
      add={() => ({ title: "New service", href: "/", desc: "Short description." })}
      render={(item, update) => (
        <div className="grid gap-3">
          <div className="grid gap-3 md:grid-cols-2">
            <Field label="Title"><TextInput value={item.title} onChange={(x) => update({ title: x })} /></Field>
            <Field label="Link"><TextInput value={item.href} onChange={(x) => update({ href: x })} /></Field>
          </div>
          <Field label="Description"><TextArea value={item.desc} onChange={(x) => update({ desc: x })} rows={2} /></Field>
        </div>
      )}
    />
  );
}

type JourneyStep = { step: string; title: string; desc: string };
export function JourneyForm({ value, onChange }: { value: JourneyStep[]; onChange: (v: JourneyStep[]) => void }) {
  return (
    <Repeatable
      items={value ?? []}
      onChange={onChange}
      label="Journey steps"
      addLabel="Add step"
      add={() => ({ step: String(((value ?? []).length + 1)).padStart(2, "0"), title: "Step title", desc: "What happens here." })}
      render={(item, update) => (
        <div className="grid gap-3 md:grid-cols-[100px_1fr]">
          <Field label="Step #"><TextInput value={item.step} onChange={(x) => update({ step: x })} /></Field>
          <div className="grid gap-3">
            <Field label="Title"><TextInput value={item.title} onChange={(x) => update({ title: x })} /></Field>
            <Field label="Description"><TextArea value={item.desc} onChange={(x) => update({ desc: x })} rows={2} /></Field>
          </div>
        </div>
      )}
    />
  );
}

export function PackagesForm({ value, onChange }: { value: Pkg[]; onChange: (v: Pkg[]) => void }) {
  return (
    <Repeatable
      items={value ?? []}
      onChange={onChange}
      label="Pricing packages"
      addLabel="Add package"
      add={() => ({ name: "New package", price: 999, original: 1499, ideal: "Who this is for.", features: ["Feature 1"], badge: "", featured: false, category: "publishing" as const })}
      render={(item, update) => (
        <div className="grid gap-4">
          <div className="grid gap-3 md:grid-cols-2">
            <Field label="Name"><TextInput value={item.name} onChange={(x) => update({ name: x })} /></Field>
            <Field label="Category" hint="Which tab this package appears under on the Packages page.">
              <Select
                value={item.category ?? "publishing"}
                onChange={(x) => update({ category: x as Pkg["category"] })}
                options={[
                  { value: "publishing", label: "Publishing" },
                  { value: "writing", label: "Writing" },
                  { value: "bestseller", label: "Best Seller" },
                ]}
              />
            </Field>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            <Field label="Badge (optional)"><TextInput value={item.badge ?? ""} onChange={(x) => update({ badge: x })} placeholder="e.g. Most Popular" /></Field>
            <div />
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            <Field label="Price ($)"><NumberInput value={item.price} onChange={(x) => update({ price: x })} /></Field>
            <Field label="Original price ($)"><NumberInput value={item.original} onChange={(x) => update({ original: x })} /></Field>
          </div>
          <Field label="Ideal for"><TextArea value={item.ideal} onChange={(x) => update({ ideal: x })} rows={2} /></Field>
          <Toggle checked={!!item.featured} onChange={(x) => update({ featured: x })} label="Featured (dark card)" />
          <StringList items={item.features ?? []} onChange={(f) => update({ features: f })} label="Features" addLabel="Add feature" placeholder="e.g. eBook & paperback formatting" />
        </div>
      )}
    />
  );
}

type Testimonial = { name: string; book: string; quote: string; image?: string };
export function TestimonialsForm({ value, onChange }: { value: Testimonial[]; onChange: (v: Testimonial[]) => void }) {
  return (
    <Repeatable
      items={value ?? []}
      onChange={onChange}
      label="Author testimonials"
      addLabel="Add author"
      add={() => ({ name: "Author name", book: "Book title", quote: "What they said.", image: "" })}
      render={(item, update) => (
        <div className="grid gap-4 md:grid-cols-[180px_1fr]">
          <ImageUpload label="Author photo" value={item.image} onChange={(url) => update({ image: url })} hint="Square photo works best." />
          <div className="grid gap-3">
            <div className="grid gap-3 md:grid-cols-2">
              <Field label="Author name"><TextInput value={item.name} onChange={(x) => update({ name: x })} /></Field>
              <Field label="Book title"><TextInput value={item.book} onChange={(x) => update({ book: x })} /></Field>
            </div>
            <Field label="Quote"><TextArea value={item.quote} onChange={(x) => update({ quote: x })} rows={3} /></Field>
          </div>
        </div>
      )}
    />
  );
}


type Stat = { value: string; label: string };
export function StatsForm({ value, onChange }: { value: Stat[]; onChange: (v: Stat[]) => void }) {
  return (
    <Repeatable
      items={value ?? []}
      onChange={onChange}
      label="Stats"
      addLabel="Add stat"
      add={() => ({ value: "100+", label: "Metric label" })}
      render={(item, update) => (
        <div className="grid gap-3 md:grid-cols-2">
          <Field label="Value"><TextInput value={item.value} onChange={(x) => update({ value: x })} /></Field>
          <Field label="Label"><TextInput value={item.label} onChange={(x) => update({ label: x })} /></Field>
        </div>
      )}
    />
  );
}

type Faq = { q: string; a: string };
export function FaqsForm({ value, onChange }: { value: Faq[]; onChange: (v: Faq[]) => void }) {
  return (
    <Repeatable
      items={value ?? []}
      onChange={onChange}
      label="FAQs"
      addLabel="Add FAQ"
      add={() => ({ q: "New question?", a: "The answer." })}
      render={(item, update) => (
        <div className="grid gap-3">
          <Field label="Question"><TextInput value={item.q} onChange={(x) => update({ q: x })} /></Field>
          <Field label="Answer"><TextArea value={item.a} onChange={(x) => update({ a: x })} rows={3} /></Field>
        </div>
      )}
    />
  );
}

type Cta = { eyebrow: string; title: string; subtitle: string };
export function CtaForm({ value, onChange }: { value: Cta; onChange: (v: Cta) => void }) {
  const v = value ?? ({} as Cta);
  const set = (patch: Partial<Cta>) => onChange({ ...v, ...patch });
  return (
    <div className="grid gap-4">
      <Field label="Eyebrow"><TextInput value={v.eyebrow} onChange={(x) => set({ eyebrow: x })} /></Field>
      <Field label="Title"><TextInput value={v.title} onChange={(x) => set({ title: x })} /></Field>
      <Field label="Subtitle"><TextArea value={v.subtitle} onChange={(x) => set({ subtitle: x })} rows={2} /></Field>
    </div>
  );
}

type Notifications = { recipientEmail: string; subjectPrefix?: string };
export function NotificationsForm({ value, onChange }: { value: Notifications; onChange: (v: Notifications) => void }) {
  const v = value ?? ({ recipientEmail: "", subjectPrefix: "" } as Notifications);
  const set = (patch: Partial<Notifications>) => onChange({ ...v, ...patch });
  return (
    <div className="grid gap-4">
      <Field
        label="Recipient email"
        hint="Every consultation form submission is emailed to this address. Requires the project email domain to be set up."
      >
        <TextInput
          value={v.recipientEmail}
          onChange={(x) => set({ recipientEmail: x })}
          placeholder="you@yourdomain.com"
        />
      </Field>
      <Field label="Subject line prefix" hint="Shown at the start of each notification email subject.">
        <TextInput
          value={v.subjectPrefix ?? ""}
          onChange={(x) => set({ subjectPrefix: x })}
          placeholder="New consultation lead"
        />
      </Field>
    </div>
  );
}
