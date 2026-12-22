import { useId } from "react";
import type { HeroAppearance } from "@/lib/content/types";

/** Position des joues dans le repère d'une figure : joue proche (de face) et joue lointaine (de biais). */
export type FaceSpec = {
  near: { x: number; y: number; r: number };
  far: { x: number; y: number; r: number };
  /** Écrasement horizontal de la joue lointaine (visage de trois quarts). */
  squash: number;
};

/** Visage du héros dessiné (vue de face, repère 120 × 210). */
export const DRAWN_FACE: FaceSpec = { near: { x: 42, y: 72, r: 6 }, far: { x: 78, y: 72, r: 6 }, squash: 1 };

const STAR = "M0 -1 L0.29 -0.31 L1 -0.31 L0.43 0.12 L0.62 0.81 L0 0.4 L-0.62 0.81 L-0.43 0.12 L-1 -0.31 L-0.29 -0.31 Z";

/**
 * Maquillage de jeu, pensé pour les enfants : joues roses, paillettes, étoiles ou fleur
 * peintes comme au Kanaval. Rien d'un maquillage d'adulte (ni rouge à lèvres, ni fard).
 */
export function MakeupLayer({ makeup, face }: { makeup?: HeroAppearance["makeup"]; face: FaceSpec }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  if (!makeup || makeup === "none") return null;
  const { near: n, far: f, squash } = face;
  if (makeup === "blush") {
    return (
      <g aria-hidden="true">
        <defs>
          <radialGradient id={`bl${uid}`}>
            <stop offset="0%" stopColor="#F07C9C" stopOpacity=".55" />
            <stop offset="100%" stopColor="#F07C9C" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx={n.x} cy={n.y} rx={n.r * 1.25} ry={n.r} fill={`url(#bl${uid})`} />
        <ellipse cx={f.x} cy={f.y} rx={f.r * 1.25 * squash} ry={f.r} fill={`url(#bl${uid})`} />
      </g>
    );
  }
  if (makeup === "glitter") {
    const dots = (c: FaceSpec["near"], sx: number) =>
      [[-0.7, -0.5, 0.13], [-0.1, -0.85, 0.1], [0.5, -0.55, 0.12], [0.85, -0.05, 0.09], [0.1, -0.2, 0.08], [-0.45, 0.1, 0.08]].map(([dx, dy, r], i) => (
        <g key={i}>
          <circle cx={c.x + dx * c.r * sx} cy={c.y + dy * c.r} r={r * c.r} fill="#F3D58A" />
          <circle cx={c.x + dx * c.r * sx - r * c.r * 0.3} cy={c.y + dy * c.r - r * c.r * 0.3} r={r * c.r * 0.35} fill="#FFF8E6" />
        </g>
      ));
    return <g aria-hidden="true" opacity=".95">{dots(n, 1)}{dots(f, squash)}</g>;
  }
  if (makeup === "stars") {
    const s = n.r;
    return (
      <g aria-hidden="true" stroke="#17152D" strokeOpacity=".35" strokeWidth={s * 0.04}>
        <path d={STAR} transform={`translate(${n.x - s * 0.2} ${n.y - s * 0.35}) scale(${s * 0.55}) rotate(-12)`} fill="#E2BC7B" />
        <path d={STAR} transform={`translate(${n.x + s * 0.75} ${n.y + s * 0.35}) scale(${s * 0.32}) rotate(14)`} fill="#4A9B98" />
        <path d={STAR} transform={`translate(${n.x - s * 0.85} ${n.y + s * 0.45}) scale(${s * 0.24})`} fill="#B79CF0" />
      </g>
    );
  }
  // fleur d'hibiscus peinte sur la joue proche
  const s = n.r * 0.6;
  return (
    <g aria-hidden="true" transform={`translate(${n.x} ${n.y - n.r * 0.1})`}>
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} cx="0" cy={-s * 0.62} rx={s * 0.42} ry={s * 0.62} fill="#E0476B" stroke="#9E2445" strokeWidth={s * 0.05} transform={`rotate(${a})`} />
      ))}
      <circle r={s * 0.24} fill="#F3D58A" />
      <circle r={s * 0.09} cx={s * 0.08} cy={-s * 0.06} fill="#FFF8E6" />
    </g>
  );
}
