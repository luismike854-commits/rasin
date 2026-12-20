import { COMPANIONS } from "@/lib/content/options";
import { PAINTED_COMPANIONS } from "@/lib/content/art";

/** Compagnons d'aventure illustrés. Repère local : 80 × 80. */
export function CompanionFigure({ id, x = 0, y = 0, scale = 1 }: { id: string; x?: number; y?: number; scale?: number }) {
  const c = COMPANIONS.find((k) => k.id === id) ?? COMPANIONS[0];
  const t = `translate(${x} ${y}) scale(${scale})`;
  switch (c.shape) {
    case "bird":
      return (
        <g transform={t}>
          <path d="M30 40 Q10 20 4 34 Q16 34 26 44Z" fill="#6FBDBA" />
          <ellipse cx="40" cy="44" rx="16" ry="11" fill={c.color} />
          <circle cx="54" cy="36" r="9" fill="#33716F" />
          <path d="M62 35 L80 33 L62 38Z" fill="#17152D" />
          <circle cx="56" cy="34" r="2" fill="#fff" />
          <path d="M40 40 Q34 14 52 8 Q48 26 46 40Z" fill="#E2BC7B" opacity=".9" />
          <path d="M26 48 L14 60 L30 52Z" fill="#33716F" />
          <path d="M44 50 Q48 56 52 52" stroke="#C8553D" strokeWidth="3" fill="none" />
        </g>
      );
    case "donkey":
      return (
        <g transform={t}>
          <rect x="14" y="34" width="44" height="24" rx="12" fill={c.color} />
          <rect x="18" y="54" width="6" height="18" fill="#7A6A5A" />
          <rect x="48" y="54" width="6" height="18" fill="#7A6A5A" />
          <path d="M52 40 Q60 14 72 18 Q78 30 64 44Z" fill={c.color} />
          <path d="M60 18 L56 2 L64 14Z M68 18 L70 2 L74 16Z" fill="#7A6A5A" />
          <circle cx="66" cy="26" r="2" fill="#17152D" />
          <path d="M18 40 L22 30 L30 40 L36 30 L42 40" stroke="#C8553D" strokeWidth="4" fill="none" />
          <path d="M14 40 Q4 44 8 54" stroke="#7A6A5A" strokeWidth="3" fill="none" />
        </g>
      );
    case "gecko":
      return (
        <g transform={t}>
          <path d="M8 56 Q20 66 30 54 Q40 44 52 50 Q62 56 72 46" stroke={c.color} strokeWidth="10" fill="none" strokeLinecap="round" />
          <circle cx="72" cy="44" r="8" fill={c.color} />
          <circle cx="75" cy="41" r="2.5" fill="#17152D" />
          <path d="M34 50 l-6 -10 M46 48 l4 -10 M34 56 l-6 10 M48 54 l6 10" stroke={c.color} strokeWidth="4" strokeLinecap="round" />
          <circle cx="40" cy="50" r="2" fill="#E2BC7B" />
          <circle cx="56" cy="52" r="2" fill="#E2BC7B" />
        </g>
      );
    case "conch":
      return (
        <g transform={t}>
          <path d="M10 50 Q30 14 64 26 Q78 40 66 58 Q40 70 10 50Z" fill={c.color} />
          <path d="M20 48 Q36 30 60 34 M24 54 Q42 42 62 46" stroke="#fff" strokeWidth="2.5" fill="none" opacity=".7" />
          <path d="M64 26 L74 16 L70 30Z M70 40 L80 36 L72 46Z" fill="#E8C0B0" />
          <circle cx="56" cy="44" r="2.4" fill="#17152D" />
          <circle cx="46" cy="46" r="2.4" fill="#17152D" />
          <path d="M46 54 Q52 58 58 54" stroke="#7A2E2E" strokeWidth="2" fill="none" />
        </g>
      );
    case "kite":
      return (
        <g transform={t}>
          <path d="M40 2 L66 32 L40 62 L14 32Z" fill={c.color} />
          <path d="M40 2 L40 62 M14 32 L66 32" stroke="#C8553D" strokeWidth="2" />
          <path d="M40 2 L66 32 L40 32Z" fill="#6950B5" opacity=".7" />
          <path d="M40 62 Q30 70 44 74 Q54 78 40 84" stroke="#4A9B98" strokeWidth="3" fill="none" />
          <circle cx="34" cy="28" r="2.5" fill="#17152D" />
          <circle cx="46" cy="28" r="2.5" fill="#17152D" />
          <path d="M34 38 Q40 44 46 38" stroke="#17152D" strokeWidth="2" fill="none" />
        </g>
      );
    case "star":
    default:
      return (
        <g transform={t}>
          <circle cx="40" cy="40" r="26" fill={c.color} opacity=".25" />
          <path d="M40 10 L48 32 L72 32 L52 46 L60 70 L40 56 L20 70 L28 46 L8 32 L32 32Z" fill="#F0D7A6" stroke="#E2BC7B" strokeWidth="2" />
          <circle cx="34" cy="38" r="2.4" fill="#17152D" />
          <circle cx="46" cy="38" r="2.4" fill="#17152D" />
          <path d="M35 46 Q40 50 45 46" stroke="#17152D" strokeWidth="2" fill="none" />
        </g>
      );
  }
}

export function CompanionAvatar({ id, size = 64 }: { id: string; size?: number }) {
  const painted = PAINTED_COMPANIONS[id];
  if (painted) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={painted.rest} alt="" aria-hidden="true" width={size} height={size} style={{ objectFit: "contain", width: size, height: size }} />;
  }
  return (
    <svg viewBox="0 0 84 88" width={size} height={size} aria-hidden="true">
      <CompanionFigure id={id} />
    </svg>
  );
}
