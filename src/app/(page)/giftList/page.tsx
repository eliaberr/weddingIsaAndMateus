"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowLeft, Gift, RotateCcw, Search } from "lucide-react";
import GiftCard from "@/components/gifts/GiftCard";
import ModalGift from "@/components/gifts/ModalGift";
import PixFreeBanner from "@/components/gifts/PixFreeBanner";
import {
  clearGiftsStorage,
  GIFT_CATEGORIES,
  GIFTS_MOCK,
  hasCustomGiftsStorage,
  loadGiftsFromStorage,
  saveGiftsToStorage,
} from "@/data/giftsMock";
import { ASSETS } from "@/data/weddingData";
import type {
  GiftCategory,
  GiftItem,
  GiftReservationPayload,
  PixContributionPayload,
} from "@/types/wedding";

export default function GiftListPage() {
  const [gifts, setGifts] = useState<GiftItem[]>(GIFTS_MOCK);
  const [activeCategory, setActiveCategory] = useState<GiftCategory>("Todos");
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState<"destaques" | "disponiveis" | "menor" | "maior">(
    "destaques"
  );
  const [selectedGift, setSelectedGift] = useState<GiftItem | null>(null);
  const [hasCustomState, setHasCustomState] = useState(false);
  const [pixToast, setPixToast] = useState("");

  useEffect(() => {
    setGifts(loadGiftsFromStorage());
    setHasCustomState(hasCustomGiftsStorage());
  }, []);

  const handleConfirmGift = (giftId: number, payload: GiftReservationPayload) => {
    setGifts((prev) => {
      const updated = prev.map((g) =>
        g.id === giftId
          ? {
              ...g,
              available: false,
              guestName: payload.guestName,
              phone: payload.phone,
              deliveryMethod: payload.deliveryMethod,
              message: payload.message || "",
            }
          : g
      );
      saveGiftsToStorage(updated);
      return updated;
    });
    setHasCustomState(true);
  };

  const handleResetDemo = () => {
    clearGiftsStorage();
    setGifts(GIFTS_MOCK);
    setHasCustomState(false);
  };

  const handleConfirmPix = ({ name }: PixContributionPayload) => {
    setPixToast(`Obrigado pelo carinho, ${name}! Seu PIX foi preparado com sucesso.`);
    window.setTimeout(() => setPixToast(""), 5000);
  };

  const availableCount = useMemo(
    () => gifts.filter((item) => item.available).length,
    [gifts]
  );

  const filteredGifts = useMemo(() => {
    const clean = query.trim().toLowerCase();
    const list = gifts.filter((item) => {
      const matchCat = activeCategory === "Todos" || item.category === activeCategory;
      const matchQuery =
        !clean ||
        item.name.toLowerCase().includes(clean) ||
        item.description.toLowerCase().includes(clean) ||
        item.category.toLowerCase().includes(clean);
      return matchCat && matchQuery;
    });

    if (sortBy === "menor") return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === "maior") return [...list].sort((a, b) => b.price - a.price);
    if (sortBy === "disponiveis") {
      return [...list].sort((a, b) => Number(b.available) - Number(a.available));
    }
    return list;
  }, [gifts, activeCategory, query, sortBy]);

  const clearFilters = () => {
    setActiveCategory("Todos");
    setQuery("");
    setSortBy("destaques");
  };

  return (
    <main className="min-h-screen bg-[var(--bg-canvas)]">
      <section className="relative w-full h-[380px] sm:h-[460px] md:h-[520px] overflow-hidden bg-[#2D261F]">
        <motion.img
          src={ASSETS.bannerGiftList}
          alt="Izabelly e Matheus sorrindo em um abraço no campo dourado"
          initial={{ scale: 1.05, opacity: 0.9 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="w-full h-full object-cover object-[center_28%]"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/45 pointer-events-none"
          aria-hidden="true"
        />
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-x-0 bottom-8 sm:bottom-10 px-5 text-center text-white"
        >
          <h1 className="font-avoda text-5xl sm:text-6xl md:text-7xl leading-none drop-shadow">
            Lista de Presentes
          </h1>
        </motion.div>
      </section>

      <section className="max-w-[1140px] mx-auto px-5 md:px-8 pt-10 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl mx-auto text-center mb-10 flex flex-col items-center"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-chestnut)] hover:bg-[var(--accent-chestnut-soft)] px-3.5 py-1.5 rounded-full transition-colors mb-4"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Voltar ao início</span>
          </Link>

          <h2 className="text-2xl sm:text-3xl font-medium text-[var(--ink-primary)] tracking-tight">
            Escolha o Presente Ideal para os Noivos
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[var(--ink-secondary)]">
            Preparamos sugestões especiais para o nosso novo lar. Você pode levar no dia,
            enviar para nossa casa ou presentear via PIX.
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[var(--accent-sage-soft)] text-[var(--accent-sage)] text-sm font-semibold">
              <Gift className="w-4 h-4" aria-hidden="true" />
              <span>
                {availableCount} disponíveis de {gifts.length} itens
              </span>
            </span>

            {hasCustomState && (
              <button
                type="button"
                onClick={handleResetDemo}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white border border-[var(--border-strong)] text-xs font-semibold text-[var(--ink-secondary)] hover:text-[var(--accent-chestnut)] hover:border-[var(--accent-chestnut)] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Restaurar lista (demo)</span>
              </button>
            )}
          </div>
        </motion.div>

        {pixToast && (
          <div
            role="status"
            className="mb-6 p-4 rounded-2xl bg-[var(--accent-sage-soft)] border border-[var(--accent-sage)]/25 text-center text-sm font-semibold text-[var(--accent-sage)]"
          >
            {pixToast}
          </div>
        )}

        <PixFreeBanner onConfirmPix={handleConfirmPix} />

        <div className="flex flex-col gap-4 mb-8">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search
                className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-[var(--ink-muted)] pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar presente..."
                aria-label="Buscar presente"
                className="w-full pl-11 pr-4 py-2.5 rounded-full border border-[var(--border-strong)] bg-white text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none focus:border-[var(--accent-chestnut)] focus:ring-2 focus:ring-[var(--accent-chestnut)]/15"
              />
            </div>

            <select
              value={sortBy}
              onChange={(e) =>
                setSortBy(
                  e.target.value as "destaques" | "disponiveis" | "menor" | "maior"
                )
              }
              aria-label="Ordenar presentes"
              className="sm:min-w-[220px] px-4 py-2.5 rounded-full border border-[var(--border-strong)] bg-white text-sm font-medium text-[var(--ink-primary)] cursor-pointer focus:outline-none focus:border-[var(--accent-chestnut)]"
            >
              <option value="destaques">Ordenar: Destaques</option>
              <option value="disponiveis">Disponíveis primeiro</option>
              <option value="menor">Menor preço</option>
              <option value="maior">Maior preço</option>
            </select>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filtrar por categoria"
          >
            {GIFT_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-semibold border transition-colors cursor-pointer ${
                  activeCategory === category
                    ? "bg-[var(--accent-chestnut)] border-[var(--accent-chestnut)] text-white"
                    : "bg-white border-[var(--border-subtle)] text-[var(--ink-secondary)] hover:border-[var(--accent-chestnut)] hover:text-[var(--accent-chestnut)]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {filteredGifts.length === 0 ? (
          <div
            role="status"
            className="bg-white border border-dashed border-[var(--border-strong)] rounded-3xl py-16 px-6 text-center flex flex-col items-center gap-3"
          >
            <Gift className="w-10 h-10 text-[var(--accent-gold)]" aria-hidden="true" />
            <h3 className="font-display text-3xl text-[var(--ink-primary)]">
              Nenhum presente encontrado
            </h3>
            <p className="text-sm text-[var(--ink-secondary)] max-w-md">
              Tente outro termo de busca ou limpe os filtros para visualizar todos os 15
              itens da lista.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-2 px-6 py-2.5 rounded-full border border-[var(--border-strong)] bg-white text-sm font-semibold text-[var(--accent-chestnut)] hover:bg-[var(--accent-chestnut-soft)] cursor-pointer"
            >
              Limpar filtros
            </button>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredGifts.map((item) => (
              <GiftCard key={item.id} item={item} onSelect={setSelectedGift} />
            ))}
          </motion.div>
        )}

        <p className="mt-12 text-center text-xs text-[var(--ink-muted)]">
          Nota: os itens, valores e reservas desta página utilizam dados simulados
          (mockados) e ficam salvos apenas no navegador deste dispositivo.
        </p>
      </section>

      <ModalGift
        item={selectedGift}
        onClose={() => setSelectedGift(null)}
        onConfirmGift={handleConfirmGift}
      />
    </main>
  );
}
