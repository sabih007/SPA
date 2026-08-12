import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ChevronLeft, ChevronRight } from "lucide-react";
import { z } from "zod";
import { SiteLayout } from "@/components/site/SiteLayout";
import { toast } from "sonner";
import { useSiteContent } from "@/lib/site-content";

export const Route = createFileRoute("/consultation")({
  head: () => ({
    meta: [
      { title: "Free Publishing Consultation | Self Publication Agency" },
      { name: "description", content: "Book a free 30-minute publishing consultation with a senior editor. Personalised plan for your book — no obligation." },
      { property: "og:title", content: "Free Publishing Consultation" },
      { property: "og:url", content: "/consultation" },
    ],
    links: [{ rel: "canonical", href: "/consultation" }],
  }),
  component: ConsultationPage,
});

const genres = ["Fiction", "Non-fiction", "Children's Book", "Biography / Memoir", "Business / Self-Help", "Poetry", "Academic", "Other"];
const stages = ["Finished manuscript", "Need editing", "Need publishing", "Need marketing", "Just an idea"];
const goalOptions = ["Publish professionally", "Become a bestseller", "Increase book sales", "Build my author brand"];
const budgets = ["Under $1,500", "$1,500 – $3,000", "$3,000 – $6,000", "$6,000 – $10,000", "$10,000+", "Not sure yet"];
const timelines = ["ASAP (within 1 month)", "1 – 3 months", "3 – 6 months", "6+ months", "Flexible"];
const wordCounts = ["Under 20,000", "20,000 – 50,000", "50,000 – 80,000", "80,000 – 120,000", "120,000+"];

const schema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
  country: z.string().trim().min(2).max(80),
  bookTitle: z.string().trim().max(200).optional().or(z.literal("")),
  genre: z.string().min(1),
  wordCount: z.string().optional().or(z.literal("")),
  manuscriptStatus: z.string().min(1),
  goals: z.array(z.string()).min(1),
  budget: z.string().optional().or(z.literal("")),
  timeline: z.string().optional().or(z.literal("")),
  packageInterest: z.string().optional().or(z.literal("")),
  message: z.string().trim().max(2000).optional().or(z.literal("")),
});

type Lead = z.infer<typeof schema>;

function saveLead(lead: Lead) {
  if (typeof window === "undefined") return;
  const raw = localStorage.getItem("spa_leads");
  const list: (Lead & { at: string })[] = raw ? JSON.parse(raw) : [];
  list.unshift({ ...lead, at: new Date().toISOString() });
  localStorage.setItem("spa_leads", JSON.stringify(list.slice(0, 200)));
}

