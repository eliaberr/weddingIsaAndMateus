"use client";

import { useState, type FormEvent } from "react";
import { motion } from "motion/react";
import { CheckCircle2, ExternalLink, Minus, Plus } from "lucide-react";
import { WEDDING_INFO } from "@/data/weddingData";

export default function ConfirmAttendanceSection() {
  const [name, setName] = useState("");
  const [side, setSide] = useState<"Noiva" | "Noivo">("Noiva");
  const [guestsCount, setGuestsCount] = useState(1);
  const [message, setMessage] = useState("");
  const [whatsappUrl, setWhatsappUrl] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanName = name.trim();
    if (!cleanName) return;

    const peopleLabel =
      guestsCount === 1 ? "1 pessoa (somente eu)" : `${guestsCount} pessoas no total`;
    const extraNote = message.trim() ? `\nRecado: ${message.trim()}` : "";

    const text = `Olá! Meu nome é *${cleanName}*, sou convidado(a) *${
      side === "Noiva" ? "da Noiva (Izabelly)" : "do Noivo (Matheus)"
    }* e gostaria de confirmar minha presença no casamento da Izabelly e Matheus (${peopleLabel}).${extraNote}`;

    const url = `https://wa.me/${WEDDING_INFO.whatsappRsvp}?text=${encodeURIComponent(
      text
    )}`;

    setWhatsappUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="confirmarPresenca"
      className="py-20 md:py-24 px-5 md:px-8 border-t border-[var(--border-subtle)] scroll-mt-20"
      aria-labelledby="rsvp-heading"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-[820px] mx-auto"
      >
        <div className="text-center mb-10">
          <h2
            id="rsvp-heading"
            className="text-2xl sm:text-3xl font-medium text-[var(--ink-primary)] tracking-tight"
          >
            Confirmação de Presença
          </h2>
          <p className="mt-4 uppercase text-xs sm:text-sm tracking-[0.12em] text-[var(--ink-secondary)]">
            Sua presença é muito importante para nós!
          </p>
        </div>

        <p className="text-[15px] sm:text-base text-[var(--ink-secondary)] mb-8">
          Por favor, confirme sua presença até o dia{" "}
          <strong className="font-semibold text-[var(--ink-primary)]">
            {WEDDING_INFO.rsvpDeadline}
          </strong>
          , para que possamos organizar tudo com muito carinho.
        </p>

        <form onSubmit={handleSubmit} className="max-w-[500px] space-y-5">
          <div>
            <label
              htmlFor="rsvp-name"
              className="block text-sm font-medium text-[var(--ink-primary)] mb-1.5"
            >
              Digite seu nome
            </label>
            <input
              id="rsvp-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Digite seu nome completo"
              required
              className="w-full px-3.5 py-2.5 rounded-md border border-[var(--border-strong)] bg-white/80 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none focus:border-[var(--accent-chestnut)] focus:ring-2 focus:ring-[var(--accent-chestnut)]/15"
            />
          </div>

          <div>
            <label
              htmlFor="rsvp-side"
              className="block text-sm font-medium text-[var(--ink-primary)] mb-1.5"
            >
              De quem você é convidado(a)?
            </label>
            <select
              id="rsvp-side"
              value={side}
              onChange={(e) => setSide(e.target.value as "Noiva" | "Noivo")}
              className="w-full px-3.5 py-2.5 rounded-md border border-[var(--border-strong)] bg-white/80 text-sm text-[var(--ink-primary)] focus:outline-none focus:border-[var(--accent-chestnut)] focus:ring-2 focus:ring-[var(--accent-chestnut)]/15 cursor-pointer"
            >
              <option value="Noiva">Noiva — Izabelly</option>
              <option value="Noivo">Noivo — Matheus</option>
            </select>
          </div>

          <div>
            <span className="block text-sm font-medium text-[var(--ink-primary)] mb-1.5">
              Quantidade de pessoas
            </span>
            <div className="inline-flex items-center gap-3 px-2.5 py-1.5 rounded-md border border-[var(--border-strong)] bg-white/80">
              <button
                type="button"
                onClick={() => setGuestsCount((n) => Math.max(1, n - 1))}
                disabled={guestsCount <= 1}
                aria-label="Diminuir número de pessoas"
                className="w-7 h-7 rounded bg-[var(--bg-canvas)] border border-[var(--border-subtle)] flex items-center justify-center hover:bg-[var(--accent-chestnut-soft)] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                <Minus className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <span className="min-w-[78px] text-center text-sm font-medium tabular-nums">
                {guestsCount} {guestsCount === 1 ? "pessoa" : "pessoas"}
              </span>
              <button
                type="button"
                onClick={() => setGuestsCount((n) => Math.min(6, n + 1))}
                disabled={guestsCount >= 6}
                aria-label="Aumentar número de pessoas"
                className="w-7 h-7 rounded bg-[var(--bg-canvas)] border border-[var(--border-subtle)] flex items-center justify-center hover:bg-[var(--accent-chestnut-soft)] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div>
            <label
              htmlFor="rsvp-message"
              className="block text-sm font-medium text-[var(--ink-primary)] mb-1.5"
            >
              Recado para os noivos{" "}
              <span className="font-normal text-[var(--ink-muted)]">(opcional)</span>
            </label>
            <textarea
              id="rsvp-message"
              rows={2}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Deixe uma mensagem especial..."
              className="w-full px-3.5 py-2.5 rounded-md border border-[var(--border-strong)] bg-white/80 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none focus:border-[var(--accent-chestnut)] focus:ring-2 focus:ring-[var(--accent-chestnut)]/15 resize-y"
            />
          </div>

          <button
            type="submit"
            className="min-w-[220px] h-11 px-6 rounded-md border border-[var(--accent-chestnut)] bg-[var(--accent-chestnut)] text-white text-sm font-medium hover:bg-[var(--accent-chestnut-hover)] transition-colors cursor-pointer"
          >
            Confirmar Presença
          </button>
        </form>

        {whatsappUrl && (
          <div
            role="status"
            className="mt-6 max-w-[500px] flex items-start gap-3 p-4 rounded-md bg-[var(--accent-sage-soft)] border border-[var(--accent-sage)]/25 text-[var(--accent-sage)]"
          >
            <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
            <div className="text-sm">
              <p className="font-semibold">
                Obrigado, {name.trim()}! Sua confirmação está pronta.
              </p>
              <p className="mt-1 text-[var(--ink-secondary)]">
                Caso o WhatsApp não tenha aberto automaticamente,{" "}
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[var(--accent-sage)] underline"
                >
                  clique aqui para enviar{" "}
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                .
              </p>
            </div>
          </div>
        )}

        <p className="mt-10 text-[15px] text-[var(--ink-secondary)]">
          Aguardamos ansiosamente para celebrar este momento especial com você!
        </p>
      </motion.div>
    </section>
  );
}
