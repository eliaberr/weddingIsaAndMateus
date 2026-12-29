"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ASSETS } from "@/data/weddingData";

const SPLASH_SESSION_KEY = "wedding_isa_matheus_intro_seen";

export default function IntroSplash({
  children,
}: {
  children: React.ReactNode;
}) {
  const [showSplash, setShowSplash] = useState(false);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(SPLASH_SESSION_KEY)) return;
      window.sessionStorage.setItem(SPLASH_SESSION_KEY, "1");
    } catch {
      // Proceed smoothly if sessionStorage is unavailable
    }

    setShowSplash(true);
    const timer = window.setTimeout(() => {
      setShowSplash(false);
    }, 1050);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="relative">
      <AnimatePresence>
        {showSplash && (
          <motion.div
            key="intro-splash"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-[#FAF8F5] pointer-events-none"
            aria-hidden="true"
          >
            <motion.img
              src={ASSETS.logoBrown}
              alt=""
              initial={{ opacity: 0, scale: 0.92, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.04 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="w-36 sm:w-44 h-auto object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {children}
    </div>
  );
}
