"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Gift,
  MapPin,
  QrCode,
  ShoppingBag,
  X,
} from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { WEDDING_INFO } from "@/data/weddingData";
import type { GiftItem, GiftReservationPayload } from "@/types/wedding";
import { formatBRL, formatPhoneBR } from "@/utils/formatters";
import { generateStaticPix } from "@/utils/pix";
import GiftArtwork from "./GiftArtwork";

interface ModalGiftProps {
  item: GiftItem | null;
  onClose: () => void;
  onConfirmGift: (giftId: number, payload: GiftReservationPayload) => void;
}

const DELIVERY_OPTIONS = [
  {
    id: 1 as const,
    title: "Levar no dia da festa",
    desc: "Entregue pessoalmente no Recanto Sheike no grande dia.",
    Icon: Gift,
  },
  {
    id: 2 as const,
    title: "Comprar online / Enviar",
    desc: "Mostramos o link da loja e o endereço de entrega dos noivos.",
    Icon: ShoppingBag,
  },
  {
    id: 3 as const,
    title: "Presentear via PIX",
    desc: "Gere o QR Code oficial com o valor exato deste presente.",
    Icon: QrCode,
  },
];

export default function ModalGift({ item, onClose, onConfirmGift }: ModalGiftProps) {
  const [step, setStep] = useState<"escolha" | "dados" | "confirmado">("escolha");
  const [deliveryMethod, setDeliveryMethod] = useState<1 | 2 | 3 | null>(null);
  const [guestName, setGuestName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const itemId = item?.id ?? null;

  // Reset form state ONLY when opening a different gift (never depend on onClose!)
  useEffect(() => {
    if (itemId === null) return;
    setStep("escolha");
    setDeliveryMethod(null);
    setGuestName("");
    setPhone("");
    setMessage("");
    setError("");
    setCopied(false);
  }, [itemId]);

  useEffect(() => {
    if (itemId === null) return undefined;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [itemId, onClose]);

  const brCode = useMemo(() => {
    if (!item) return "";
    return generateStaticPix({
      pixKey: WEDDING_INFO.pix.pixKey,
      merchantName: WEDDING_INFO.pix.merchantName,
      merchantCity: WEDDING_INFO.pix.merchantCity,
      amount: item.price,
      description: `Presente ${item.name}`.slice(0, 48),
      txid: `IMPRESENTE${item.id}`,
    });
  }, [item]);

  if (!item) return null;

  const handleSelectMethod = (method: 1 | 2 | 3) => {
    setDeliveryMethod(method);
    setError("");
    setStep("dados");
  };

  const handleConfirm = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!guestName.trim()) {
      setError("Por favor, informe seu nome.");
      return;
    }
    if (phone.replace(/\D/g, "").length < 10) {
      setError("Por favor, informe um telefone válido com DDD.");
      return;
    }
    if (!deliveryMethod) return;

    setError("");
    onConfirmGift(item.id, {
      guestName: guestName.trim(),
      phone,
      deliveryMethod,
      message: message.trim(),
    });
    setStep("confirmado");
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
        aria-labelledby="modal-gift-title"
        className="w-full max-w-[560px] max-h-[92vh] overflow-y-auto bg-white rounded-3xl border border-[var(--border-subtle)] shadow-[0_24px_60px_rgba(45,38,31,0.22)] flex flex-col"
      >
        <div className="sticky top-0 z-10 bg-white border-b border-[var(--border-subtle)] px-6 py-4 flex items-center justify-between gap-4">
          <h2
            id="modal-gift-title"
            className="font-display text-2xl sm:text-3xl font-semibold text-[var(--ink-primary)] leading-none"
          >
            {step === "confirmado" ? "Presente Confirmado" : "Escolher Presente"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela do presente"
            className="w-9 h-9 rounded-full bg-[var(--bg-canvas)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--ink-secondary)] hover:bg-[var(--accent-chestnut-soft)] hover:text-[var(--accent-chestnut)] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 flex flex-col gap-5">
          <div className="flex items-center gap-4 p-3.5 rounded-2xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)]">
            <GiftArtwork item={item} compact />
            <div className="min-w-0">
              <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)] leading-snug">
                {item.name}
              </h3>
              <p className="text-xs text-[var(--ink-secondary)] mt-0.5">
                Preferência: {item.color}
              </p>
              <p className="text-base font-bold text-[var(--accent-chestnut)] mt-1 tabular-nums">
                {formatBRL(item.price)}
              </p>
            </div>
          </div>

          {step === "escolha" && (
            <div className="flex flex-col gap-3">
              <p className="text-sm font-semibold text-[var(--ink-primary)] text-center mb-1">
                Como você prefere presentear?
              </p>
              {DELIVERY_OPTIONS.map(({ id, title, desc, Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleSelectMethod(id)}
                  className="w-full text-left flex items-center gap-4 p-4 rounded-2xl border border-[var(--border-subtle)] bg-white hover:border-[var(--accent-chestnut)] hover:bg-[var(--accent-chestnut-soft)] transition-all cursor-pointer"
                >
                  <span className="w-11 h-11 rounded-xl bg-[var(--bg-sand)] text-[var(--accent-chestnut)] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <span className="flex flex-col">
                    <span className="text-sm font-semibold text-[var(--ink-primary)]">
                      {title}
                    </span>
                    <span className="text-xs text-[var(--ink-secondary)] mt-0.5">
                      {desc}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          )}

          {step === "dados" && (
            <form onSubmit={handleConfirm} className="flex flex-col gap-4">
              <p className="text-sm font-semibold text-[var(--ink-primary)] text-center">
                Seus dados para reservar este presente
              </p>

              <div>
                <label
                  htmlFor="gift-guest-name"
                  className="block text-sm font-semibold text-[var(--ink-primary)] mb-1"
                >
                  Seu nome
                </label>
                <input
                  id="gift-guest-name"
                  type="text"
                  value={guestName}
                  onChange={(e) => {
                    setGuestName(e.target.value);
                    setError("");
                  }}
                  placeholder="Ex.: Ana Paula"
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-sm focus:outline-none focus:border-[var(--accent-chestnut)] focus:ring-2 focus:ring-[var(--accent-chestnut)]/15"
                />
              </div>

              <div>
                <label
                  htmlFor="gift-guest-phone"
                  className="block text-sm font-semibold text-[var(--ink-primary)] mb-1"
                >
                  Seu telefone (com DDD)
                </label>
                <input
                  id="gift-guest-phone"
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
                  htmlFor="gift-guest-msg"
                  className="block text-sm font-semibold text-[var(--ink-primary)] mb-1"
                >
                  Recado para os noivos{" "}
                  <span className="font-normal text-[var(--ink-muted)]">(opcional)</span>
                </label>
                <textarea
                  id="gift-guest-msg"
                  rows={2}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Escreva uma mensagem carinhosa..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-sm focus:outline-none focus:border-[var(--accent-chestnut)] focus:ring-2 focus:ring-[var(--accent-chestnut)]/15 resize-y"
                />
              </div>

              {error && <p className="text-xs font-medium text-red-700">{error}</p>}

              <button
                type="submit"
                className="w-full py-3 px-5 rounded-full bg-[var(--accent-chestnut)] text-white text-sm font-semibold hover:bg-[var(--accent-chestnut-hover)] transition-colors cursor-pointer"
              >
                Confirmar Presente
              </button>
            </form>
          )}

          {step === "confirmado" && (
            <div className="flex flex-col items-center text-center gap-3">
              <div className="w-14 h-14 rounded-full bg-[var(--accent-sage-soft)] text-[var(--accent-sage)] flex items-center justify-center">
                <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
              </div>

              <h3 className="font-display text-3xl font-semibold text-[var(--ink-primary)]">
                Muito obrigado, {guestName.trim()}!
              </h3>

              {deliveryMethod === 1 && (
                <>
                  <p className="text-sm text-[var(--ink-secondary)] max-w-md leading-relaxed">
                    Seu presente foi reservado com carinho! Leve no dia da festa e
                    comemore com a gente.
                  </p>
                  <div className="w-full text-left p-4 rounded-2xl bg-[var(--bg-sand)] text-xs sm:text-sm text-[var(--ink-secondary)] space-y-1">
                    <p className="font-semibold text-[var(--ink-primary)] inline-flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-[var(--accent-chestnut)]" aria-hidden="true" />
                      {WEDDING_INFO.venueName}
                    </p>
                    <p>
                      {WEDDING_INFO.dateFormatted} às {WEDDING_INFO.time}
                    </p>
                    <p>{WEDDING_INFO.address}</p>
                    <p className="pt-1">
                      <strong>Cor de preferência:</strong> {item.color}
                    </p>
                  </div>
                </>
              )}

              {deliveryMethod === 2 && (
                <>
                  <p className="text-sm text-[var(--ink-secondary)] max-w-md leading-relaxed">
                    Seu presente foi reservado! Acesse a loja pelo botão abaixo. Se
                    preferir enviar diretamente para nós, utilize o endereço abaixo:
                  </p>
                  <address className="not-italic w-full text-left p-4 rounded-2xl bg-[var(--bg-sand)] text-xs sm:text-sm text-[var(--ink-secondary)] space-y-1">
                    <p>
                      <strong className="text-[var(--ink-primary)]">Nome:</strong>{" "}
                      {WEDDING_INFO.shipping.name}
                    </p>
                    <p>
                      <strong className="text-[var(--ink-primary)]">Endereço:</strong>{" "}
                      {WEDDING_INFO.shipping.street}
                    </p>
                    <p>
                      <strong className="text-[var(--ink-primary)]">Bairro:</strong>{" "}
                      {WEDDING_INFO.shipping.neighborhood}
                    </p>
                    <p>
                      <strong className="text-[var(--ink-primary)]">Cidade:</strong>{" "}
                      {WEDDING_INFO.shipping.city} — CEP {WEDDING_INFO.shipping.zip}
                    </p>
                  </address>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--accent-chestnut)] text-white text-sm font-semibold hover:bg-[var(--accent-chestnut-hover)] transition-colors"
                  >
                    <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                    <span>Ir para a loja online</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </>
              )}

              {deliveryMethod === 3 && (
                <>
                  <p className="text-sm text-[var(--ink-secondary)] max-w-md leading-relaxed">
                    Escaneie o QR Code no aplicativo do seu banco ou copie o código PIX no
                    valor de <strong className="text-[var(--ink-primary)]">{formatBRL(item.price)}</strong>{" "}
                    nas próximas 48 horas para garantir o presente.
                  </p>

                  <div className="p-4 rounded-2xl bg-white border border-[var(--border-subtle)] shadow-sm">
                    <QRCodeSVG value={brCode} size={180} />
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
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[var(--accent-chestnut)] text-white text-sm font-semibold hover:bg-[var(--accent-chestnut-hover)] transition-colors cursor-pointer"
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
                </>
              )}

              <div className="w-full mt-2 p-3.5 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] text-xs text-[var(--ink-muted)] text-left leading-relaxed">
                Este é um registro demonstrativo (dados mockados localmente). Caso deseje
                alterar o presente ou a forma de entrega, fale diretamente com os noivos.
              </div>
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
                setStep("escolha");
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
