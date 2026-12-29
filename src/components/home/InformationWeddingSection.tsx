"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Gift, MapPin, Navigation } from "lucide-react";
import { ASSETS, WEDDING_INFO } from "@/data/weddingData";

export default function InformationWeddingSection() {
  return (
    <section
      id="informacoes"
      className="py-16 md:py-24 px-5 md:px-8 border-t border-[var(--border-subtle)] bg-[#F7F3EE]/60 scroll-mt-20 overflow-hidden"
      aria-labelledby="info-heading"
    >
      <div className="max-w-[960px] mx-auto">
        <motion.figure
          initial={{ opacity: 0, scale: 1.05 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 md:mb-16 overflow-hidden rounded-xl shadow-[0_10px_32px_rgba(49,45,36,0.08)]"
        >
          <img
            src={ASSETS.balloonIllustration}
            alt="Ilustração artística de Izabelly e Matheus em frente a um balão de ar quente colorido"
            className="w-full h-auto block"
          />
        </motion.figure>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-[820px] mx-auto"
        >
          <div className="text-center mb-10">
            <h2
              id="info-heading"
              className="text-2xl sm:text-3xl font-medium text-[var(--ink-primary)] tracking-tight"
            >
              Informações sobre o Casamento
            </h2>
            <p className="mt-4 uppercase text-xs sm:text-sm tracking-[0.12em] text-[var(--ink-secondary)]">
              Com muita alegria, convidamos você para celebrar conosco este momento tão
              especial!
            </p>
          </div>

          <div className="space-y-3.5 text-[15px] sm:text-base leading-relaxed text-[var(--ink-secondary)]">
            <p>
              Nosso casamento será realizado no{" "}
              <strong className="font-semibold text-[var(--ink-primary)]">
                {WEDDING_INFO.venueName}
              </strong>
              , localizado na{" "}
              <strong className="font-semibold text-[var(--ink-primary)]">
                {WEDDING_INFO.address}
              </strong>
              .
            </p>
            <p>
              A cerimônia acontecerá no dia{" "}
              <strong className="font-semibold text-[var(--ink-primary)]">
                {WEDDING_INFO.dateFormatted}
              </strong>
              , às{" "}
              <strong className="font-semibold text-[var(--ink-primary)]">
                {WEDDING_INFO.time}
              </strong>
              .
            </p>
            <p>Será uma honra ter sua presença neste dia inesquecível! Esperamos por você!</p>
          </div>

          {/* Clean hairline action rows matching original logic */}
          <div className="mt-10 pt-8 border-t border-[var(--border-subtle)] space-y-8">
            <div>
              <h3 className="text-sm font-medium text-[var(--ink-primary)] mb-4">
                Escolha o aplicativo de sua preferência para abrir a localização
              </h3>
              <div className="flex flex-wrap gap-3">
                <a
                  href={WEDDING_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-w-[168px] h-11 px-5 rounded-md border border-[var(--accent-chestnut)]/35 bg-transparent text-sm font-medium text-[var(--ink-primary)] hover:bg-[var(--accent-chestnut)] hover:text-white hover:border-[var(--accent-chestnut)] transition-all duration-200"
                >
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                  <span>Google Maps</span>
                </a>
                <a
                  href={WEDDING_INFO.wazeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-w-[168px] h-11 px-5 rounded-md border border-[var(--accent-chestnut)]/35 bg-transparent text-sm font-medium text-[var(--ink-primary)] hover:bg-[var(--accent-chestnut)] hover:text-white hover:border-[var(--accent-chestnut)] transition-all duration-200"
                >
                  <Navigation className="w-4 h-4" aria-hidden="true" />
                  <span>Waze</span>
                </a>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-medium text-[var(--ink-primary)] mb-4">
                Escolha o presente ideal para os noivos
              </h3>
              <Link
                href="/giftList"
                className="inline-flex items-center justify-center gap-2 min-w-[220px] h-11 px-6 rounded-md border border-[var(--accent-chestnut)] bg-[var(--accent-chestnut)] text-sm font-medium text-white hover:bg-[var(--accent-chestnut-hover)] transition-all duration-200"
              >
                <Gift className="w-4 h-4" aria-hidden="true" />
                <span>Escolher Presente</span>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
