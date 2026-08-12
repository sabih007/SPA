import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import heroBestseller from "@/assets/hero-bestseller.jpg";
import heroGlobal from "@/assets/hero-global.jpg";
import heroBrand from "@/assets/hero-brand.jpg";
import { useSiteContent } from "@/lib/site-content";

type CMSSlide = {
  eyebrow: string;
  title: string;
  subtitle: string;
  cta: string;
  ctaHref?: string;
  image?: string;
};

const fallbackImages = [heroBestseller, heroGlobal, heroBrand];

export function HeroSlider() {
  const hero = useSiteContent<{ slides: CMSSlide[] }>("hero");
  const slides = (hero?.slides ?? []).map((s, i) => ({
    ...s,
    image: s.image && s.image.length > 0 ? s.image : fallbackImages[i % fallbackImages.length],
    ctaHref: s.ctaHref || "/consultation",
  }));

  const [i, setI] = useState(0);
  useEffect(() => {
    if (slides.length <= 1) return;
    const t = setInterval(() => setI((v) => (v + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, [slides.length]);

  if (slides.length === 0) return null;
  const s = slides[i % slides.length];

  return (
    <section className="relative min-h-[92vh] w-full overflow-hidden bg-ink text-white">
      <AnimatePresence mode="wait">
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
        >
          <img src={s.image} alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(115deg, oklch(0.15 0.01 250 / 0.92) 0%, oklch(0.15 0.01 250 / 0.7) 45%, oklch(0.15 0.01 250 / 0.35) 100%)" }} />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 container-editorial pt-40 pb-24 min-h-[92vh] flex flex-col justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-teal-soft">
              <span className="h-px w-8 bg-teal" /> {s.eyebrow}
            </div>
            <h1 className="mt-6 font-serif text-5xl md:text-6xl lg:text-7xl leading-[1.05] font-medium">
              {s.title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-white/80 leading-relaxed">{s.subtitle}</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href={s.ctaHref}
                className="group inline-flex items-center gap-2 rounded-full bg-teal px-7 py-4 text-sm font-semibold text-white hover:bg-teal-deep transition-colors shadow-teal"
              >
                {s.cta} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>

              <Link
                to="/consultation"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 backdrop-blur px-7 py-4 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
              >
                Book Free Consultation
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setI(idx)}
                aria-label={`Slide ${idx + 1}`}
                className={`h-[3px] transition-all duration-500 ${idx === i ? "w-14 bg-teal" : "w-8 bg-white/30 hover:bg-white/60"}`}
              />
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setI((v) => (v - 1 + slides.length) % slides.length)}
              className="h-11 w-11 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors"
              aria-label="Previous"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={() => setI((v) => (v + 1) % slides.length)}
              className="h-11 w-11 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors"
              aria-label="Next"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
