import { CheckCircle2, Gift, Palette } from "lucide-react";
import type { GiftItem } from "@/types/wedding";
import { formatBRL } from "@/utils/formatters";
import GiftArtwork from "./GiftArtwork";

interface GiftCardProps {
  item: GiftItem;
  onSelect: (item: GiftItem) => void;
}

export default function GiftCard({ item, onSelect }: GiftCardProps) {
  return (
    <article
      className={`group bg-white border border-[var(--border-subtle)] rounded-2xl overflow-hidden flex flex-col shadow-[0_2px_10px_rgba(49,45,36,0.05)] transition-all duration-200 ${
        item.available
          ? "hover:-translate-y-1 hover:shadow-[0_10px_28px_rgba(49,45,36,0.09)] hover:border-[var(--border-strong)]"
          : "opacity-85"
      }`}
    >
      <div className="relative border-b border-[var(--border-subtle)] overflow-hidden">
        <GiftArtwork item={item} />

        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/95 text-[11px] font-semibold text-[var(--ink-secondary)] shadow-sm">
          {item.category}
        </span>

        <span
          className={`absolute top-3 right-3 px-2.5 py-1 rounded-full text-[11px] font-semibold ${
            item.available
              ? "bg-[var(--accent-sage-soft)] text-[var(--accent-sage)] border border-[var(--accent-sage)]/20"
              : "bg-[#2D261F]/85 text-[#FAF8F5]"
          }`}
        >
          {item.available ? "Disponível" : "Já escolhido"}
        </span>
      </div>

      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-display text-2xl font-semibold text-[var(--ink-primary)] leading-snug">
          {item.name}
        </h3>
        <p className="mt-2 text-sm text-[var(--ink-secondary)] leading-relaxed">
          {item.description}
        </p>

        <div className="mt-3 mb-5 inline-flex items-center gap-1.5 text-xs text-[var(--ink-muted)]">
          <Palette className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{item.color}</span>
        </div>

        <div className="mt-auto pt-4 border-t border-[var(--border-subtle)] flex flex-col gap-3.5">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--ink-muted)]">
              Valor sugerido
            </span>
            <span className="text-xl font-bold text-[var(--accent-chestnut)] tabular-nums">
              {formatBRL(item.price)}
            </span>
          </div>

          {item.available ? (
            <button
              type="button"
              onClick={() => onSelect(item)}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full bg-[var(--accent-chestnut)] text-white text-sm font-semibold hover:bg-[var(--accent-chestnut-hover)] transition-colors cursor-pointer"
            >
              <Gift className="w-4 h-4" aria-hidden="true" />
              <span>Presentear</span>
            </button>
          ) : (
            <button
              type="button"
              disabled
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full bg-[var(--bg-sand)] text-[var(--ink-secondary)] text-sm font-semibold cursor-not-allowed"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="truncate">
                {item.guestName ? `Por ${item.guestName}` : "Presente já escolhido"}
              </span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
