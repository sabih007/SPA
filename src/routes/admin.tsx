import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { DEFAULT_CONTENT } from "@/lib/site-content";
import { listLeads, saveContent, deleteLead } from "@/lib/cms.functions";
import { toast } from "sonner";
import {
  LogOut, Save, Loader2, Trash2, ExternalLink, RefreshCw,
  LayoutTemplate, Type, Image as ImageIcon, Sparkles, Wrench, Milestone,
  Package, MessagesSquare, BarChart3, HelpCircle, Megaphone, ChevronDown,
  Users, FileEdit, Mail, Video,
} from "lucide-react";
import { BrandForm, NavForm, HeroForm, ServicesForm, JourneyForm, PackagesForm, TestimonialsForm, VideoReviewsForm, StatsForm, FaqsForm, CtaForm, NotificationsForm } from "@/components/admin/section-forms";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "CMS Dashboard | Self Publication Agency" }] }),
  component: AdminPage,
});

type Lead = Record<string, any>;

type SectionDef = {
  key: string;
  label: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  render: (value: any, onChange: (v: any) => void) => React.ReactNode;
};

const SECTIONS: SectionDef[] = [
  { key: "brand", label: "Brand", description: "Business name, contact details, tagline.", icon: Type, render: (v, o) => <BrandForm value={v} onChange={o} /> },
  { key: "nav", label: "Navigation", description: "Header & footer menu links.", icon: LayoutTemplate, render: (v, o) => <NavForm value={v} onChange={o} /> },
  { key: "hero", label: "Hero slider", description: "Homepage hero slides — eyebrow, title, CTA, image.", icon: ImageIcon, render: (v, o) => <HeroForm value={v} onChange={o} /> },
  { key: "services", label: "Services", description: "Service cards shown on the homepage.", icon: Wrench, render: (v, o) => <ServicesForm value={v} onChange={o} /> },
  { key: "journey", label: "Author journey", description: "The 6-step author process timeline.", icon: Milestone, render: (v, o) => <JourneyForm value={v} onChange={o} /> },
  { key: "packages", label: "Packages", description: "Pricing tiers with features & badges.", icon: Package, render: (v, o) => <PackagesForm value={v} onChange={o} /> },
  { key: "testimonials", label: "Testimonials", description: "Author quotes displayed on the homepage.", icon: MessagesSquare, render: (v, o) => <TestimonialsForm value={v} onChange={o} /> },
  { key: "videoReviews", label: "Video reviews", description: "Video testimonials from clients (YouTube, Vimeo or MP4).", icon: Video, render: (v, o) => <VideoReviewsForm value={v} onChange={o} /> },
  { key: "stats", label: "Stats", description: "Number strip (books published, bestsellers, etc.).", icon: BarChart3, render: (v, o) => <StatsForm value={v} onChange={o} /> },
  { key: "faqs", label: "FAQs", description: "Frequently asked questions.", icon: HelpCircle, render: (v, o) => <FaqsForm value={v} onChange={o} /> },
  { key: "cta", label: "Final CTA", description: "Bottom call-to-action banner.", icon: Megaphone, render: (v, o) => <CtaForm value={v} onChange={o} /> },
  { key: "notifications", label: "Form notifications", description: "Where consultation form submissions are emailed.", icon: Mail, render: (v, o) => <NotificationsForm value={v} onChange={o} /> },
];

const GROUPS = [
  { label: "Global", keys: ["brand", "nav", "notifications"] },
  { label: "Home page", keys: ["hero", "services", "journey", "packages", "testimonials", "videoReviews", "stats", "faqs", "cta"] },
];

