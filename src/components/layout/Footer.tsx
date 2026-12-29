"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { WEDDING_INFO } from "@/data/weddingData";

export default function Footer() {
  return (
    <footer className="overflow-hidden bg-[#7C5A42] text-white">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-[1140px] mx-auto px-5 md:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left"
      >
        <p className="text-sm text-white/95">
          Desenvolvido por{" "}
          <a
            href={WEDDING_INFO.developer.url}
            target="_blank"
            rel="noopener noreferrer"
            className="relative font-medium after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:bg-white after:transition-all after:duration-300 hover:after:w-full"
          >
            {WEDDING_INFO.developer.name}
          </a>
        </p>

        <nav
          aria-label="Links do rodapé"
          className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs uppercase tracking-[0.08em] text-white/85"
        >
          <Link href="/giftList" className="hover:text-white transition-colors">
            Lista de Presentes
          </Link>
          <Link href="/wacthGift" className="hover:text-white transition-colors">
            Painel de Presentes
          </Link>
        </nav>
      </motion.div>
    </footer>
  );
}