function ConsultationPage() {
  const packages = useSiteContent<Array<{ name: string }>>("packages") ?? [];
  const packageOptions = ["Not sure — recommend one", ...packages.map((p) => p.name)];

  const [step, setStep] = useState(0);
  const [data, setData] = useState<Partial<Lead>>({ goals: [] });
  const [done, setDone] = useState(false);

  const total = 5;
  const canNext = () => {
    if (step === 0) return !!data.genre && !!data.manuscriptStatus;
    if (step === 1) return (data.goals?.length ?? 0) > 0;
    if (step === 2) return true; // budget/timeline/package optional
    if (step === 3) return !!data.name && !!data.email && !!data.country;
    if (step === 4) return true;
    return false;
  };

  const submit = async () => {
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      toast.error("Please complete all required fields correctly.");
      return;
    }
    saveLead(parsed.data);
    try {
      const { submitLead } = await import("@/lib/cms.functions");
      await submitLead({
        data: {
          name: parsed.data.name,
          email: parsed.data.email,
          phone: parsed.data.phone,
          country: parsed.data.country,
          book_title: parsed.data.bookTitle,
          genre: parsed.data.genre,
          word_count: parsed.data.wordCount,
          manuscript_status: parsed.data.manuscriptStatus,
          goals: parsed.data.goals?.join(", "),
          budget: parsed.data.budget,
          timeline: parsed.data.timeline,
          package_interest: parsed.data.packageInterest,
          message: parsed.data.message,
          source: "consultation",
        },
      });
    } catch (e) {
      console.error(e);
    }
    setDone(true);
    toast.success("Consultation request received. We'll be in touch within 24 hours.");
  };

  const toggleGoal = (g: string) => {
    const cur = new Set(data.goals ?? []);
    if (cur.has(g)) cur.delete(g);
    else cur.add(g);
    setData({ ...data, goals: [...cur] });
  };

  return (
    <SiteLayout>
      <section className="bg-ink text-white pt-32 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-30" style={{ background: "radial-gradient(circle at 20% 60%, color-mix(in oklab, var(--brand-teal) 60%, transparent), transparent 55%)" }} />
        <div className="container-editorial relative max-w-3xl">
          <div className="eyebrow text-teal-soft"><span className="h-px w-6 bg-current inline-block" /> Free Consultation</div>
          <h1 className="mt-5 font-serif text-5xl md:text-6xl leading-tight">Let's build your publishing plan</h1>
          <p className="mt-5 text-lg text-white/75">A few quick questions so we can tailor your plan. A senior publishing consultant follows up within 24 hours.</p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-cream">
        <div className="container-editorial max-w-3xl">
          {done ? (
            <div className="rounded-3xl bg-white border border-border p-12 text-center shadow-elegant">
              <div className="mx-auto h-16 w-16 rounded-full bg-teal-soft text-teal flex items-center justify-center">
                <Check className="h-8 w-8" />
              </div>
              <h2 className="mt-6 font-serif text-3xl">Thank you, {data.name?.split(" ")[0]}</h2>
              <p className="mt-3 text-muted-foreground">Your consultation request is on its way to our editorial team. Expect a reply within 24 business hours.</p>
            </div>
          ) : (
            <div className="rounded-3xl bg-white border border-border p-8 md:p-12 shadow-elegant">
              <div className="flex items-center justify-between mb-8">
                <div className="text-xs font-semibold uppercase tracking-[0.25em] text-teal">Step {step + 1} of {total}</div>
                <div className="flex gap-1.5">
                  {Array.from({ length: total }).map((_, i) => (
                    <div key={i} className={`h-1 w-10 rounded-full ${i <= step ? "bg-teal" : "bg-border"}`} />
                  ))}
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.25 }}
                >
                  {step === 0 && (
                    <Step title="Tell us about your book">
                      <div className="grid gap-4">
                        <Field label="Book title (optional)" value={data.bookTitle} onChange={(v) => setData({ ...data, bookTitle: v })} placeholder="Working title of your book" />
                        <Select label="Genre" value={data.genre} onChange={(v) => setData({ ...data, genre: v })} options={genres} placeholder="Select a genre" />
                        <Select label="Approximate word count" value={data.wordCount} onChange={(v) => setData({ ...data, wordCount: v })} options={wordCounts} placeholder="Select word count" />
                        <Select label="Manuscript status" value={data.manuscriptStatus} onChange={(v) => setData({ ...data, manuscriptStatus: v })} options={stages} placeholder="Where are you in the process?" />
                      </div>
                    </Step>
                  )}
                  {step === 1 && (
                    <Step title="What are your publishing goals?" subtitle="Choose all that apply.">
                      <div className="grid gap-3 md:grid-cols-2">
                        {goalOptions.map((t) => (
                          <Option key={t} label={t} selected={data.goals?.includes(t) ?? false} onClick={() => toggleGoal(t)} multi />
                        ))}
                      </div>
                    </Step>
                  )}
                  {step === 2 && (
                    <Step title="Budget, timeline & package" subtitle="Optional — helps us tailor recommendations.">
                      <div className="grid gap-4">
                        <Select label="Budget" value={data.budget} onChange={(v) => setData({ ...data, budget: v })} options={budgets} placeholder="Select a budget range" />
                        <Select label="Timeline" value={data.timeline} onChange={(v) => setData({ ...data, timeline: v })} options={timelines} placeholder="When do you want to publish?" />
                        <Select label="Package of interest" value={data.packageInterest} onChange={(v) => setData({ ...data, packageInterest: v })} options={packageOptions} placeholder="Select a package" />
                      </div>
                    </Step>
                  )}
                  {step === 3 && (
                    <Step title="Where should we send your publishing plan?">
                      <div className="grid gap-4 md:grid-cols-2">
                        <Field label="Full name" value={data.name} onChange={(v) => setData({ ...data, name: v })} placeholder="Jane Author" />
                        <Field label="Email" value={data.email} onChange={(v) => setData({ ...data, email: v })} placeholder="jane@example.com" type="email" />
                        <Field label="Phone (optional)" value={data.phone} onChange={(v) => setData({ ...data, phone: v })} placeholder="+1 555 000 0000" />
                        <Field label="Country" value={data.country} onChange={(v) => setData({ ...data, country: v })} placeholder="United States" />
                      </div>
                    </Step>
                  )}
                  {step === 4 && (
                    <Step title="Anything else we should know?" subtitle="Optional — share context, questions, or specific requests.">
                      <TextArea value={data.message} onChange={(v) => setData({ ...data, message: v })} placeholder="Tell us more about your project, audience, or any specific requirements..." />
                    </Step>
                  )}
                </motion.div>
              </AnimatePresence>

              <div className="mt-10 flex items-center justify-between">
                <button
                  disabled={step === 0}
                  onClick={() => setStep((s) => Math.max(0, s - 1))}
                  className="inline-flex items-center gap-2 rounded-full border border-input px-5 py-3 text-sm font-semibold disabled:opacity-40 hover:bg-accent"
                >
                  <ChevronLeft className="h-4 w-4" /> Back
                </button>
                {step < total - 1 ? (
                  <button
                    disabled={!canNext()}
                    onClick={() => setStep((s) => s + 1)}
                    className="inline-flex items-center gap-2 rounded-full bg-teal px-6 py-3 text-sm font-semibold text-white hover:bg-teal-deep disabled:opacity-40"
                  >
                    Continue <ChevronRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    disabled={!canNext()}
                    onClick={submit}
                    className="inline-flex items-center gap-2 rounded-full bg-teal px-6 py-3 text-sm font-semibold text-white hover:bg-teal-deep disabled:opacity-40"
                  >
                    Submit Request
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </section>
    </SiteLayout>
  );
}

function Step({ title, subtitle, children }: { title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="font-serif text-2xl md:text-3xl text-ink">{title}</h2>
      {subtitle && <p className="mt-2 text-sm text-muted-foreground">{subtitle}</p>}
      <div className="mt-8">{children}</div>
    </div>
  );
}

function Option({ label, selected, onClick, multi = false }: { label: string; selected: boolean; onClick: () => void; multi?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`text-left rounded-xl border-2 px-5 py-4 text-sm font-medium transition-all ${
        selected ? "border-teal bg-teal-soft text-teal-deep" : "border-border bg-white hover:border-teal/50"
      }`}
    >
      <div className="flex items-center justify-between">
        <span>{label}</span>
        <span className={`h-5 w-5 rounded-${multi ? "md" : "full"} border-2 flex items-center justify-center ${selected ? "border-teal bg-teal" : "border-input"}`}>
          {selected && <Check className="h-3 w-3 text-white" />}
        </span>
      </div>
    </button>
  );
}