function AdminPage() {
  const nav = useNavigate();
  const [ready, setReady] = useState(false);
  const [view, setView] = useState<"content" | "leads">("content");
  const [selected, setSelected] = useState<string>("brand");
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({ Global: true, "Home page": true });

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (!data.session) nav({ to: "/auth" });
      else setReady(true);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => { if (!s) nav({ to: "/auth" }); });
    return () => sub.subscription.unsubscribe();
  }, [nav]);

  const signOut = async () => { await supabase.auth.signOut(); nav({ to: "/auth" }); };

  if (!ready) {
    return <div className="grid min-h-screen place-items-center bg-cream"><Loader2 className="h-6 w-6 animate-spin text-teal" /></div>;
  }

  const currentSection = SECTIONS.find((s) => s.key === selected) ?? SECTIONS[0];

  return (
    <div className="flex min-h-screen bg-cream">
      {/* Sidebar */}
      <aside className="flex w-72 shrink-0 flex-col border-r border-ink/10 bg-ink text-white">
        <div className="border-b border-white/10 px-6 py-5">
          <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-teal-soft">Content</div>
          <div className="mt-1 font-serif text-xl">CMS Dashboard</div>
        </div>
        <nav className="flex-1 overflow-y-auto px-3 py-4">
          <button
            onClick={() => setView("leads")}
            className={`mb-3 flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
              view === "leads" ? "bg-teal text-white" : "text-white/70 hover:bg-white/5 hover:text-white"
            }`}
          >
            <Users className="h-4 w-4" /> Consultation leads
          </button>
          {GROUPS.map((g) => (
            <div key={g.label} className="mb-1">
              <button
                onClick={() => setOpenGroups((o) => ({ ...o, [g.label]: !o[g.label] }))}
                className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/50 hover:text-white"
              >
                {g.label}
                <ChevronDown className={`h-3.5 w-3.5 transition-transform ${openGroups[g.label] ? "" : "-rotate-90"}`} />
              </button>
              {openGroups[g.label] && (
                <div className="mb-2 space-y-0.5">
                  {g.keys.map((k) => {
                    const s = SECTIONS.find((x) => x.key === k)!;
                    const active = view === "content" && selected === k;
                    const Icon = s.icon;
                    return (
                      <button
                        key={k}
                        onClick={() => { setSelected(k); setView("content"); }}
                        className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${
                          active ? "bg-teal/20 text-white ring-1 ring-teal/40" : "text-white/70 hover:bg-white/5 hover:text-white"
                        }`}
                      >
                        <Icon className={`h-4 w-4 ${active ? "text-teal-soft" : ""}`} />
                        <span className="flex-1 text-left">{s.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          ))}
        </nav>
        <div className="border-t border-white/10 p-4">
          <div className="rounded-xl bg-white/5 p-4">
            <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-teal-soft">Website</div>
            <div className="mt-1 font-serif text-base">Live site</div>
            <Link to="/" className="mt-2 inline-flex items-center gap-1 text-xs text-white/70 hover:text-teal-soft">
              View website <ExternalLink className="h-3 w-3" />
            </Link>
          </div>
          <button onClick={signOut} className="mt-3 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs text-white/60 hover:bg-white/5 hover:text-white">
            <LogOut className="h-3.5 w-3.5" /> Sign out
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 overflow-x-hidden">
        {view === "content" ? (
          <ContentSection key={currentSection.key} section={currentSection} />
        ) : (
          <LeadsView />
        )}

      </main>
    </div>
  );
}

function ContentSection({ section }: { section: SectionDef }) {
  const [remoteValue, setRemoteValue] = useState<any>(undefined);
  const [value, setValue] = useState<any>(undefined);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setLoading(true);
    supabase
      .from("site_content")
      .select("value")
      .eq("key", section.key)
      .maybeSingle()
      .then(({ data }) => {
        const v = data?.value ?? (DEFAULT_CONTENT as any)[section.key];
        setRemoteValue(v);
        setValue(structuredClone(v));
        setLoading(false);
      });
  }, [section.key]);

  const dirty = useMemo(() => JSON.stringify(value) !== JSON.stringify(remoteValue), [value, remoteValue]);

  const save = async () => {
    setSaving(true);
    try {
      await saveContent({ data: { key: section.key, value } });
      setRemoteValue(structuredClone(value));
      toast.success(`${section.label} saved`);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Save failed");
    } finally {
      setSaving(false);
    }
  };

  const reset = () => {
    if (!confirm("Discard unsaved changes for this section?")) return;
    setValue(structuredClone(remoteValue));
  };

  const resetDefault = () => {
    if (!confirm("Restore original default content? (Not saved until you press Save.)")) return;
    setValue(structuredClone((DEFAULT_CONTENT as any)[section.key]));
  };

  return (
    <div>
      {/* Section header */}
      <header className="sticky top-0 z-10 border-b border-ink/10 bg-cream/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-start justify-between gap-6 px-8 py-6">
          <div>
            <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-teal">Home page section</div>
            <h1 className="mt-1 font-serif text-3xl text-ink">{section.label}</h1>
            <p className="mt-1 max-w-xl text-sm text-muted-foreground">{section.description}</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={resetDefault}
              className="flex items-center gap-1.5 rounded-full border border-ink/15 bg-white px-3.5 py-2 text-xs font-semibold text-ink-soft hover:border-ink/30"
              title="Restore original defaults"
            >
              <RefreshCw className="h-3.5 w-3.5" /> Defaults
            </button>
            <button
              onClick={reset}
              disabled={!dirty}
              className="rounded-full border border-ink/15 bg-white px-3.5 py-2 text-xs font-semibold text-ink-soft hover:border-ink/30 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Discard
            </button>
            <button
              onClick={save}
              disabled={!dirty || saving}
              className="flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-white hover:bg-teal disabled:cursor-not-allowed disabled:opacity-50"
            >
              {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
              Save changes
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-8 py-8">
        {loading || value === undefined ? (
          <div className="grid place-items-center py-24"><Loader2 className="h-6 w-6 animate-spin text-teal" /></div>
        ) : (
          <div className="rounded-2xl border border-ink/10 bg-white p-6 shadow-sm md:p-8">
            <div className="mb-6 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-teal">
              <FileEdit className="h-3.5 w-3.5" /> Edit {section.label.toLowerCase()}
            </div>
            {section.render(value, setValue)}
          </div>
        )}
      </div>
    </div>
  );
}

function LeadsView() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Lead | null>(null);

  const load = () => {
    setLoading(true);
    listLeads({ data: undefined })
      .then((rows) => setLeads(rows as Lead[]))
      .catch((e) => toast.error(e.message))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const remove = async (id: string) => {
    if (!confirm("Delete this lead?")) return;
    await deleteLead({ data: { id } });
    toast.success("Deleted");
    if (selected?.id === id) setSelected(null);
    load();
  };

  return (
    <div>
      <header className="sticky top-0 z-10 border-b border-ink/10 bg-cream/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-8 py-6">
          <div>
            <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-teal">CRM</div>
            <h1 className="mt-1 font-serif text-3xl text-ink">Consultation leads</h1>
            <p className="mt-1 text-sm text-muted-foreground">{leads.length} total submissions</p>
          </div>
          <button onClick={load} className="flex items-center gap-1.5 rounded-full border border-ink/15 bg-white px-3.5 py-2 text-xs font-semibold text-ink-soft hover:border-ink/30">
            <RefreshCw className="h-3.5 w-3.5" /> Refresh
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-8 py-8">
        {loading ? (
          <div className="grid place-items-center py-24"><Loader2 className="h-6 w-6 animate-spin text-teal" /></div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
            <div className="overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-sm">
              {leads.length === 0 ? (
                <div className="p-16 text-center text-sm text-muted-foreground">No leads yet.</div>
              ) : (
                <table className="w-full text-sm">
                  <thead className="border-b bg-slate-50 text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                    <tr>
                      <th className="px-4 py-3 text-left">Name</th>
                      <th className="px-4 py-3 text-left">Email</th>
                      <th className="px-4 py-3 text-left">Book</th>
                      <th className="px-4 py-3 text-left">When</th>
                      <th />
                    </tr>
                  </thead>
                  <tbody>
                    {leads.map((l) => (
                      <tr key={l.id} className={`cursor-pointer border-t hover:bg-slate-50 ${selected?.id === l.id ? "bg-teal/5" : ""}`} onClick={() => setSelected(l)}>
                        <td className="px-4 py-3 font-medium text-ink">{l.name}</td>
                        <td className="px-4 py-3 text-muted-foreground">{l.email}</td>
                        <td className="px-4 py-3">{l.book_title ?? "—"}</td>
                        <td className="px-4 py-3 text-xs text-muted-foreground">{new Date(l.created_at).toLocaleString()}</td>
                        <td className="px-4 py-3 text-right">
                          <button onClick={(e) => { e.stopPropagation(); remove(l.id); }} className="rounded-md p-1.5 text-red-500 hover:bg-red-50">
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
            <aside className="rounded-2xl border border-ink/10 bg-white p-6 shadow-sm">
              {selected ? (
                <>
                  <h3 className="mb-4 font-serif text-lg text-ink">Lead details</h3>
                  <dl className="space-y-3 text-sm">
                    {Object.entries(selected).map(([k, v]) => (
                      <div key={k}>
                        <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">{k}</dt>
                        <dd className="mt-0.5 break-words text-ink">
                          {v == null ? "—" : typeof v === "object" ? <pre className="whitespace-pre-wrap text-xs">{JSON.stringify(v, null, 2)}</pre> : String(v)}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </>
              ) : (
                <p className="text-sm text-muted-foreground">Select a lead to view details.</p>
              )}
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
