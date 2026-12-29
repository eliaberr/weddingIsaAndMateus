"use client";

import { useState } from "react";
import { QrCode } from "lucide-react";
import type { PixContributionPayload } from "@/types/wedding";
import ModalPixFree from "./ModalPixFree";

interface PixFreeBannerProps {
  onConfirmPix: (payload: PixContributionPayload) => void;
}

export default function PixFreeBanner({ onConfirmPix }: PixFreeBannerProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <section
        aria-label="Contribuição livre via PIX"
        className="mb-10 bg-white border border-[var(--border-subtle)] rounded-3xl p-6 md:px-9 md:py-7 shadow-[0_4px_18px_rgba(49,45,36,0.05)] grid grid-cols-1 md:grid-cols-[auto_1fr_auto] items-center gap-5 md:gap-7 text-center md:text-left"
      >
        <div className="mx-auto md:mx-0 w-14 h-14 rounded-2xl bg-[var(--accent-sage-soft)] text-[var(--accent-sage)] flex items-center justify-center">
          <QrCode className="w-7 h-7" aria-hidden="true" />
        </div>

        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--ink-primary)] leading-tight">
            Prefere presentear com um PIX?
          </h2>
          <p className="mt-1 text-sm text-[var(--ink-secondary)]">
            O presente que nunca erra começa com P e termina com ixxx… contribua com o
            valor que desejar!
          </p>
        </div>

        <button
          type="button"
          onClick={() => setOpen(true)}
          className="mx-auto md:mx-0 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[var(--accent-sage)] text-white text-sm font-semibold hover:bg-[var(--accent-sage-hover)] transition-all hover:-translate-y-0.5 shadow-sm cursor-pointer whitespace-nowrap"
        >
          <QrCode className="w-4 h-4" aria-hidden="true" />
          <span>Presentear com PIX</span>
        </button>
      </section>

      <ModalPixFree
        isOpen={open}
        onClose={() => setOpen(false)}
        onConfirmPix={onConfirmPix}
      />
    </>
  );
}
