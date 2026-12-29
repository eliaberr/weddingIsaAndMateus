"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import { ArrowLeft, Check, CheckCircle2, Copy, QrCode, X } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { WEDDING_INFO } from "@/data/weddingData";
import type { PixContributionPayload } from "@/types/wedding";
import { formatBRL, formatPhoneBR, parseBRLInput } from "@/utils/formatters";
import { generateStaticPix } from "@/utils/pix";

const PRESET_VALUES = [50, 100, 200, 500];

interface ModalPixFreeProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirmPix: (payload: PixContributionPayload) => void;
}

export default function ModalPixFree({
  isOpen,
  onClose,
  onConfirmPix,
}: ModalPixFreeProps) {
  const [step, setStep] = useState<"valor" | "dados" | "pix">("valor");
  const [rawValue, setRawValue] = useState("100");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const numericAmount = parseBRLInput(rawValue);

  // Reset form state ONLY when modal opens (never depend on onClose!)
  useEffect(() => {
    if (!isOpen) return;
    setStep("valor");
    setRawValue("100");
    setName("");
    setPhone("");
    setMessage("");
    setError("");
    setCopied(false);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  const brCode = useMemo(() => {
    if (numericAmount <= 0) return "";
    return generateStaticPix({
      pixKey: WEDDING_INFO.pix.pixKey,
      merchantName: WEDDING_INFO.pix.merchantName,
      merchantCity: WEDDING_INFO.pix.merchantCity,
      amount: numericAmount,
      description: "Presente Casamento Izabelly e Matheus",
      txid: "PIXISAMATHEUS",
    });
  }, [numericAmount]);

  if (!isOpen) return null;

  const handleAdvanceValue = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (numericAmount < 1) {
      setError("Informe um valor válido a partir de R$ 1,00.");
      return;
    }
    setError("");
    setStep("dados");
  };

  const handleSubmitDados = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Por favor, informe seu nome.");
      return;
    }
    if (phone.replace(/\D/g, "").length < 10) {
      setError("Por favor, informe um telefone válido com DDD.");
      return;
    }
    setError("");
    onConfirmPix({
      name: name.trim(),
      phone,
      amount: numericAmount,
      message: message.trim(),
    });
    setStep("pix");
  };

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(brCode);
      } else {
        const temp = document.createElement("textarea");
        temp.value = brCode;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] bg-[#2D261F]/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-pix-free-title"
        className="w-full max-w-[520px] max-h-[92vh] overflow-y-auto bg-white rounded-3xl border border-[var(--border-subtle)] shadow-[0_24px_60px_rgba(45,38,31,0.22)] flex flex-col"
      >
        <div className="sticky top-0 z-10 bg-white border-b border-[var(--border-subtle)] px-6 py-4 flex items-center justify-between gap-4">
          <h2
            id="modal-pix-free-title"
            className="font-display text-2xl sm:text-3xl font-semibold text-[var(--ink-primary)] leading-none"
          >
            Presentear com PIX
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela de PIX"
            className="w-9 h-9 rounded-full bg-[var(--bg-canvas)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--ink-secondary)] hover:bg-[var(--accent-chestnut-soft)] hover:text-[var(--accent-chestnut)] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 flex flex-col gap-5">
          {step === "valor" && (
            <form onSubmit={handleAdvanceValue} className="flex flex-col gap-4">
              <p className="text-sm font-semibold text-[var(--ink-primary)] text-center">
                Escolha ou digite o valor desejado
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {PRESET_VALUES.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => {
                      setRawValue(String(preset));
                      setError("");
                    }}
                    className={`py-2.5 px-2 rounded-xl border text-sm font-semibold tabular-nums cursor-pointer transition-colors ${
                      Math.abs(numericAmount - preset) < 0.01
                        ? "border-[var(--accent-chestnut)] bg-[var(--accent-chestnut-soft)] text-[var(--accent-chestnut)]"
                        : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:border-[var(--accent-chestnut)]"
                    }`}
                  >
                    {formatBRL(preset)}
                  </button>
                ))}
              </div>

              <div>
                <label
                  htmlFor="pix-free-amount"
                  className="block text-sm font-semibold text-[var(--ink-primary)] mb-1"
                >
                  Outro valor (R$)
                </label>
                <input
                  id="pix-free-amount"
                  type="text"
                  inputMode="decimal"
                  value={rawValue}
                  onChange={(e) => {
                    setRawValue(e.target.value);
                    setError("");
                  }}
                  placeholder="Ex.: 150,00"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-sm focus:outline-none focus:border-[var(--accent-chestnut)] focus:ring-2 focus:ring-[var(--accent-chestnut)]/15"
                />
              </div>

              {error && <p className="text-xs font-medium text-red-700">{error}</p>}

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full bg-[var(--accent-sage)] text-white text-sm font-semibold hover:bg-[var(--accent-sage-hover)] transition-colors cursor-pointer"
              >
                <QrCode className="w-4 h-4" aria-hidden="true" />
                <span>
                  Avançar {numericAmount >= 1 ? `com ${formatBRL(numericAmount)}` : ""}
                </span>
              </button>
            </form>
          )}

          {step === "dados" && (
            <form onSubmit={handleSubmitDados} className="flex flex-col gap-4">
              <p className="text-sm text-[var(--ink-secondary)] text-center">
                Valor escolhido:{" "}
                <strong className="text-[var(--ink-primary)]">
                  {formatBRL(numericAmount)}
                </strong>
              </p>

              <div>
                <label
                  htmlFor="pix-free-name"
                  className="block text-sm font-semibold text-[var(--ink-primary)] mb-1"
                >
                  Seu nome
                </label>
                <input
                  id="pix-free-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setError("");
                  }}
                  placeholder="Ex.: Lucas Pereira"
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-sm focus:outline-none focus:border-[var(--accent-chestnut)] focus:ring-2 focus:ring-[var(--accent-chestnut)]/15"
                />
              </div>

              <div>
                <label
                  htmlFor="pix-free-phone"
                  className="block text-sm font-semibold text-[var(--ink-primary)] mb-1"
                >
                  Seu telefone (com DDD)
                </label>
                <input
                  id="pix-free-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => {
                    setPhone(formatPhoneBR(e.target.value));
                    setError("");
                  }}
                  placeholder="(11) 99999-9999"
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-sm focus:outline-none focus:border-[var(--accent-chestnut)] focus:ring-2 focus:ring-[var(--accent-chestnut)]/15"
                />
              </div>

              <div>
                <label
                  htmlFor="pix-free-msg"
                  className="block text-sm font-semibold text-[var(--ink-primary)] mb-1"
                >
                  Mensagem{" "}
                  <span className="font-normal text-[var(--ink-muted)]">(opcional)</span>
                </label>
                <textarea
                  id="pix-free-msg"
                  rows={2}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Que Deus abençoe muito vocês!"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-sm focus:outline-none focus:border-[var(--accent-chestnut)] focus:ring-2 focus:ring-[var(--accent-chestnut)]/15 resize-y"
                />
              </div>

              {error && <p className="text-xs font-medium text-red-700">{error}</p>}

              <button
                type="submit"
                className="w-full py-3 px-5 rounded-full bg-[var(--accent-sage)] text-white text-sm font-semibold hover:bg-[var(--accent-sage-hover)] transition-colors cursor-pointer"
              >
                Gerar QR Code PIX
              </button>
            </form>
          )}

          {step === "pix" && (
            <div className="flex flex-col items-center text-center gap-3">
              <div className="w-14 h-14 rounded-full bg-[var(--accent-sage-soft)] text-[var(--accent-sage)] flex items-center justify-center">
                <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
              </div>

              <h3 className="font-display text-3xl font-semibold text-[var(--ink-primary)]">
                Muito obrigado, {name.trim()}!
              </h3>

              <p className="text-sm text-[var(--ink-secondary)] max-w-md leading-relaxed">
                Escaneie o QR Code abaixo ou copie o código PIX no valor de{" "}
                <strong className="text-[var(--ink-primary)]">
                  {formatBRL(numericAmount)}
                </strong>
                .
              </p>

              <div className="p-4 rounded-2xl bg-white border border-[var(--border-subtle)] shadow-sm">
                <QRCodeSVG value={brCode} size={184} />
              </div>

              <div
                aria-label="Código PIX Copia e Cola"
                className="w-full p-3 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-strong)] font-mono text-[11px] leading-relaxed text-[var(--ink-secondary)] break-all max-h-24 overflow-y-auto text-left select-all"
              >
                {brCode}
              </div>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[var(--accent-sage)] text-white text-sm font-semibold hover:bg-[var(--accent-sage-hover)] transition-colors cursor-pointer"
              >
                {copied ? (
                  <Check className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Copy className="w-4 h-4" aria-hidden="true" />
                )}
                <span>{copied ? "Código copiado!" : "Copiar código PIX"}</span>
              </button>

              {copied && (
                <p role="status" className="text-xs font-semibold text-[var(--accent-sage)]">
                  Código PIX copiado para a área de transferência.
                </p>
              )}

              <p className="text-xs text-[var(--ink-muted)]">
                Chave PIX: <strong>{WEDDING_INFO.pix.pixKey}</strong> •{" "}
                {WEDDING_INFO.pix.merchantName}
              </p>
            </div>
          )}
        </div>

        <div
          className={`px-6 py-4 border-t border-[var(--border-subtle)] flex items-center ${
            step === "dados" ? "justify-between" : "justify-end"
          }`}
        >
          {step === "dados" && (
            <button
              type="button"
              onClick={() => {
                setError("");
                setStep("valor");
              }}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Voltar</span>
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-full border border-[var(--border-strong)] bg-white text-sm font-semibold text-[var(--accent-chestnut)] hover:bg-[var(--accent-chestnut-soft)] transition-colors cursor-pointer"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
}
