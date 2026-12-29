"use client";

import { motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { ASSETS, WEDDING_INFO } from "@/data/weddingData";

export default function WelcomeHero() {
  const scrollToNext = () => {
    const el = document.getElementById("countdown");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="inicio"
      className="relative h-screen min-h-[600px] w-full overflow-hidden bg-[#2D261F]"
      aria-label={`Capa do casamento de ${WEDDING_INFO.coupleTitle}`}
    >
      <motion.img
        src={ASSETS.heroWelcome}
        alt="Silhueta romântica de Izabelly e Matheus diante do pôr do sol dourado"
        initial={{ scale: 1.07, opacity: 0.85 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* Light, clean gradient solely for text legibility at top and bottom */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/45 pointer-events-none"
        aria-hidden="true"
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.0, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-x-0 bottom-20 sm:bottom-24 px-5 text-center text-white flex flex-col items-center"
      >
        <h1 className="font-avoda text-5xl sm:text-7xl md:text-8xl lg:text-[6.5rem] leading-[1.05] text-white drop-shadow-[0_3px_14px_rgba(0,0,0,0.3)]">
          {WEDDING_INFO.coupleTitle}
        </h1>
        <p className="mt-2 sm:mt-3 text-base sm:text-xl md:text-2xl font-light tracking-[0.28em] text-white/95 drop-shadow-[0_2px_8px_rgba(0,0,0,0.35)]">
          16 / 11 / 25
        </p>
      </motion.div>

      <motion.button
        type="button"
        onClick={scrollToNext}
        aria-label="Rolar para a contagem"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 6, 0] }}
        transition={{
          opacity: { duration: 0.8, delay: 0.9 },
          y: { duration: 2.2, repeat: Infinity, ease: "easeInOut" },
        }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/80 hover:text-white transition-colors cursor-pointer"
      >
        <ChevronDown className="w-6 h-6" strokeWidth={1.5} aria-hidden="true" />
      </motion.button>
    </section>
  );
}
