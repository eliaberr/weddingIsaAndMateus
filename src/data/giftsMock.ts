import type { GiftCategory, GiftItem } from "@/types/wedding";
import { ASSETS } from "./weddingData";

export const STORAGE_KEY_GIFTS = "wedding_isa_matheus_gifts_v1";

export const GIFT_CATEGORIES: GiftCategory[] = [
  "Todos",
  "Cozinha",
  "Eletrodomésticos",
  "Quarto & Banho",
  "Casa & Sala",
  "Lua de Mel",
];

export const GIFTS_MOCK: GiftItem[] = [
  {
    id: 1,
    name: "Liquidificador Mondial Turbo Power",
    category: "Cozinha",
    description:
      "Motor potente com copo resistente e lâminas em inox para sucos, vitaminas e receitas do nosso dia a dia.",
    color: "Preto",
    price: 189,
    url: "https://www.amazon.com.br/s?k=Liquidificador+Mondial+Turbo+Power+Preto",
    urlImage: ASSETS.blenderPhoto,
    iconKey: "liquidificador",
    available: true,
    guestName: "",
    phone: "",
    deliveryMethod: null,
  },
  {
    id: 2,
    name: "Air Fryer Digital 5L",
    category: "Eletrodomésticos",
    description:
      "Fritadeira elétrica sem óleo com painel digital e cesto amplo antiaderente para refeições práticas e saudáveis.",
    color: "Preto Fosco",
    price: 469,
    url: "https://www.amazon.com.br/s?k=Air+Fryer+Digital+5L+Preto",
    urlImage: null,
    iconKey: "airfryer",
    available: true,
    guestName: "",
    phone: "",
    deliveryMethod: null,
  },
  {
    id: 3,
    name: "Jogo de Panelas Cerâmica 7 Peças",
    category: "Cozinha",
    description:
      "Conjunto com revestimento cerâmico antiaderente, tampas de vidro temperado e visual sofisticado para a cozinha.",
    color: "Bege Areia ou Grafite",
    price: 580,
    url: "https://www.amazon.com.br/s?k=Jogo+de+Panelas+Ceramica+7+Pecas",
    urlImage: null,
    iconKey: "panelas",
    available: true,
    guestName: "",
    phone: "",
    deliveryMethod: null,
  },
  {
    id: 4,
    name: "Cafeteira Espresso & Cápsulas",
    category: "Cozinha",
    description:
      "Perfeita para preparar cafés cremosos e compartilhar boas conversas todas as manhãs na nossa casa nova.",
    color: "Preto ou Inox",
    price: 540,
    url: "https://www.amazon.com.br/s?k=Cafeteira+Espresso+Capsulas+Inox",
    urlImage: null,
    iconKey: "cafeteira",
    available: true,
    guestName: "",
    phone: "",
    deliveryMethod: null,
  },
  {
    id: 5,
    name: "Aparelho de Jantar Porcelana (20 Peças)",
    category: "Cozinha",
    description:
      "Conjunto clássico com pratos rasos, fundos, de sobremesa, xícaras e pires para receber amigos e família.",
    color: "Branco com filete dourado",
    price: 430,
    url: "https://www.amazon.com.br/s?k=Aparelho+de+Jantar+Porcelana+20+Pecas",
    urlImage: null,
    iconKey: "jantar",
    available: true,
    guestName: "",
    phone: "",
    deliveryMethod: null,
  },
  {
    id: 6,
    name: "Jogo de Cama Queen Algodão 400 Fios",
    category: "Quarto & Banho",
    description:
      "Confeccionado em algodão macio de toque acetinado, com lençol de elástico, sobre-lençol e fronhas.",
    color: "Off-white ou Fendi",
    price: 375,
    url: "https://www.amazon.com.br/s?k=Jogo+de+Cama+Queen+400+Fios+Algodao",
    urlImage: null,
    iconKey: "cama",
    available: true,
    guestName: "",
    phone: "",
    deliveryMethod: null,
  },
  {
    id: 7,
    name: "Jogo de Toalhas Fio Egípcio (5 Peças)",
    category: "Quarto & Banho",
    description:
      "Toalhas encorpadas, macias e de alta absorção para trazer conforto de hotel ao nosso banheiro.",
    color: "Areia ou Branco",
    price: 235,
    url: "https://www.amazon.com.br/s?k=Jogo+de+Toalhas+Fio+Egipcio+5+Pecas",
    urlImage: null,
    iconKey: "toalhas",
    available: false,
    guestName: "Madrinha Ana",
    phone: "(11) 98765-4321",
    deliveryMethod: 1,
    message: "Que o lar de vocês seja sempre cheio de paz e alegria!",
  },
  {
    id: 8,
    name: "Micro-ondas 30L Inox Espelhado",
    category: "Eletrodomésticos",
    description:
      "Capacidade ideal para o dia a dia, funções rápidas de aquecimento e porta espelhada elegante.",
    color: "Inox",
    price: 729,
    url: "https://www.amazon.com.br/s?k=Micro-ondas+30L+Inox+Espelhado",
    urlImage: null,
    iconKey: "microondas",
    available: true,
    guestName: "",
    phone: "",
    deliveryMethod: null,
  },
  {
    id: 9,
    name: "Aspirador de Pó Robô 3 em 1",
    category: "Casa & Sala",
    description:
      "Varre, aspira e passa pano com sensores inteligentes para facilitar a rotina e deixar tudo sempre em ordem.",
    color: "Preto",
    price: 1150,
    url: "https://www.amazon.com.br/s?k=Aspirador+de+Po+Robo+3+em+1",
    urlImage: null,
    iconKey: "robo",
    available: true,
    guestName: "",
    phone: "",
    deliveryMethod: null,
  },
  {
    id: 10,
    name: "Faqueiro Aço Inox (42 Peças)",
    category: "Cozinha",
    description:
      "Talheres resistentes com acabamento polido e estojo organizador para refeições cotidianas e celebrações.",
    color: "Prata Polido",
    price: 295,
    url: "https://www.amazon.com.br/s?k=Faqueiro+Aco+Inox+42+Pecas",
    urlImage: null,
    iconKey: "faqueiro",
    available: true,
    guestName: "",
    phone: "",
    deliveryMethod: null,
  },
  {
    id: 11,
    name: "Conjunto de Taças de Cristal (12 Peças)",
    category: "Cozinha",
    description:
      "Taças elegantes para água e sucos, perfeitas para brindar cada nova conquista ao redor da mesa.",
    color: "Transparente",
    price: 210,
    url: "https://www.amazon.com.br/s?k=Conjunto+Tacas+Cristal+12+Pecas",
    urlImage: null,
    iconKey: "tacas",
    available: false,
    guestName: "Pedro & Júlia",
    phone: "(11) 99123-4567",
    deliveryMethod: 3,
    message: "Felicidades ao casal! Que Deus abençoe essa união.",
  },
  {
    id: 12,
    name: "Vaporizador Portátil de Roupas",
    category: "Casa & Sala",
    description:
      "Desamassa e higieniza roupas rapidamente direto no cabide, ótimo para o dia a dia e viagens.",
    color: "Branco e Rosé",
    price: 255,
    url: "https://www.amazon.com.br/s?k=Vaporizador+Portatil+de+Roupas",
    urlImage: null,
    iconKey: "ferro",
    available: true,
    guestName: "",
    phone: "",
    deliveryMethod: null,
  },
  {
    id: 13,
    name: 'Cota Smart TV 55" 4K para a Sala',
    category: "Casa & Sala",
    description:
      "Ajude a compor nossa sala de estar com uma cota para as noites de filme e séries em casa.",
    color: "Preto",
    price: 690,
    url: "https://www.amazon.com.br/s?k=Smart+TV+55+4K",
    urlImage: null,
    iconKey: "tv",
    available: true,
    guestName: "",
    phone: "",
    deliveryMethod: null,
  },
  {
    id: 14,
    name: "Passeio de Balão na Lua de Mel",
    category: "Lua de Mel",
    description:
      "Uma experiência inesquecível nas alturas ao nascer do sol — bem no clima do nosso símbolo favorito!",
    color: "Experiência",
    price: 480,
    url: "https://www.amazon.com.br/s?k=Vale+Presente+Viagem",
    urlImage: null,
    iconKey: "balao",
    available: true,
    guestName: "",
    phone: "",
    deliveryMethod: null,
  },
  {
    id: 15,
    name: "Jantar Romântico à Luz de Velas",
    category: "Lua de Mel",
    description:
      "Uma noite especial para celebrarmos juntos os primeiros capítulos da nossa vida de recém-casados.",
    color: "Experiência",
    price: 340,
    url: "https://www.amazon.com.br/s?k=Vale+Presente+Jantar+Romantico",
    urlImage: null,
    iconKey: "jantar-romantico",
    available: true,
    guestName: "",
    phone: "",
    deliveryMethod: null,
  },
];

