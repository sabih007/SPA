import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import logoSrc from "@/assets/logo.png";

export function CinematicLoader() {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (sessionStorage.getItem("spa-loaded") === "1") {
      setVisible(false);
      return;
    }
    const t = setTimeout(() => {
      setVisible(false);
      sessionStorage.setItem("spa-loaded", "1");
    }, 2400);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: "easeInOut" } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink"
        >
          <div className="absolute inset-0 opacity-40" style={{ background: "radial-gradient(circle at 50% 50%, color-mix(in oklab, var(--brand-teal) 40%, transparent), transparent 60%)" }} />
          <motion.div
            initial={{ scale: 0.6, opacity: 0, rotate: -20 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <img
              src={logoSrc}
              alt=""
              width={120}
              height={120}
              className="h-28 w-28 object-contain drop-shadow-[0_0_40px_rgba(20,184,166,0.6)]"
              style={{ filter: "brightness(0) invert(1)" }}
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="mt-8 text-center"
          >
            <div className="font-serif text-2xl text-white">Self Publication Agency</div>
            <div className="mt-2 text-[11px] uppercase tracking-[0.4em] text-teal-soft">Publishing · Editing · Distribution</div>
          </motion.div>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: 240 }}
            transition={{ delay: 0.4, duration: 1.6, ease: "easeInOut" }}
            className="mt-10 h-[2px] rounded-full bg-gradient-to-r from-transparent via-teal to-transparent"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
