import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { supabase } from "@/integrations/supabase/client";
import * as defaults from "./site-data";

export type SiteContentMap = Record<string, unknown>;

/** Defaults exported for editor + fallback */
export const DEFAULT_CONTENT: SiteContentMap = {
  brand: defaults.BRAND,
  nav: defaults.NAV,
  services: defaults.SERVICES,
  journey: defaults.JOURNEY,
  packages: defaults.PACKAGES,
  testimonials: defaults.TESTIMONIALS,
  videoReviews: defaults.VIDEO_REVIEWS,
  stats: defaults.STATS,
  faqs: defaults.FAQS,
  hero: {
    slides: [
      { eyebrow: "Bestseller Program", title: "Turn Your Book Into A Global Bestseller", subtitle: "Professional publishing, distribution and marketing built to help authors reach worldwide audiences and climb category charts.", cta: "Explore Bestseller Plans", ctaHref: "/publishing-packages", image: "" },
      { eyebrow: "Global Publishing", title: "Publish Your Book Across Global Platforms", subtitle: "From manuscript to marketplace — editing, formatting, publishing and worldwide distribution to 40,000+ retailers.", cta: "Publish Globally", ctaHref: "/global-book-distribution", image: "" },
      { eyebrow: "Author Growth", title: "Build Your Author Brand Beyond The Book", subtitle: "Strategic marketing, SEO, blogs, press releases and promotional campaigns to grow a loyal readership.", cta: "Grow My Author Brand", ctaHref: "/book-marketing-services", image: "" },
    ],
  },

  cta: {
    eyebrow: "Start your journey",
    title: "Your story deserves a global audience.",
    subtitle: "Speak with a senior publishing consultant. Free, no obligation.",
  },

  notifications: {
    recipientEmail: "selfpublicationagency@gmail.com",
    subjectPrefix: "New consultation lead",
  },
};

const SiteContentCtx = createContext<SiteContentMap>(DEFAULT_CONTENT);

export function SiteContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<SiteContentMap>(DEFAULT_CONTENT);

  useEffect(() => {
    let cancelled = false;
    supabase
      .from("site_content")
      .select("key, value")
      .then(({ data }) => {
        if (cancelled || !data) return;
        const merged = { ...DEFAULT_CONTENT };
        for (const row of data) merged[row.key] = row.value;
        setContent(merged);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return <SiteContentCtx.Provider value={content}>{children}</SiteContentCtx.Provider>;
}

export function useSiteContent<T = unknown>(key: string): T {
  const map = useContext(SiteContentCtx);
  return (map[key] ?? DEFAULT_CONTENT[key]) as T;
}
