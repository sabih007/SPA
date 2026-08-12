import { Link } from "@tanstack/react-router";
import { Check, Sparkles } from "lucide-react";
import { PACKAGES as DP, type Pkg, type PkgCategory } from "@/lib/site-data";
import { useSiteContent } from "@/lib/site-content";

export function PackageCards({ category }: { category?: PkgCategory }) {
  const all = (useSiteContent<Pkg[]>("packages") ?? DP) as Pkg[];
  const PACKAGES = category
    ? all.filter((p) => (p.category ?? "publishing") === category)
    : all;
  return (
    <div className={`grid gap-8 ${PACKAGES.length === 1 ? "max-w-md mx-auto" : PACKAGES.length === 2 ? "md:grid-cols-2 max-w-4xl mx-auto" : "lg:grid-cols-3"}`}>
      {PACKAGES.map((p: Pkg) => {
        const savings = p.original - p.price;
        return (
          <div
            key={p.name}
            className={`relative flex flex-col rounded-2xl border p-8 transition-all hover:-translate-y-1 ${
              p.featured
                ? "border-teal bg-ink text-white shadow-teal"
                : "border-border bg-white shadow-sm hover:shadow-elegant"
            }`}
          >
            {p.badge && (
              <div className={`absolute -top-3 left-1/2 -translate-x-1/2 rounded-full px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] ${
                p.featured ? "bg-teal text-white" : "bg-ink text-white"
              }`}>
                {p.featured && <Sparkles className="inline h-3 w-3 mr-1" />} {p.badge}
              </div>
            )}
            <h3 className="font-serif text-2xl font-medium">{p.name}</h3>
            <p className={`mt-2 text-sm ${p.featured ? "text-white/70" : "text-muted-foreground"}`}>
              {p.ideal}
            </p>
            <div className="mt-6 flex items-baseline gap-3">
              <span className="font-serif text-5xl font-semibold">${p.price.toLocaleString()}</span>
              <span className={`line-through text-sm ${p.featured ? "text-white/40" : "text-muted-foreground"}`}>
                ${p.original.toLocaleString()}
              </span>
            </div>
            <div className={`mt-1 text-xs font-semibold ${p.featured ? "text-teal-soft" : "text-teal"}`}>
              Save ${savings.toLocaleString()} · limited launch pricing
            </div>
            <ul className="mt-6 space-y-3 text-sm">
              {p.features.map((f) => (
                <li key={f} className="flex gap-3">
                  <Check className={`h-4 w-4 mt-0.5 shrink-0 ${p.featured ? "text-teal" : "text-teal"}`} />
                  <span className={p.featured ? "text-white/85" : "text-ink-soft"}>{f}</span>
                </li>
              ))}
            </ul>
            <Link
              to="/consultation"
              className={`mt-8 inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition-colors ${
                p.featured
                  ? "bg-teal text-white hover:bg-teal-deep"
                  : "bg-ink text-white hover:bg-teal"
              }`}
            >
              Start Publishing Journey
            </Link>
          </div>
        );
      })}
    </div>
  );
}
