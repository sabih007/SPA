import { Link } from "@tanstack/react-router";
import { NAV, BRAND } from "@/lib/site-data";
import { Logo } from "./Logo";
import { Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="container-editorial py-16 grid gap-12 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo invert />
          <p className="mt-5 text-sm text-white/70 leading-relaxed">
            A global publishing partner for authors. Editing, design, publishing, distribution and marketing under one editorial roof.
          </p>
          <div className="mt-6 space-y-2 text-sm text-white/70">
            <a href={`mailto:${BRAND.email}`} className="flex items-center gap-2 hover:text-teal"><Mail className="h-4 w-4 text-teal" /> {BRAND.email}</a>
            <a href={`tel:${BRAND.phone.replace(/\D/g, "")}`} className="flex items-center gap-2 hover:text-teal"><Phone className="h-4 w-4 text-teal" /> {BRAND.phone}</a>
            <div className="flex items-start gap-2"><MapPin className="h-4 w-4 shrink-0 text-teal mt-0.5" /> {BRAND.address}</div>
          </div>
        </div>
        <div>
          <div className="text-xs font-semibold uppercase tracking-[0.25em] text-teal-soft">Services</div>
          <ul className="mt-5 space-y-3 text-sm text-white/80">
            {NAV.slice(1, 7).map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="hover:text-teal">{n.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="text-xs font-semibold uppercase tracking-[0.25em] text-teal-soft">Company</div>
          <ul className="mt-5 space-y-3 text-sm text-white/80">
            <li><Link to="/publishing-packages" className="hover:text-teal">Packages</Link></li>
            <li><Link to="/publishing-blog" className="hover:text-teal">Blog & Resources</Link></li>
            <li><Link to="/consultation" className="hover:text-teal">Free Consultation</Link></li>
            <li><Link to="/admin" className="hover:text-teal">Admin</Link></li>
          </ul>
        </div>
        <div>
          <div className="text-xs font-semibold uppercase tracking-[0.25em] text-teal-soft">Newsletter</div>
          <p className="mt-5 text-sm text-white/70">Publishing insights, market trends and author interviews. Monthly, never spammy.</p>
          <form onSubmit={(e) => e.preventDefault()} className="mt-4 flex gap-2">
            <input
              type="email"
              placeholder="you@example.com"
              className="flex-1 rounded-full bg-white/10 border border-white/15 px-4 py-2 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-teal"
            />
            <button className="rounded-full bg-teal px-4 py-2 text-sm font-semibold text-white hover:bg-teal-deep transition-colors">
              Join
            </button>
          </form>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-editorial py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-white/50">
          <div>© {new Date().getFullYear()} {BRAND.name}. All rights reserved.</div>
          <div>Authors keep 100% of royalties and rights.</div>
        </div>
      </div>
    </footer>
  );
}
