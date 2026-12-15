import type { CSSProperties } from "react";
import { isRed, rankLabel } from "@/lib/game/cards";
import type { Card, Suit } from "@/lib/game/types";

export function SuitIcon({ suit, className, style }: { suit: Suit; className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={className} style={style} aria-hidden fill="currentColor">
      {suit === "H" && (
        <path d="M50 90 C22 68 5 51 5 31 C5 16 16 6 29 6 C39 6 46 12 50 21 C54 12 61 6 71 6 C84 6 95 16 95 31 C95 51 78 68 50 90 Z" />
      )}
      {suit === "D" && <path d="M50 3 L86 50 L50 97 L14 50 Z" />}
      {suit === "S" && (
        <path d="M50 4 C40 22 6 38 6 61 C6 75 17 84 29 84 C38 84 44 80 47 75 C46 84 42 90 34 96 L66 96 C58 90 54 84 53 75 C56 80 62 84 71 84 C83 84 94 75 94 61 C94 38 60 22 50 4 Z" />
      )}
      {suit === "C" && (
        <>
          <circle cx="50" cy="28" r="20" />
          <circle cx="27" cy="58" r="20" />
          <circle cx="73" cy="58" r="20" />
          <path d="M42 45 L58 45 L58 62 L42 62 Z" />
          <path d="M46 58 C46 76 42 86 33 96 L67 96 C58 86 54 76 54 58 Z" />
        </>
      )}
    </svg>
  );
}

/* Standard pip layouts: [x%, y%, flipped] */
const PIPS: Record<number, [number, number, boolean?][]> = {
  2: [[50, 20], [50, 80, true]],
  3: [[50, 20], [50, 50], [50, 80, true]],
  4: [[32, 20], [68, 20], [32, 80, true], [68, 80, true]],
  5: [[32, 20], [68, 20], [50, 50], [32, 80, true], [68, 80, true]],
  6: [[32, 20], [68, 20], [32, 50], [68, 50], [32, 80, true], [68, 80, true]],
  7: [[32, 20], [68, 20], [50, 35], [32, 50], [68, 50], [32, 80, true], [68, 80, true]],
  8: [[32, 20], [68, 20], [50, 35], [32, 50], [68, 50], [50, 65, true], [32, 80, true], [68, 80, true]],
  9: [[32, 19], [68, 19], [32, 39.5], [68, 39.5], [50, 50], [32, 60.5, true], [68, 60.5, true], [32, 81, true], [68, 81, true]],
  10: [[32, 19], [68, 19], [50, 30], [32, 39.5], [68, 39.5], [32, 60.5, true], [68, 60.5, true], [50, 70, true], [32, 81, true], [68, 81, true]],
};

function Crown() {
  return (
    <svg viewBox="0 0 40 16" className="crown" fill="currentColor" aria-hidden>
      <path d="M2 14 L5 3 L13 10 L20 1 L27 10 L35 3 L38 14 Z" />
    </svg>
  );
}

export function PlayingCard({
  card,
  width,
  className = "",
  style,
}: {
  card: Card;
  width?: number | string;
  className?: string;
  style?: CSSProperties;
}) {
  const red = isRed(card.suit);
  const label = rankLabel(card.rank);
  const st: CSSProperties = { ...(width !== undefined ? ({ "--cw": typeof width === "number" ? `${width}px` : width } as CSSProperties) : {}), ...style };
  return (
    <div className={`pcard ${red ? "red" : ""} ${className}`} style={st} aria-label={`${label} of ${card.suit}`}>
      <div className="idx tl">
        <span>{label}</span>
        <SuitIcon suit={card.suit} />
      </div>
      <div className="idx br">
        <span>{label}</span>
        <SuitIcon suit={card.suit} />
      </div>
      {card.rank === 14 && (
        <>
          <SuitIcon suit={card.suit} className="ace" />
        </>
      )}
      {card.rank >= 11 && card.rank <= 13 && (
        <div className="court">
          <Crown />
          <span className="letter">{label}</span>
          <SuitIcon suit={card.suit} />
        </div>
      )}
      {card.rank <= 10 &&
        PIPS[card.rank].map(([x, y, f], i) => (
          <SuitIcon key={i} suit={card.suit} className={`pip ${f ? "flip" : ""}`} style={{ left: `${x}%`, top: `${y}%` }} />
        ))}
    </div>
  );
}

export function CardBack({ width, className = "", style }: { width?: number | string; className?: string; style?: CSSProperties }) {
  const st: CSSProperties = { ...(width !== undefined ? ({ "--cw": typeof width === "number" ? `${width}px` : width } as CSSProperties) : {}), ...style };
  return (
    <div className={`pcard back ${className}`} style={st} aria-label="Face-down card">
      <div className="medal">
        <span>I</span>
      </div>
    </div>
  );
}

const TONES: Record<string, { bg: string; fg: string; ring: string }> = {
  gold: { bg: "linear-gradient(160deg,#2a2416,#14110a)", fg: "#D6B46A", ring: "rgba(214,180,106,.6)" },
  ivory: { bg: "linear-gradient(160deg,#2b2b29,#151514)", fg: "#F5F0E6", ring: "rgba(245,240,230,.45)" },
  ruby: { bg: "linear-gradient(160deg,#3a1518,#1c0a0c)", fg: "#E06A70", ring: "rgba(224,106,112,.5)" },
  emerald: { bg: "linear-gradient(160deg,#123d32,#0a2019)", fg: "#7FD1B0", ring: "rgba(127,209,176,.5)" },
  sapphire: { bg: "linear-gradient(160deg,#16243d,#0b121f)", fg: "#8FB3F0", ring: "rgba(143,179,240,.5)" },
  onyx: { bg: "linear-gradient(160deg,#1f252c,#0d1014)", fg: "#A6AFB8", ring: "rgba(166,175,184,.45)" },
};
export const AVATAR_TONES = Object.keys(TONES);

export function Avatar({ avatar, size = 44, className = "" }: { avatar: string; size?: number; className?: string }) {
  const [suit, tone] = (avatar || "S-gold").split("-") as [Suit, string];
  const t = TONES[tone] ?? TONES.gold;
  return (
    <div
      className={`grid place-items-center rounded-full shrink-0 ${className}`}
      style={{ width: size, height: size, background: t.bg, boxShadow: `inset 0 0 0 1px ${t.ring}, 0 4px 14px rgba(0,0,0,.45)`, color: t.fg }}
    >
      <SuitIcon suit={["S", "H", "D", "C"].includes(suit) ? suit : "S"} style={{ width: size * 0.46, height: size * 0.46 }} />
    </div>
  );
}
