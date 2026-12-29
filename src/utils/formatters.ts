const brlFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

export function formatBRL(value: number): string {
  const num = Number(value);
  if (!Number.isFinite(num)) return "R$ 0,00";
  return brlFormatter.format(num);
}

export function formatPhoneBR(raw: string): string {
  const digits = String(raw || "").replace(/\D/g, "").slice(0, 11);
  if (digits.length === 0) return "";
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function parseBRLInput(input: string | number): number {
  if (typeof input === "number") {
    return Number.isFinite(input) && input > 0 ? input : 0;
  }
  const cleaned = String(input || "")
    .trim()
    .replace(/[^\d.,]/g, "");

  if (!cleaned) return 0;

  let normalized = cleaned;
  if (cleaned.includes(",") && cleaned.includes(".")) {
    normalized = cleaned.replace(/\./g, "").replace(",", ".");
  } else if (cleaned.includes(",")) {
    normalized = cleaned.replace(",", ".");
  }

  const parsed = Number.parseFloat(normalized);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
}

export function padTwo(num: number): string {
  return String(Math.max(0, Math.floor(num))).padStart(2, "0");
}

export function getDeliveryLabel(method: 1 | 2 | 3 | null): string {
  if (method === 1) return "Levar no dia";
  if (method === 2) return "Compra online / Envio";
  if (method === 3) return "PIX";
  return "Não informado";
}
