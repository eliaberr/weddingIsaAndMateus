export type GiftCategory =
  | "Todos"
  | "Cozinha"
  | "Eletrodomésticos"
  | "Quarto & Banho"
  | "Casa & Sala"
  | "Lua de Mel";

export type GiftDeliveryMethod = 1 | 2 | 3 | null;

export type GiftIconKey =
  | "liquidificador"
  | "airfryer"
  | "panelas"
  | "cafeteira"
  | "jantar"
  | "cama"
  | "toalhas"
  | "microondas"
  | "robo"
  | "faqueiro"
  | "tacas"
  | "ferro"
  | "tv"
  | "balao"
  | "jantar-romantico";

export interface GiftItem {
  id: number;
  name: string;
  category: Exclude<GiftCategory, "Todos">;
  description: string;
  color: string;
  price: number;
  url: string;
  urlImage: string | null;
  iconKey: GiftIconKey;
  available: boolean;
  guestName: string;
  phone: string;
  deliveryMethod: GiftDeliveryMethod;
  message?: string;
}

export interface GiftReservationPayload {
  guestName: string;
  phone: string;
  deliveryMethod: Exclude<GiftDeliveryMethod, null>;
  message?: string;
}

export interface PixContributionPayload {
  name: string;
  phone: string;
  amount: number;
  message?: string;
}