interface StoredGiftEntry {
  id: number;
  available: boolean;
  guestName: string;
  phone: string;
  deliveryMethod: GiftItem["deliveryMethod"];
  message?: string;
}

export function loadGiftsFromStorage(): GiftItem[] {
  if (typeof window === "undefined") return GIFTS_MOCK;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_GIFTS);
    if (!raw) return GIFTS_MOCK;
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return GIFTS_MOCK;

    const map = new Map<number, StoredGiftEntry>();
    for (const entry of parsed) {
      if (entry && typeof entry === "object" && "id" in entry) {
        map.set(Number((entry as StoredGiftEntry).id), entry as StoredGiftEntry);
      }
    }

    return GIFTS_MOCK.map((base) => {
      const override = map.get(base.id);
      if (!override) return base;
      return {
        ...base,
        available: Boolean(override.available),
        guestName: override.guestName || "",
        phone: override.phone || "",
        deliveryMethod: override.deliveryMethod ?? null,
        message: override.message || "",
      };
    });
  } catch {
    return GIFTS_MOCK;
  }
}

export function saveGiftsToStorage(gifts: GiftItem[]): void {
  if (typeof window === "undefined") return;
  try {
    const compact: StoredGiftEntry[] = gifts.map((g) => ({
      id: g.id,
      available: g.available,
      guestName: g.guestName,
      phone: g.phone,
      deliveryMethod: g.deliveryMethod,
      message: g.message,
    }));
    window.localStorage.setItem(STORAGE_KEY_GIFTS, JSON.stringify(compact));
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

export function hasCustomGiftsStorage(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return Boolean(window.localStorage.getItem(STORAGE_KEY_GIFTS));
  } catch {
    return false;
  }
}

export function clearGiftsStorage(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(STORAGE_KEY_GIFTS);
  } catch {
    // Ignore storage errors
  }
}
