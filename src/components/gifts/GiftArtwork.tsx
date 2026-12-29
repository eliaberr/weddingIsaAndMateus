import {
  BedDouble,
  Bot,
  Coffee,
  Compass,
  CookingPot,
  Flame,
  Gift,
  Heart,
  Microwave,
  Shirt,
  Sparkles,
  Tv,
  Utensils,
  UtensilsCrossed,
  Wine,
} from "lucide-react";
import type { GiftItem } from "@/types/wedding";

const ICON_MAP = {
  liquidificador: Gift,
  airfryer: Flame,
  panelas: CookingPot,
  cafeteira: Coffee,
  jantar: UtensilsCrossed,
  cama: BedDouble,
  toalhas: Sparkles,
  microondas: Microwave,
  robo: Bot,
  faqueiro: Utensils,
  tacas: Wine,
  ferro: Shirt,
  tv: Tv,
  balao: Compass,
  "jantar-romantico": Heart,
};

const TONE_MAP: Record<GiftItem["category"], string> = {
  Cozinha: "from-[#FBF1EA] to-[#EFE0D2] text-[#7C4F33]",
  Eletrodomésticos: "from-[#F5F2EE] to-[#E4DDD5] text-[#453A31]",
  "Quarto & Banho": "from-[#F2F6EC] to-[#DCE5D1] text-[#3F532E]",
  "Casa & Sala": "from-[#FBF6EC] to-[#ECDFC7] text-[#7C5C31]",
  "Lua de Mel": "from-[#FBF1EF] to-[#EED7D2] text-[#8B4840]",
};

interface GiftArtworkProps {
  item: GiftItem;
  compact?: boolean;
}

export default function GiftArtwork({ item, compact = false }: GiftArtworkProps) {
  if (item.urlImage) {
    return (
      <div
        className={`flex items-center justify-center bg-[radial-gradient(circle_at_50%_40%,#FFFFFF_0%,#F3EAE1_100%)] overflow-hidden ${
          compact
            ? "w-[104px] h-[86px] rounded-xl p-2 shrink-0 border border-[var(--border-subtle)]"
            : "w-full aspect-[4/3] p-5"
        }`}
      >
        <img
          src={item.urlImage}
          alt={item.name}
          className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
      </div>
    );
  }

  const Icon = ICON_MAP[item.iconKey] || Gift;
  const toneClasses = TONE_MAP[item.category] || TONE_MAP.Cozinha;

  return (
    <div
      className={`bg-gradient-to-br ${toneClasses} flex items-center justify-center overflow-hidden ${
        compact
          ? "w-[104px] h-[86px] rounded-xl p-2 shrink-0 border border-[var(--border-subtle)]"
          : "w-full aspect-[4/3] p-4"
      }`}
      aria-hidden="true"
    >
      <div
        className={`w-full h-full border border-[#7C5A42]/15 flex flex-col items-center justify-center gap-2.5 ${
          compact ? "rounded-lg" : "rounded-2xl"
        }`}
      >
        <div
          className={`rounded-full bg-white/85 shadow-[0_6px_18px_rgba(49,45,36,0.08)] flex items-center justify-center transition-transform duration-300 group-hover:scale-105 ${
            compact ? "w-12 h-12" : "w-20 h-20"
          }`}
        >
          <Icon className={compact ? "w-6 h-6" : "w-10 h-10"} strokeWidth={1.5} />
        </div>
        {!compact && (
          <span className="text-[11px] font-semibold tracking-[0.16em] uppercase opacity-80">
            {item.category}
          </span>
        )}
      </div>
    </div>
  );
}
