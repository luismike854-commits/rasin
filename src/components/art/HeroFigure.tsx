import type { HeroAppearance } from "@/lib/content/types";
import { PAINTED_HERO_TOP, paintedFace, paintedHeroLayerSpecs, paintedHeroSize } from "@/lib/content/art";
import { DRAWN_FACE, MakeupLayer } from "./Makeup";
import { canWearMakeup, drawnHair } from "@/lib/content/options";

/**
 * Héros illustré (vectoriel), dessiné uniquement à partir de la fiche de référence :
 * le même héros est donc reconnaissable sur toutes les pages. Repère local : 120 × 210.
 */
function shade(hex: string, amt: number): string {
  const n = parseInt(hex.slice(1), 16);
  const c = (v: number) => Math.max(0, Math.min(255, v + amt));
  const r = c((n >> 16) & 255), g = c((n >> 8) & 255), b = c(n & 255);
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, "0")}`;
}

function HairBack({ a }: { a: HeroAppearance }) {
  const c = a.hairColor;
  switch (a.hair) {
    case "afro":
      return <circle cx="60" cy="50" r="42" fill={c} />;
    case "puffs":
      return (
        <g fill={c}>
          <circle cx="24" cy="30" r="19" />
          <circle cx="96" cy="30" r="19" />
        </g>
      );
    case "braids":
      return (
        <g>
          <path d="M30 60 Q26 110 32 140" stroke={c} strokeWidth="9" fill="none" strokeLinecap="round" />
          <path d="M90 60 Q94 110 88 140" stroke={c} strokeWidth="9" fill="none" strokeLinecap="round" />
          <circle cx="32" cy="142" r="5" fill="#E2BC7B" />
          <circle cx="88" cy="142" r="5" fill="#E2BC7B" />
        </g>
      );
    case "locs":
      return (
        <g stroke={c} strokeWidth="8" strokeLinecap="round" fill="none">
          <path d="M30 50 Q22 90 28 118" />
          <path d="M40 40 Q34 90 38 112" />
          <path d="M80 40 Q86 90 82 112" />
          <path d="M90 50 Q98 90 92 118" />
        </g>
      );
    default:
      return null;
  }
}

function HairFront({ a }: { a: HeroAppearance }) {
  const c = a.hairColor;
  switch (a.hair) {
    case "afro":
      return <path d="M30 52 Q32 22 60 20 Q88 22 90 52 Q80 36 60 36 Q40 36 30 52Z" fill={c} />;
    case "puffs":
    case "braids":
    case "locs":
      return <path d="M29 56 Q30 22 60 21 Q90 22 91 56 Q84 38 60 37 Q36 38 29 56Z" fill={c} />;
    case "coils":
      return (
        <g fill={c}>
          <path d="M30 54 Q30 24 60 22 Q90 24 90 54 Q82 40 60 39 Q38 40 30 54Z" />
          {[34, 44, 54, 64, 74, 84].map((x, i) => (
            <circle key={x} cx={x} cy={i % 2 ? 26 : 30} r="7" />
          ))}
        </g>
      );
    case "bantu":
      return (
        <g fill={c}>
          <path d="M30 54 Q30 26 60 24 Q90 26 90 54 Q82 42 60 41 Q38 42 30 54Z" />
          {[[34, 32], [50, 20], [70, 20], [86, 32], [60, 30]].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="8" />
          ))}
        </g>
      );
    case "headwrap":
      return (
        <g>
          <path d="M26 56 Q22 14 60 12 Q98 14 94 56 Q84 36 60 35 Q36 36 26 56Z" fill="#C8553D" />
          <path d="M40 20 L44 52 M60 14 L60 36 M80 20 L76 52 M28 40 L92 40 M30 28 L90 28" stroke="#E2BC7B" strokeWidth="2.5" opacity=".9" />
          <path d="M82 16 Q104 2 100 26 Q96 14 82 22Z" fill="#C8553D" />
          <circle cx="86" cy="18" r="5" fill="#E2BC7B" />
        </g>
      );
    default:
      return null;
  }
}

function Outfit({ a }: { a: HeroAppearance }) {
  const c = a.outfitColor;
  const d = shade(c, -35);
  switch (a.outfit) {
    case "karabela":
      return (
        <g>
          <path d="M40 98 L80 98 L96 168 L24 168Z" fill={c} />
          <path d="M24 168 Q32 160 40 168 Q48 160 56 168 Q64 160 72 168 Q80 160 88 168 Q92 162 96 168 L96 172 L24 172Z" fill="#FFF8EC" />
          <path d="M42 98 Q60 112 78 98 L76 104 Q60 118 44 104Z" fill="#FFF8EC" />
          <path d="M34 140 L86 140" stroke="#FFF8EC" strokeWidth="3" strokeDasharray="4 3" />
        </g>
      );
    case "overalls":
      return (
        <g>
          <path d="M40 98 L80 98 L84 140 L36 140Z" fill="#F5E7CF" />
          <path d="M44 112 L76 112 L80 162 L40 162Z" fill={c} />
          <path d="M44 112 L42 98 M76 112 L78 98" stroke={c} strokeWidth="5" />
          <rect x="52" y="120" width="16" height="12" rx="2" fill={d} />
          <circle cx="47" cy="114" r="2.5" fill="#E2BC7B" />
          <circle cx="73" cy="114" r="2.5" fill="#E2BC7B" />
        </g>
      );
    case "tunic":
      return (
        <g>
          <path d="M38 98 L82 98 L88 158 L32 158Z" fill={c} />
          <path d="M50 98 L60 120 L70 98" fill="none" stroke="#E2BC7B" strokeWidth="3" />
          <path d="M33 148 L87 148" stroke="#E2BC7B" strokeWidth="4" />
          <path d="M36 142 l4 -4 l4 4 l4 -4 l4 4 l4 -4 l4 4 l4 -4 l4 4 l4 -4 l4 4 l4 -4 l4 4" stroke="#E2BC7B" strokeWidth="1.5" fill="none" />
        </g>
      );
    case "explorer":
      return (
        <g>
          <path d="M38 98 L82 98 L86 158 L34 158Z" fill={c} />
          <path d="M60 98 L60 158" stroke={d} strokeWidth="2" />
          <rect x="40" y="114" width="14" height="12" rx="2" fill={d} />
          <rect x="66" y="114" width="14" height="12" rx="2" fill={d} />
          <rect x="34" y="140" width="52" height="6" fill="#5A3A22" />
          <rect x="56" y="139" width="8" height="8" fill="#E2BC7B" />
        </g>
      );
    case "dress":
      return (
        <g>
          <path d="M42 98 L78 98 L82 128 L38 128Z" fill={c} />
          <path d="M38 126 L82 126 L94 150 L26 150Z" fill={shade(c, 25)} />
          <path d="M28 148 L92 148 L100 170 L20 170Z" fill={c} />
          <path d="M20 170 Q30 164 40 170 Q50 164 60 170 Q70 164 80 170 Q90 164 100 170" stroke="#FFF8EC" strokeWidth="2.5" fill="none" />
        </g>
      );
    case "shirt":
    default:
      return (
        <g>
          <path d="M38 98 L82 98 L84 146 L36 146Z" fill={c} />
          {[[46, 110], [66, 116], [52, 130], [72, 136], [44, 140]].map(([x, y]) => (
            <g key={`${x}${y}`} fill="#FFF8EC">
              <circle cx={x} cy={y} r="2.2" />
              <circle cx={x + 3} cy={y} r="1.6" />
              <circle cx={x - 3} cy={y} r="1.6" />
              <circle cx={x} cy={y + 3} r="1.6" />
              <circle cx={x} cy={y - 3} r="1.6" />
            </g>
          ))}
          <path d="M38 146 L82 146 L80 166 L64 166 L60 152 L56 166 L40 166Z" fill="#33716F" />
        </g>
      );
  }
}

export function HeroFigure({ a, x = 0, y = 0, scale = 1, flip = false }: { a: HeroAppearance; x?: number; y?: number; scale?: number; flip?: boolean }) {
  a = { ...a, hair: drawnHair(a.hair) }; // les coiffures du garçon peint prennent la plus proche
  const skin = a.skin;
  const skinDark = shade(skin, -28);
  const longDress = a.outfit === "karabela" || a.outfit === "dress";
  const transform = `translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})${flip ? " translate(-120 0)" : ""}`;
  return (
    <g transform={transform}>
      <ellipse cx="60" cy="206" rx="34" ry="5" fill="#000" opacity=".18" />
      <HairBack a={a} />
      <g transform={`translate(60 0) scale(${a.build === "slim" ? 0.88 : a.build === "round" ? 1.2 : 1} 1) translate(-60 0)`}>
      {a.accessory === "backpack" && <rect x="26" y="102" width="68" height="46" rx="12" fill="#B98F4E" stroke="#5A3A22" strokeWidth="2" />}
      {/* jambes */}
      <rect x="45" y={longDress ? 166 : 150} width="11" height={longDress ? 30 : 46} rx="5" fill={skinDark} />
      <rect x="64" y={longDress ? 166 : 150} width="11" height={longDress ? 30 : 46} rx="5" fill={skinDark} />
      <path d="M40 196 h18 v6 h-20 Z M62 196 h18 v6 h-18 Z" fill="#17152D" />
      {/* bras */}
      <path d="M40 102 Q24 124 28 146" stroke={skin} strokeWidth="10" strokeLinecap="round" fill="none" />
      <path d="M80 102 Q96 124 92 146" stroke={skin} strokeWidth="10" strokeLinecap="round" fill="none" />
      <Outfit a={a} />
      </g>
      {/* cou + tête */}
      <rect x="53" y="84" width="14" height="16" fill={skinDark} />
      <circle cx="60" cy="60" r="30" fill={skin} />
      <ellipse cx="30" cy="62" rx="5" ry="7" fill={skin} />
      <ellipse cx="90" cy="62" rx="5" ry="7" fill={skin} />
      {(a.hair === "braids" || a.hair === "puffs") && (
        <>
          <circle cx="30" cy="70" r="2.5" fill="#E2BC7B" />
          <circle cx="90" cy="70" r="2.5" fill="#E2BC7B" />
        </>
      )}
      <HairFront a={a} />
      {/* visage */}
      <ellipse cx="49" cy="62" rx="4.2" ry="5.2" fill="#1B1210" />
      <ellipse cx="71" cy="62" rx="4.2" ry="5.2" fill="#1B1210" />
      <circle cx="50.5" cy="60" r="1.6" fill="#fff" />
      <circle cx="72.5" cy="60" r="1.6" fill="#fff" />
      <path d="M44 53 Q49 50 54 53 M66 53 Q71 50 76 53" stroke={shade(a.hairColor, 10)} strokeWidth="2" fill="none" strokeLinecap="round" />
      <ellipse cx="42" cy="72" rx="5" ry="3" fill="#E78FB3" opacity=".35" />
      <ellipse cx="78" cy="72" rx="5" ry="3" fill="#E78FB3" opacity=".35" />
      <MakeupLayer makeup={canWearMakeup(a) ? a.makeup : undefined} face={DRAWN_FACE} />
      <path d="M58 66 Q60 70 62 66" stroke={skinDark} strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M50 76 Q60 85 70 76" stroke="#7A2E2E" strokeWidth="3" fill="#fff" strokeLinecap="round" />
      {a.accessory === "glasses" && (
        <g fill="none" stroke="#17152D" strokeWidth="2.5">
          <circle cx="49" cy="62" r="9" />
          <circle cx="71" cy="62" r="9" />
          <path d="M58 62 h4" />
        </g>
      )}
      {a.accessory === "strawhat" && (
        <g>
          <ellipse cx="60" cy="30" rx="48" ry="10" fill="#E2BC7B" stroke="#B98F4E" strokeWidth="2" />
          <path d="M34 30 Q36 6 60 6 Q84 6 86 30Z" fill="#E2BC7B" stroke="#B98F4E" strokeWidth="2" />
          <path d="M35 24 Q60 30 85 24" stroke="#C8553D" strokeWidth="5" fill="none" />
          <path d="M40 14 l40 0 M38 20 l44 0" stroke="#B98F4E" strokeWidth="1" opacity=".7" />
        </g>
      )}
      {a.accessory === "headband" && <path d="M30 44 Q60 26 90 44" stroke="#4A9B98" strokeWidth="6" fill="none" strokeLinecap="round" />}
      {a.accessory === "scarf" && (
        <g>
          <path d="M40 96 Q60 106 80 96 L80 104 Q60 114 40 104Z" fill="#6950B5" />
          <path d="M70 102 L78 132 L68 130Z" fill="#6950B5" />
          <path d="M50 101 l2 2 M60 104 l2 2 M70 101 l2 2" stroke="#E2BC7B" strokeWidth="2" />
        </g>
      )}
    </g>
  );
}

/**
 * Héros peint en SVG : calques superposés (corps, coiffure, accessoire) dans le cadre commun,
 * posé pieds en bas au centre de (x, y, height) ; `height` est la hauteur de la silhouette.
 */
export function PaintedHeroFigure({ a, cx, bottom, height, pose }: { a: HeroAppearance; cx: number; bottom: number; height: number; pose?: "move" }) {
  const { width: W, height: H } = paintedHeroSize(a);
  const k = height / (H - PAINTED_HERO_TOP);
  const w = W * k, h = H * k;
  return (
    <g>
      <g transform={`translate(${cx - w / 2} ${bottom - h}) scale(${k})`}>
        <PaintedLayers a={a} pose={pose} />
      </g>
    </g>
  );
}

/** Calques peints dans le repère du cadre : corps, maquillage, puis coiffure et accessoire. */
function PaintedLayers({ a, pose }: { a: HeroAppearance; pose?: "move" }) {
  const { width, height } = paintedHeroSize(a);
  const [body, ...rest] = paintedHeroLayerSpecs(a, pose);
  const { face, dx, dy } = paintedFace(a, pose);
  const img = (l: { src: string; dx?: number; dy?: number }) => <image key={l.src} href={l.src} x={l.dx ?? 0} y={l.dy ?? 0} width={width} height={height} />;
  return (
    <>
      {img(body)}
      <g transform={`translate(${dx} ${dy})`}><MakeupLayer makeup={canWearMakeup(a) ? a.makeup : undefined} face={face} /></g>
      {rest.map(img)}
    </>
  );
}

/** Gros plan sur le visage du héros peint (vignettes du maquillage). */
export function HeroFace({ a, size = 96, className }: { a: HeroAppearance; size?: number; className?: string }) {
  const { face, dx, dy } = paintedFace(a);
  const w = a.figure === "boy" ? 180 : 215;
  const x = face.near.x + dx - w * 0.42, y = face.near.y + dy - w * 0.7;
  return (
    <svg viewBox={`${x} ${y} ${w} ${w}`} width={size} height={size} className={className} aria-hidden="true">
      <PaintedLayers a={{ ...a, accessory: "none" }} />
    </svg>
  );
}

/** Portrait du héros (créateur, bibliothèque) : version peinte par défaut, ou dessinée. */
export function HeroAvatar({ a, size = 160, className, drawn = false }: { a: HeroAppearance; size?: number; className?: string; drawn?: boolean }) {
  const height = (size * 228) / 140;
  if (!drawn) {
    return (
      <span className={`relative inline-block ${className ?? ""}`} style={{ width: size, height }} aria-hidden="true">
        <svg viewBox={`0 0 ${paintedHeroSize(a).width} ${paintedHeroSize(a).height}`} preserveAspectRatio="xMidYMax meet" className="absolute inset-0 h-full w-full">
          <PaintedLayers a={a} />
        </svg>
      </span>
    );
  }
  return (
    <svg viewBox="-10 -14 140 228" width={size} height={height} className={className} role="img" aria-hidden="true">
      <HeroFigure a={a} />
    </svg>
  );
}