function Field({ label, value, onChange, placeholder, type = "text" }: { label: string; value?: string; onChange: (v: string) => void; placeholder?: string; type?: string }) {
  return (
    <label className="block">
      <span className="text-xs font-semibold uppercase tracking-widest text-ink-soft">{label}</span>
      <input
        type={type}
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="mt-2 w-full rounded-xl border border-input bg-white px-4 py-3 text-sm focus:outline-none focus:border-teal"
      />
    </label>
  );
}

function Select({ label, value, onChange, options, placeholder }: { label: string; value?: string; onChange: (v: string) => void; options: string[]; placeholder?: string }) {
  return (
    <label className="block">
      <span className="text-xs font-semibold uppercase tracking-widest text-ink-soft">{label}</span>
      <select
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 w-full rounded-xl border border-input bg-white px-4 py-3 text-sm focus:outline-none focus:border-teal"
      >
        <option value="" disabled>{placeholder ?? "Select..."}</option>
        {options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
    </label>
  );
}

function TextArea({ value, onChange, placeholder }: { value?: string; onChange: (v: string) => void; placeholder?: string }) {
  return (
    <textarea
      value={value ?? ""}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      rows={6}
      className="w-full rounded-xl border border-input bg-white px-4 py-3 text-sm focus:outline-none focus:border-teal resize-none"
    />
  );
}
