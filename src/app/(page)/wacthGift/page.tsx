"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Gift, MessageCircle, Phone } from "lucide-react";
import { GIFTS_MOCK, loadGiftsFromStorage } from "@/data/giftsMock";
import type { GiftItem } from "@/types/wedding";
import { formatBRL, getDeliveryLabel } from "@/utils/formatters";

export default function WatchGiftPage() {
  const [gifts, setGifts] = useState<GiftItem[]>(GIFTS_MOCK);

  useEffect(() => {
    setGifts(loadGiftsFromStorage());
  }, []);

  const stats = useMemo(() => {
    const reserved = gifts.filter((g) => !g.available);
    const totalReservedValue = reserved.reduce((acc, g) => acc + g.price, 0);
    return {
      total: gifts.length,
      reservedCount: reserved.length,
      availableCount: gifts.length - reserved.length,
      totalReservedValue,
      reserved,
    };
  }, [gifts]);

  return (
    <main className="min-h-screen bg-[var(--bg-canvas)] pt-28 pb-20 px-5 md:px-8">
      <div className="max-w-[1040px] mx-auto">
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <Link
              href="/giftList"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-chestnut)] hover:underline mb-3"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Ir para a lista de presentes</span>
            </Link>
            <h1 className="font-display text-4xl sm:text-5xl font-medium text-[var(--ink-primary)] leading-tight">
              Painel de Presentes
            </h1>
            <p className="mt-1 text-sm text-[var(--ink-secondary)]">
              Acompanhamento demonstrativo dos presentes reservados (dados salvos
              localmente no navegador).
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          <div className="bg-white border border-[var(--border-subtle)] rounded-2xl p-5 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--ink-muted)]">
              Total de itens
            </p>
            <p className="mt-2 font-display text-4xl font-semibold text-[var(--ink-primary)] tabular-nums">
              {stats.total}
            </p>
          </div>

          <div className="bg-white border border-[var(--border-subtle)] rounded-2xl p-5 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-sage)]">
              Recebidos
            </p>
            <p className="mt-2 font-display text-4xl font-semibold text-[var(--accent-sage)] tabular-nums">
              {stats.reservedCount}
            </p>
          </div>

          <div className="bg-white border border-[var(--border-subtle)] rounded-2xl p-5 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--ink-muted)]">
              Disponíveis
            </p>
            <p className="mt-2 font-display text-4xl font-semibold text-[var(--ink-primary)] tabular-nums">
              {stats.availableCount}
            </p>
          </div>

          <div className="bg-white border border-[var(--border-subtle)] rounded-2xl p-5 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-chestnut)]">
              Valor reservado
            </p>
            <p className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[var(--accent-chestnut)] tabular-nums">
              {formatBRL(stats.totalReservedValue)}
            </p>
          </div>
        </div>

        <section aria-labelledby="reserved-list-heading">
          <h2
            id="reserved-list-heading"
            className="font-display text-2xl sm:text-3xl font-medium text-[var(--ink-primary)] mb-4"
          >
            Presentes Escolhidos ({stats.reservedCount})
          </h2>

          {stats.reserved.length === 0 ? (
            <div className="bg-white border border-dashed border-[var(--border-strong)] rounded-3xl py-12 px-6 text-center">
              <Gift className="w-8 h-8 text-[var(--accent-gold)] mx-auto mb-2" aria-hidden="true" />
              <p className="text-sm text-[var(--ink-secondary)]">
                Nenhum presente foi reservado ainda.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {stats.reserved.map((gift) => {
                const digits = gift.phone.replace(/\D/g, "");
                const waNumber = digits.length >= 10 ? `55${digits}` : "";
                const waText = encodeURIComponent(
                  `Olá ${gift.guestName || ""}! Muito obrigado pelo carinho com o presente "${gift.name}" para o nosso casamento! 💖 — Izabelly & Matheus`
                );

                return (
                  <article
                    key={gift.id}
                    className="bg-white border border-[var(--border-subtle)] rounded-2xl p-5 shadow-sm flex flex-col gap-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--accent-sage)]">
                          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                          {getDeliveryLabel(gift.deliveryMethod)}
                        </span>
                        <h3 className="mt-1 font-display text-2xl font-semibold text-[var(--ink-primary)] leading-snug">
                          {gift.name}
                        </h3>
                      </div>
                      <span className="text-base font-bold text-[var(--accent-chestnut)] tabular-nums shrink-0">
                        {formatBRL(gift.price)}
                      </span>
                    </div>

                    <div className="text-sm text-[var(--ink-secondary)] space-y-1">
                      <p>
                        <strong className="text-[var(--ink-primary)]">Convidado:</strong>{" "}
                        {gift.guestName || "Não informado"}
                      </p>
                      <p>
                        <strong className="text-[var(--ink-primary)]">Cor:</strong>{" "}
                        {gift.color}
                      </p>
                      {gift.phone && (
                        <p className="inline-flex items-center gap-1.5">
                          <Phone className="w-3.5 h-3.5 text-[var(--ink-muted)]" aria-hidden="true" />
                          <span>{gift.phone}</span>
                        </p>
                      )}
                      {gift.message && (
                        <p className="italic text-[var(--ink-secondary)] bg-[var(--bg-canvas)] rounded-xl p-3 mt-2 border border-[var(--border-subtle)]">
                          “{gift.message}”
                        </p>
                      )}
                    </div>

                    {waNumber && (
                      <a
                        href={`https://wa.me/${waNumber}?text=${waText}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-auto inline-flex items-center justify-center gap-2 py-2 px-4 rounded-full bg-[var(--accent-sage-soft)] text-[var(--accent-sage)] text-xs font-semibold hover:bg-[var(--accent-sage)] hover:text-white transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Agradecer no WhatsApp</span>
                      </a>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
