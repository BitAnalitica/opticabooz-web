"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { WhatsAppIcon } from "./Icons";
import { WA } from "@/lib/site";

export default function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("inicio");
    if (!hero || !("IntersectionObserver" in window)) {
      const onScroll = () => setVisible(window.scrollY > 500);
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => window.removeEventListener("scroll", onScroll);
    }
    const io = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting && entry.boundingClientRect.top < 0),
      { threshold: 0 },
    );
    io.observe(hero);
    return () => io.disconnect();
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <m.a
          href={WA.general}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Escribir a Óptica Booz por WhatsApp"
          initial={{ opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.9 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 inline-flex h-14 min-w-14 items-center justify-center gap-2 rounded-full bg-[#1f7a4d] px-4 text-white shadow-[0_12px_30px_-8px_rgba(18,38,58,0.45)] ring-2 ring-white/80 transition-colors hover:bg-[#196640] md:bottom-6 md:right-6 md:px-5"
        >
          <WhatsAppIcon className="h-7 w-7" />
          <span className="hidden text-sm font-semibold md:inline">WhatsApp</span>
        </m.a>
      )}
    </AnimatePresence>
  );
}
