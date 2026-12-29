"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { ASSETS, WEDDING_INFO } from "@/data/weddingData";

const SECTION_LINKS = [
  { id: "inicio", label: "Home" },
  { id: "nossaHistoria", label: "Nossa História" },
  { id: "informacoes", label: "Informações" },
  { id: "confirmarPresenca", label: "Confirmar Presença" },
];

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const isHeroRoute = pathname === "/" || pathname === "/giftList";
  const useLightHeader = scrolled || !isHeroRoute || menuOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 56);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const handleSectionClick = (sectionId: string) => {
    setMenuOpen(false);
    if (pathname !== "/") {
      router.push(sectionId === "inicio" ? "/" : `/#${sectionId}`);
      return;
    }
    if (sectionId === "inicio") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 h-20 transition-colors duration-300 ${
        useLightHeader ? "text-[var(--ink-primary)]" : "text-white"
      }`}
    >
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{ opacity: useLightHeader ? 1 : 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 bg-[#FAF8F5]/92 backdrop-blur-md border-b border-[var(--border-subtle)] shadow-[0_2px_12px_rgba(49,45,36,0.05)] pointer-events-none"
      />

      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-[1140px] mx-auto px-5 md:px-8 h-full flex items-center justify-between gap-4"
      >
        <button
          type="button"
          onClick={() => handleSectionClick("inicio")}
          className="inline-flex items-center cursor-pointer shrink-0"
          aria-label={`Ir para o início — ${WEDDING_INFO.coupleTitle}`}
        >
          <img
            src={useLightHeader ? ASSETS.logoBrown : ASSETS.logoWhite}
            alt="Monograma I & M com balão de ar quente"
            className="h-12 w-auto object-contain transition-opacity duration-200"
          />
        </button>

        <nav
          className="hidden lg:flex items-center gap-7"
          aria-label="Navegação principal"
        >
          <ul className="flex items-center gap-7">
            {SECTION_LINKS.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => handleSectionClick(item.id)}
                  className={`relative py-1 text-[13px] font-medium tracking-[0.06em] uppercase transition-colors cursor-pointer after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-px after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-center ${
                    useLightHeader
                      ? "text-[var(--ink-secondary)] hover:text-[var(--accent-chestnut)] after:bg-[var(--accent-chestnut)]"
                      : "text-white/90 hover:text-white after:bg-white"
                  }`}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>

          <Link
            href="/giftList"
            className={`inline-flex items-center px-4 py-2 rounded-md text-[13px] font-medium tracking-[0.05em] uppercase border transition-all duration-200 ${
              pathname === "/giftList"
                ? "border-[var(--accent-chestnut)] bg-[var(--accent-chestnut)] text-white"
                : useLightHeader
                ? "border-[var(--accent-chestnut)]/40 text-[var(--accent-chestnut)] hover:bg-[var(--accent-chestnut)] hover:text-white"
                : "border-white/55 text-white hover:bg-white/15"
            }`}
          >
            Escolher Presente
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className={`lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border transition-colors cursor-pointer ${
            useLightHeader
              ? "border-[var(--border-subtle)] bg-white/80 text-[var(--ink-primary)]"
              : "border-white/35 bg-black/15 text-white backdrop-blur-sm"
          }`}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu-drawer"
          aria-label={menuOpen ? "Fechar menu de navegação" : "Abrir menu de navegação"}
        >
          {menuOpen ? (
            <X className="w-5 h-5" aria-hidden="true" />
          ) : (
            <Menu className="w-5 h-5" aria-hidden="true" />
          )}
        </button>
      </motion.div>

      {menuOpen && (
        <nav
          id="mobile-menu-drawer"
          className="lg:hidden absolute top-full left-0 right-0 bg-[#FAF8F5] border-b border-[var(--border-subtle)] shadow-lg px-5 py-4"
          aria-label="Menu mobile"
        >
          <ul className="flex flex-col">
            {SECTION_LINKS.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => handleSectionClick(item.id)}
                  className="w-full text-left py-3 text-sm font-medium uppercase tracking-[0.06em] text-[var(--ink-primary)] border-b border-[var(--border-subtle)] hover:text-[var(--accent-chestnut)] transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              </li>
            ))}
            <li className="pt-4">
              <Link
                href="/giftList"
                onClick={() => setMenuOpen(false)}
                className="w-full inline-flex items-center justify-center py-2.5 px-4 rounded-md border border-[var(--accent-chestnut)] bg-[var(--accent-chestnut)] text-white text-sm font-medium uppercase tracking-[0.06em] hover:bg-[var(--accent-chestnut-hover)] transition-colors"
              >
                Escolher Presente
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
