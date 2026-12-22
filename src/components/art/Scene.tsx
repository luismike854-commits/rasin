import { useId, type ReactNode } from "react";
import type { HeroAppearance, SceneKey } from "@/lib/content/types";
import { PaintedHeroFigure } from "./HeroFigure";
import { CompanionFigure } from "./CompanionFigure";
import { PAINTED_COMPANIONS, paintedScene, type Box, type PaintedScene } from "@/lib/content/art";

/**
 * Décors RÈVORA : illustrations vectorielles originales composées à partir d'éléments haïtiens
 * reconnaissables (tap-taps peints, Citadelle, maisons Gingerbread, fer découpé, manguiers…).
 * Repère : 800 × 500.
 */

type Sky = "night" | "dusk" | "dawn" | "day" | "cosmic" | "warm" | "indoor-wood" | "indoor-stone" | "paper";

const SKIES: Record<Sky, [string, string, string]> = {
  night: ["#0F0E1F", "#221F40", "#3B2F6B"],
  dusk: ["#221F40", "#6950B5", "#E0875E"],
  dawn: ["#6950B5", "#E78FB3", "#F0D7A6"],
  day: ["#4A9B98", "#8FD0CC", "#F5E7CF"],
  cosmic: ["#0F0E1F", "#2E2A55", "#6950B5"],
  warm: ["#3A2218", "#8A5A2B", "#E2BC7B"],
  "indoor-wood": ["#2B1A12", "#5A3A22", "#8A5A2B"],
  "indoor-stone": ["#1E1C2A", "#3A3550", "#5A5470"],
  paper: ["#17152D", "#2C3E50", "#4A9B98"],
};

function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

function Stars({ n = 60, seed = 7, maxY = 300 }: { n?: number; seed?: number; maxY?: number }) {
  const r = rng(seed);
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const x = r() * 800, y = r() * maxY, rad = r() * 1.6 + 0.4;
        return <circle key={i} cx={x} cy={y} r={rad} fill="#F5E7CF" className={i % 4 === 0 ? "animate-twinkle" : undefined} style={{ animationDelay: `${(i % 7) * 0.4}s` }} />;
      })}
    </g>
  );
}

function Sparkle({ x, y, s = 1, c = "#E2BC7B" }: { x: number; y: number; s?: number; c?: string }) {
  return <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 -12 L3 -3 L12 0 L3 3 L0 12 L-3 3 L-12 0 L-3 -3Z" fill={c} className="animate-twinkle" />;
}

function Moon({ x = 640, y = 90, r = 38 }: { x?: number; y?: number; r?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r * 1.8} fill="#F5E7CF" opacity=".08" />
      <circle cx={x} cy={y} r={r} fill="#F5E7CF" />
      <circle cx={x - r * 0.3} cy={y - r * 0.2} r={r * 0.18} fill="#E8D4B0" />
      <circle cx={x + r * 0.25} cy={y + r * 0.3} r={r * 0.12} fill="#E8D4B0" />
    </g>
  );
}

function Hills({ colors = ["#2E2A55", "#221F40", "#17152D"], base = 360 }: { colors?: string[]; base?: number }) {
  return (
    <g>
      <path d={`M0 ${base} Q120 ${base - 90} 260 ${base - 30} T520 ${base - 50} T800 ${base - 70} V500 H0Z`} fill={colors[0]} />
      <path d={`M0 ${base + 40} Q160 ${base - 20} 340 ${base + 20} T800 ${base + 10} V500 H0Z`} fill={colors[1]} />
      <path d={`M0 ${base + 80} Q200 ${base + 50} 420 ${base + 75} T800 ${base + 70} V500 H0Z`} fill={colors[2]} />
    </g>
  );
}

function Sea({ y = 340, c1 = "#2F6FB5", c2 = "#4A9B98" }: { y?: number; c1?: string; c2?: string }) {
  return (
    <g>
      <rect x="0" y={y} width="800" height={500 - y} fill={c1} />
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M0 ${y + 20 + i * 34} Q50 ${y + 10 + i * 34} 100 ${y + 20 + i * 34} T200 ${y + 20 + i * 34} T300 ${y + 20 + i * 34} T400 ${y + 20 + i * 34} T500 ${y + 20 + i * 34} T600 ${y + 20 + i * 34} T700 ${y + 20 + i * 34} T800 ${y + 20 + i * 34}`} stroke={c2} strokeWidth="3" fill="none" opacity={0.6 - i * 0.1} />
      ))}
    </g>
  );
}

function Cloud({ x, y, s = 1, c = "#F5E7CF", o = 0.85 }: { x: number; y: number; s?: number; c?: string; o?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} fill={c}>
      <ellipse cx="0" cy="0" rx="50" ry="18" />
      <circle cx="-20" cy="-12" r="20" />
      <circle cx="12" cy="-18" r="24" />
      <circle cx="36" cy="-6" r="16" />
    </g>
  );
}

function Palm({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 0 Q8 -60 -4 -130" stroke="#5A3A22" strokeWidth="9" fill="none" />
      {[-70, -30, 10, 50, 90, 140].map((a) => (
        <path key={a} transform={`translate(-4 -130) rotate(${a})`} d="M0 0 Q30 -14 64 4 Q30 -4 0 0Z" fill="#3E8E4F" />
      ))}
      <circle cx="-2" cy="-124" r="6" fill="#8A5A2B" />
      <circle cx="6" cy="-122" r="6" fill="#8A5A2B" />
    </g>
  );
}

function Pine({ x, y, s = 1, c = "#1F4D3A" }: { x: number; y: number; s?: number; c?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-4" y="-20" width="8" height="22" fill="#5A3A22" />
      <path d="M0 -120 L30 -60 L14 -60 L38 -20 L-38 -20 L-14 -60 L-30 -60Z" fill={c} />
    </g>
  );
}

/** Tap-tap peint : carrosserie bariolée, fronton à lettres, motifs de poissons et de fleurs. */
function TapTap({ x, y, s = 1, fly = false, label = "BÈL ZETWAL" }: { x: number; y: number; s?: number; fly?: boolean; label?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {fly && (
        <g>
          <path d="M-20 70 Q-120 90 -220 60" stroke="#E2BC7B" strokeWidth="10" fill="none" opacity=".35" strokeLinecap="round" />
          <path d="M-20 80 Q-100 110 -180 100" stroke="#8C77D1" strokeWidth="6" fill="none" opacity=".45" strokeLinecap="round" />
          <ellipse cx="110" cy="96" rx="120" ry="14" fill="#E2BC7B" opacity=".25" />
        </g>
      )}
      <rect x="0" y="0" width="170" height="80" rx="10" fill="#E2BC7B" />
      <rect x="0" y="0" width="170" height="14" rx="6" fill="#C8553D" />
      <rect x="10" y="-14" width="150" height="14" rx="3" fill="#4A9B98" />
      <path d="M20 -14 l0 -10 M60 -14 l0 -12 M100 -14 l0 -8 M140 -14 l0 -12" stroke="#5A3A22" strokeWidth="3" />
      <rect x="22" y="-30" width="34" height="16" rx="3" fill="#6950B5" />
      <rect x="96" y="-28" width="40" height="14" rx="3" fill="#C8553D" />
      <path d="M170 18 L214 24 Q226 26 226 40 L226 80 L170 80Z" fill="#6950B5" />
      <path d="M176 24 L208 28 Q216 30 216 40 L216 48 L176 48Z" fill="#8FD0CC" />
      <rect x="10" y="20" width="36" height="26" rx="4" fill="#17152D" opacity=".75" />
      <rect x="54" y="20" width="36" height="26" rx="4" fill="#17152D" opacity=".75" />
      <rect x="98" y="20" width="36" height="26" rx="4" fill="#17152D" opacity=".75" />
      <rect x="0" y="52" width="170" height="10" fill="#4A9B98" />
      {[[22, 66], [62, 68], [102, 66], [142, 68]].map(([cx, cy], i) => (
        <g key={i}>
          <path d={`M${cx - 10} ${cy} Q${cx} ${cy - 8} ${cx + 10} ${cy} Q${cx} ${cy + 8} ${cx - 10} ${cy}Z`} fill={i % 2 ? "#C8553D" : "#6950B5"} />
          <path d={`M${cx + 10} ${cy} l6 -5 l0 10Z`} fill={i % 2 ? "#C8553D" : "#6950B5"} />
        </g>
      ))}
      <text x="85" y="10.5" textAnchor="middle" fontSize="10" fontWeight="800" fill="#F5E7CF" fontFamily="Georgia, serif" letterSpacing="2">{label}</text>
      <circle cx="224" cy="66" r="6" fill="#F0D7A6" />
      <circle cx="40" cy="84" r="16" fill="#17152D" />
      <circle cx="40" cy="84" r="7" fill="#E2BC7B" />
      <circle cx="186" cy="84" r="16" fill="#17152D" />
      <circle cx="186" cy="84" r="7" fill="#E2BC7B" />
      {[[14, 30], [70, 34], [118, 28]].map(([fx, fy]) => (
        <g key={fx} transform={`translate(${fx + 10} ${fy})`}>
          {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} transform={`rotate(${a})`} cx="0" cy="-5" rx="3" ry="5" fill="#E78FB3" />)}
          <circle r="3" fill="#E2BC7B" />
        </g>
      ))}
    </g>
  );
}

/** Citadelle : proue de pierre sur la crête, remparts crénelés. */
function Citadel({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-230 160 Q-120 40 0 20 Q120 40 230 160Z" fill="#3E6B3F" />
      <path d="M-110 30 L80 30 L150 60 L80 100 L-110 100Z" fill="#8A7A6A" />
      <path d="M80 30 L150 60 L80 100Z" fill="#6E6052" />
      <path d="M-110 30 L-110 22 L-100 22 L-100 30 L-86 30 L-86 22 L-76 22 L-76 30 L-62 30 L-62 22 L-52 22 L-52 30 L-38 30 L-38 22 L-28 22 L-28 30 L-14 30 L-14 22 L-4 22 L-4 30 L10 30 L10 22 L20 22 L20 30 L34 30 L34 22 L44 22 L44 30 L58 30 L58 22 L68 22 L68 30Z" fill="#9C8B79" />
      <rect x="-80" y="0" width="70" height="32" fill="#9C8B79" />
      <rect x="-70" y="10" width="10" height="14" fill="#17152D" opacity=".6" />
      <rect x="-40" y="10" width="10" height="14" fill="#17152D" opacity=".6" />
      {[-90, -60, -30, 0, 30, 60].map((cx) => <rect key={cx} x={cx} y="56" width="12" height="16" rx="2" fill="#17152D" opacity=".55" />)}
      <path d="M-110 100 L150 60" stroke="#5A5048" strokeWidth="2" opacity=".5" />
    </g>
  );
}

function CannonballPile({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  const rows = [5, 4, 3, 2, 1];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {rows.map((n, ri) => Array.from({ length: n }, (_, i) => (
        <circle key={`${ri}-${i}`} cx={i * 16 + ri * 8} cy={-ri * 14} r="8" fill="#3A3550" stroke="#5A5470" strokeWidth="1.5" />
      )))}
    </g>
  );
}

function MangoTree({ x, y, s = 1, glow = false }: { x: number; y: number; s?: number; glow?: boolean }) {
  const r = rng(11);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-18 0 Q-14 -80 -30 -140 M18 0 Q14 -80 34 -150 M0 0 L0 -160" stroke="#5A3A22" strokeWidth="22" strokeLinecap="round" fill="none" />
      <path d="M-40 4 Q0 -20 40 4" stroke="#5A3A22" strokeWidth="16" fill="none" />
      {[[-90, -170, 70], [0, -230, 90], [90, -170, 72], [-50, -250, 60], [60, -250, 62], [-130, -130, 48], [130, -130, 50]].map(([cx, cy, rr], i) => (
        <circle key={i} cx={cx} cy={cy} r={rr} fill={i % 2 ? "#2F5E36" : "#3E8E4F"} />
      ))}
      {Array.from({ length: 14 }, (_, i) => {
        const cx = (r() - 0.5) * 260, cy = -120 - r() * 160;
        return (
          <g key={i}>
            {glow && <circle cx={cx} cy={cy} r="16" fill="#F0A13A" opacity=".3" className="animate-twinkle" style={{ animationDelay: `${i * 0.3}s` }} />}
            <ellipse cx={cx} cy={cy} rx="8" ry="11" fill={glow ? "#F7C45A" : "#F0A13A"} />
            <path d={`M${cx} ${cy - 11} l2 -6`} stroke="#3E6B3F" strokeWidth="2" />
          </g>
        );
      })}
    </g>
  );
}

function LakouHouses({ y = 330 }: { y?: number }) {
  const houses = [[40, "#E78FB3"], [200, "#8FD0CC"], [600, "#F0D7A6"]] as const;
  return (
    <g>
      {houses.map(([hx, c]) => (
        <g key={hx} transform={`translate(${hx} ${y})`}>
          <rect x="0" y="0" width="120" height="70" fill={c} />
          <path d="M-10 4 L60 -40 L130 4Z" fill="#9AA5B1" />
          <path d="M0 -2 L60 -36 M30 -18 L60 -36 M90 -18" stroke="#7A8794" strokeWidth="2" />
          <rect x="48" y="26" width="24" height="44" fill="#5A3A22" />
          <rect x="12" y="20" width="22" height="20" fill="#4A9B98" />
          <rect x="86" y="20" width="22" height="20" fill="#4A9B98" />
          <path d="M12 30 h22 M86 30 h22" stroke="#33716F" strokeWidth="2" />
        </g>
      ))}
    </g>
  );
}

function Lantern({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx="0" cy="10" r="26" fill="#F0D7A6" opacity=".25" className="animate-twinkle" />
      <path d="M-10 0 L10 0 L14 24 L-14 24Z" fill="#C9C2BA" stroke="#8A8A8A" />
      <rect x="-8" y="4" width="16" height="16" fill="#F7C45A" />
      <path d="M0 0 L0 -12" stroke="#8A8A8A" strokeWidth="2" />
    </g>
  );
}

/** Maison Gingerbread : toit pentu, tourelle, véranda à dentelle de bois. */
function Gingerbread({ x, y, s = 1, extra = 0 }: { x: number; y: number; s?: number; extra?: number }) {
  const lace = Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${-150 + i * 25} 70 q12 16 25 0`} stroke="#F5E7CF" strokeWidth="3" fill="none" />);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {extra > 0 && (
        <g>
          <rect x="60" y={-180 - extra * 60} width="60" height={100 + extra * 60} fill="#E78FB3" />
          <path d={`M50 ${-180 - extra * 60} L90 ${-250 - extra * 60} L130 ${-180 - extra * 60}Z`} fill="#6950B5" />
          <rect x="78" y={-150 - extra * 60} width="24" height="34" rx="12" fill="#F7C45A" />
          <path d={`M60 ${-120 - extra * 30} h60`} stroke="#F5E7CF" strokeWidth="3" strokeDasharray="6 4" />
        </g>
      )}
      <rect x="-150" y="-40" width="300" height="200" fill="#F0D7A6" />
      <path d="M-170 -40 L0 -200 L170 -40Z" fill="#C8553D" />
      <path d="M-120 -40 L0 -160 L120 -40" stroke="#F5E7CF" strokeWidth="4" fill="none" strokeDasharray="10 6" />
      <rect x="-200" y="-90" width="70" height="250" fill="#8FD0CC" />
      <path d="M-210 -90 L-165 -170 L-120 -90Z" fill="#6950B5" />
      <rect x="-180" y="-60" width="30" height="46" rx="15" fill="#F7C45A" />
      {[-110, -40, 30, 100].map((wx) => (
        <g key={wx}>
          <rect x={wx} y="-10" width="34" height="60" fill="#F7C45A" />
          <rect x={wx - 8} y="-10" width="8" height="60" fill="#2F6FB5" />
          <rect x={wx + 34} y="-10" width="8" height="60" fill="#2F6FB5" />
        </g>
      ))}
      <rect x="-160" y="70" width="320" height="10" fill="#F5E7CF" />
      {lace}
      {[-150, -90, -30, 30, 90, 150].map((px) => <rect key={px} x={px - 3} y="80" width="6" height="80" fill="#F5E7CF" />)}
      <rect x="-20" y="96" width="40" height="64" fill="#5A3A22" />
      <rect x="-170" y="160" width="340" height="12" fill="#5A3A22" />
    </g>
  );
}

/** Oiseau en fer découpé (Noailles) : silhouette martelée et ajourée. */
function MetalBird({ x, y, s = 1, rot = 0, c = "#B98F4E" }: { x: number; y: number; s?: number; rot?: number; c?: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <path d="M0 0 Q30 -40 70 -30 Q50 -10 60 0 Q90 -10 110 6 Q80 14 60 12 Q40 30 10 24 Q-10 20 -30 30 Q-20 10 0 0Z" fill={c} stroke="#5A3A22" strokeWidth="2" />
      <circle cx="96" cy="4" r="2.5" fill="#17152D" />
      {[[30, -10], [44, -18], [20, 10], [40, 14]].map(([hx, hy]) => <circle key={`${hx}${hy}`} cx={hx} cy={hy} r="3.5" fill="#17152D" opacity=".55" />)}
      <path d="M10 6 Q30 2 50 8 M30 -20 Q44 -24 56 -22" stroke="#F0D7A6" strokeWidth="1.5" fill="none" opacity=".7" />
    </g>
  );
}

function TreeOfLife({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill="#B98F4E" stroke="#5A3A22" strokeWidth="2">
      <path d="M-8 0 L-6 -120 L6 -120 L8 0Z" />
      {[-110, -80, -50].map((yy, i) => (
        <g key={yy}>
          <path d={`M0 ${yy} Q-${50 + i * 10} ${yy - 30} -${70 + i * 10} ${yy - 10}`} fill="none" strokeWidth="6" stroke="#B98F4E" />
          <path d={`M0 ${yy} Q${50 + i * 10} ${yy - 30} ${70 + i * 10} ${yy - 10}`} fill="none" strokeWidth="6" stroke="#B98F4E" />
          <circle cx={-(70 + i * 10)} cy={yy - 10} r="10" />
          <circle cx={70 + i * 10} cy={yy - 10} r="10" />
        </g>
      ))}
      <circle cx="0" cy="-130" r="18" />
    </g>
  );
}

function Kite({ x, y, s = 1, c1 = "#E2BC7B", c2 = "#6950B5" }: { x: number; y: number; s?: number; c1?: string; c2?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}><g className="animate-float">
      <path d="M0 -30 L22 0 L0 30 L-22 0Z" fill={c1} />
      <path d="M0 -30 L22 0 L0 0Z" fill={c2} />
      <path d="M0 30 Q-10 50 6 62 Q18 74 2 90" stroke="#F5E7CF" strokeWidth="2" fill="none" />
    </g></g>
  );
}

function OpenBook({ x, y, s = 1, glow = true }: { x: number; y: number; s?: number; glow?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {glow && <ellipse cx="0" cy="-20" rx="190" ry="90" fill="#E2BC7B" opacity=".18" />}
      <path d="M0 0 Q-80 -30 -170 -10 L-170 70 Q-80 50 0 80Z" fill="#F5E7CF" />
      <path d="M0 0 Q80 -30 170 -10 L170 70 Q80 50 0 80Z" fill="#FFF8EC" />
      <path d="M0 0 L0 80" stroke="#E8D4B0" strokeWidth="3" />
      <path d="M-170 70 Q-80 50 0 80 Q80 50 170 70 L170 80 Q80 62 0 92 Q-80 62 -170 80Z" fill="#6950B5" />
      {glow && [[-90, -60], [-30, -90], [40, -80], [100, -50], [10, -120]].map(([sx, sy], i) => <Sparkle key={i} x={sx} y={sy} s={0.8 + (i % 2) * 0.4} />)}
    </g>
  );
}

function Notes({ seed = 3, n = 10, y0 = 40, y1 = 260 }: { seed?: number; n?: number; y0?: number; y1?: number }) {
  const r = rng(seed);
  return (
    <g fill="#E2BC7B">
      {Array.from({ length: n }, (_, i) => {
        const x = r() * 760 + 20, y = y0 + r() * (y1 - y0);
        return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${(r() - 0.5) * 30})`}><g className="animate-float" style={{ animationDelay: `${i * 0.4}s` }}>
            <ellipse cx="0" cy="12" rx="7" ry="5" />
            <rect x="5" y="-14" width="2.5" height="26" />
            {i % 2 === 0 && <path d="M7.5 -14 Q18 -10 16 0" stroke="#E2BC7B" strokeWidth="3" fill="none" />}
          </g></g>
        );
      })}
    </g>
  );
}

function Waterfall() {
  return (
    <g>
      <path d="M0 120 Q200 60 400 130 T800 100 V500 H0Z" fill="#2F5E36" />
      <path d="M330 120 L470 120 L460 330 L340 330Z" fill="#8FD0CC" opacity=".85" />
      {[350, 380, 410, 440].map((wx) => <path key={wx} d={`M${wx} 120 L${wx - 4} 330`} stroke="#F5E7CF" strokeWidth="3" opacity=".6" />)}
      <ellipse cx="400" cy="350" rx="230" ry="50" fill="#4A9B98" />
      <ellipse cx="400" cy="345" rx="180" ry="32" fill="#6FBDBA" />
      <ellipse cx="400" cy="440" rx="300" ry="50" fill="#33716F" />
      <ellipse cx="400" cy="435" rx="240" ry="34" fill="#4A9B98" />
      {[[120, 220], [680, 200], [60, 300], [740, 290]].map(([fx, fy], i) => (
        <circle key={i} cx={fx} cy={fy} r="70" fill={i % 2 ? "#3E8E4F" : "#2F5E36"} />
      ))}
    </g>
  );
}

/** Marché en Fer : halles rouge et vert, tours à coupoles. */
function IronMarket() {
  return (
    <g>
      <rect x="0" y="380" width="800" height="120" fill="#B98F4E" />
      <rect x="90" y="200" width="620" height="180" fill="#C8553D" />
      <rect x="90" y="200" width="620" height="20" fill="#3E8E4F" />
      {Array.from({ length: 10 }, (_, i) => (
        <g key={i}>
          <path d={`M${110 + i * 60} 380 L${110 + i * 60} 270 Q${130 + i * 60} 240 ${150 + i * 60} 270 L${150 + i * 60} 380`} fill="#17152D" opacity=".5" />
          <path d={`M${110 + i * 60} 270 Q${130 + i * 60} 240 ${150 + i * 60} 270`} stroke="#3E8E4F" strokeWidth="4" fill="none" />
        </g>
      ))}
      {[340, 420].map((tx) => (
        <g key={tx}>
          <rect x={tx} y="110" width="40" height="100" fill="#C8553D" />
          <path d={`M${tx - 6} 110 Q${tx + 20} 60 ${tx + 46} 110Z`} fill="#3E8E4F" />
          <path d={`M${tx + 20} 70 L${tx + 20} 50`} stroke="#E2BC7B" strokeWidth="3" />
          <circle cx={tx + 20} cy="150" r="10" fill="#F0D7A6" />
        </g>
      ))}
      {[[60, 420, "#F0A13A"], [180, 430, "#3E8E4F"], [560, 425, "#E78FB3"], [690, 430, "#F0A13A"]].map(([bx, by, c], i) => (
        <g key={i}>
          <ellipse cx={bx as number} cy={by as number} rx="40" ry="16" fill="#8A5A2B" />
          {[-20, -6, 8, 22].map((d) => <circle key={d} cx={(bx as number) + d} cy={(by as number) - 10} r="8" fill={c as string} />)}
        </g>
      ))}
    </g>
  );
}

function Mask({ x, y, s = 1, c = "#C8553D", c2 = "#E2BC7B", rot = 0 }: { x: number; y: number; s?: number; c?: string; c2?: string; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><g className="animate-float">
      <path d="M-40 -30 Q0 -70 40 -30 Q50 20 0 50 Q-50 20 -40 -30Z" fill={c} />
      <path d="M-40 -30 L-60 -60 L-30 -44Z M40 -30 L60 -60 L30 -44Z" fill={c2} />
      <ellipse cx="-16" cy="-6" rx="10" ry="7" fill="#17152D" />
      <ellipse cx="16" cy="-6" rx="10" ry="7" fill="#17152D" />
      <path d="M-20 22 Q0 34 20 22" stroke={c2} strokeWidth="4" fill="none" />
      <path d="M-30 -30 Q0 -44 30 -30" stroke={c2} strokeWidth="4" fill="none" />
      <circle cx="0" cy="8" r="5" fill={c2} />
    </g></g>
  );
}

function Boat({ x, y, s = 1, c = "#C8553D" }: { x: number; y: number; s?: number; c?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-60 0 L60 0 L44 22 L-44 22Z" fill={c} />
      <path d="M-60 0 L60 0 L56 6 L-56 6Z" fill="#4A9B98" />
      <path d="M0 0 L0 -70" stroke="#5A3A22" strokeWidth="4" />
      <path d="M2 -68 L44 -10 L2 -10Z" fill="#F5E7CF" />
    </g>
  );
}

function Flamingo({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 0 L0 -40 M0 -40 L-8 -30" stroke="#E78FB3" strokeWidth="3" fill="none" />
      <ellipse cx="4" cy="-50" rx="18" ry="11" fill="#E78FB3" />
      <path d="M16 -54 Q26 -80 14 -92" stroke="#E78FB3" strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M14 -92 L24 -88 L16 -84Z" fill="#17152D" />
    </g>
  );
}

function FutureCity() {
  return (
    <g>
      {[[40, 160, 90, "#33716F"], [150, 110, 80, "#4A9B98"], [250, 190, 70, "#6950B5"], [520, 130, 90, "#4A9B98"], [630, 90, 70, "#33716F"], [700, 170, 90, "#6950B5"]].map(([tx, ty, w, c], i) => (
        <g key={i}>
          <rect x={tx as number} y={ty as number} width={w as number} height={420 - (ty as number)} rx="14" fill={c as string} />
          {Array.from({ length: 4 }, (_, k) => (
            <g key={k}>
              <rect x={(tx as number) + 10} y={(ty as number) + 20 + k * 50} width={(w as number) - 20} height="12" rx="6" fill="#3E8E4F" />
              <circle cx={(tx as number) + 18} cy={(ty as number) + 16 + k * 50} r="6" fill="#F0A13A" />
              <circle cx={(tx as number) + (w as number) - 20} cy={(ty as number) + 14 + k * 50} r="7" fill="#E78FB3" />
            </g>
          ))}
          <path d={`M${tx} ${ty} l${(w as number) / 2} -18 l${(w as number) / 2} 18`} fill="#17152D" stroke="#E2BC7B" strokeWidth="2" />
        </g>
      ))}
      <rect x="0" y="420" width="800" height="80" fill="#1F4E5A" />
      <path d="M0 440 H800" stroke="#E2BC7B" strokeWidth="3" strokeDasharray="20 14" />
      <Sparkle x={360} y={60} />
      <Sparkle x={460} y={100} s={0.7} />
    </g>
  );
}

function Whirlwind({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity=".9">
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <ellipse key={i} cx={(i % 2 ? 8 : -8) * (i / 2)} cy={-i * 38} rx={18 + i * 16} ry={7 + i * 3} fill="none" stroke="#F0D7A6" strokeWidth={4 - i * 0.4} opacity={0.35 + i * 0.1} />
      ))}
      <path d="M-10 0 Q30 -100 -40 -200 Q60 -150 90 -210" stroke="#E2BC7B" strokeWidth="3" fill="none" opacity=".6" />
    </g>
  );
}

function Fish({ x, y, s = 1, c = "#E2BC7B" }: { x: number; y: number; s?: number; c?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse rx="16" ry="8" fill={c} />
      <path d="M14 0 L28 -9 L28 9Z" fill={c} />
      <circle cx="-8" cy="-2" r="2" fill="#17152D" />
    </g>
  );
}

function Turtle({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="-34" cy="-14" rx="16" ry="6" fill="#8FB56A" transform="rotate(-30 -34 -14)" />
      <ellipse cx="34" cy="-14" rx="16" ry="6" fill="#8FB56A" transform="rotate(30 34 -14)" />
      <ellipse cx="0" cy="0" rx="34" ry="24" fill="#8A5A2B" />
      <path d="M-20 -8 L0 -18 L20 -8 L14 12 L-14 12Z" fill="#B98F4E" />
      <circle cx="0" cy="-30" r="10" fill="#8FB56A" />
    </g>
  );
}

function Coral({ x, y, s = 1, c = "#E78FB3" }: { x: number; y: number; s?: number; c?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={c} strokeWidth="8" strokeLinecap="round" fill="none">
      <path d="M0 0 V-60 M0 -30 Q-20 -40 -24 -70 M0 -40 Q22 -50 26 -80" />
    </g>
  );
}

function Underwater({ dark = false }: { dark?: boolean }) {
  return (
    <g>
      <rect width="800" height="500" fill={dark ? "#123247" : "#1F6A8A"} />
      {[120, 300, 520, 680].map((rx, i) => (
        <path key={i} d={`M${rx} 0 L${rx + 60} 0 L${rx + 160} 500 L${rx + 40} 500Z`} fill="#8FD0CC" opacity={dark ? 0.05 : 0.12} />
      ))}
      <path d="M0 430 Q200 400 400 430 T800 420 V500 H0Z" fill="#C9B07A" opacity=".8" />
      {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={40 + i * 55} cy={60 + ((i * 97) % 300)} r={2 + (i % 3)} fill="#F5E7CF" opacity=".4" />)}
    </g>
  );
}

function Comets() {
  return (
    <g>
      {[[100, 80], [300, 40], [520, 120], [700, 60], [200, 200]].map(([cx, cy], i) => (
        <g key={i} transform={`translate(${cx} ${cy}) rotate(25)`}>
          <path d="M0 0 L-120 -4 L-120 4Z" fill="#E2BC7B" opacity=".5" />
          <circle r="8" fill="#F5E7CF" />
        </g>
      ))}
    </g>
  );
}

type SceneDef = {
  sky: Sky;
  stars?: boolean;
  moon?: boolean | { x: number; y: number };
  hero?: { x: number; y: number; s: number; flip?: boolean };
  companion?: { x: number; y: number; s: number };
  /** Héros peint posé sur ce décor dessiné, s'il doit être placé ailleurs que le héros dessiné. */
  paintedHero?: { cx: number; bottom: number; height: number };
  /** Premier plan dessiné par-dessus le héros (bord d'un bateau…). */
  front?: () => ReactNode;
  draw: () => ReactNode;
};

const SCENES: Record<SceneKey, SceneDef> = {
  "lakou-night": {
    sky: "night", stars: true, moon: { x: 680, y: 80 },
    draw: () => (<><Hills base={330} colors={["#2E2A55", "#2F3E36", "#2B241C"]} /><LakouHouses y={300} /><MangoTree x={420} y={430} s={0.7} /><Lantern x={330} y={300} /><Lantern x={520} y={290} s={0.8} /></>),
    hero: { x: 560, y: 280, s: 0.95 }, companion: { x: 690, y: 400, s: 0.9 },
  },
  "taptap-street": {
    sky: "night", stars: true, moon: true,
    draw: () => (<><Hills base={300} /><LakouHouses y={270} /><rect x="0" y="420" width="800" height="80" fill="#2B241C" /><TapTap x={120} y={320} s={1} /><Palm x={760} y={430} s={0.9} /><Kite x={520} y={140} s={0.8} /></>),
    hero: { x: 470, y: 260, s: 0.9 }, companion: { x: 580, y: 380, s: 0.9 },
  },
  "taptap-sky": {
    sky: "cosmic", stars: true, moon: { x: 660, y: 100 },
    draw: () => (<><Hills base={420} colors={["#221F40", "#17152D", "#0F0E1F"]} />{[80, 160, 240, 330, 430, 520].map((lx, i) => <circle key={lx} cx={lx} cy={430 + (i % 2) * 10} r="3" fill="#F0D7A6" />)}<TapTap x={170} y={200} s={1.2} fly /><Cloud x={620} y={300} s={0.8} o={0.3} /></>),
    hero: { x: 440, y: 120, s: 0.7 }, companion: { x: 520, y: 150, s: 0.7 },
  },
  "cloud-market": {
    sky: "dusk", stars: true,
    draw: () => (<>{[[150, 330], [400, 360], [650, 330]].map(([cx, cy], i) => (<g key={i}><Cloud x={cx} y={cy} s={2.2} /><rect x={cx - 50} y={cy - 110} width="100" height="70" fill={["#6950B5", "#C8553D", "#4A9B98"][i]} /><path d={`M${cx - 60} ${cy - 110} L${cx} ${cy - 150} L${cx + 60} ${cy - 110}Z`} fill="#E2BC7B" />{[0, 1, 2].map((k) => <circle key={k} cx={cx - 25 + k * 25} cy={cy - 60} r="9" fill="#F5E7CF" opacity=".8" />)}</g>))}<Sparkle x={260} y={80} /><Sparkle x={540} y={60} s={0.7} /></>),
    hero: { x: 470, y: 190, s: 0.75 }, companion: { x: 600, y: 250, s: 0.8 },
  },
  "milk-river": {
    sky: "cosmic", stars: true, moon: { x: 120, y: 90 },
    draw: () => (<><path d="M0 330 Q200 260 400 320 T800 300 L800 420 Q600 400 400 440 T0 430Z" fill="#F5E7CF" opacity=".9" />{[[200, 350], [520, 360], [660, 330]].map(([bx, by], i) => <Boat key={i} x={bx} y={by} s={0.5} c="#E2BC7B" />)}{[[300, 340], [420, 380], [580, 390]].map(([fx, fy], i) => <g key={i}><circle cx={fx} cy={fy} r="14" fill="#F7C45A" opacity=".35" /><ellipse cx={fx} cy={fy} rx="12" ry="6" fill="#F7C45A" /></g>)}<TapTap x={260} y={230} s={0.8} fly /></>),
    hero: { x: 560, y: 120, s: 0.65 }, companion: { x: 640, y: 170, s: 0.7 },
  },
  "comet-storm": {
    sky: "cosmic", stars: true,
    draw: () => (<><Comets /><TapTap x={200} y={230} s={1} fly /><g fill="#E2BC7B" fontFamily="Georgia, serif" fontWeight="800" fontSize="28">{["B", "È", "L", "Z", "W"].map((l, i) => <text key={i} x={120 + i * 130} y={110 + (i % 2) * 60} transform={`rotate(${(i - 2) * 12} ${120 + i * 130} ${110 + (i % 2) * 60})`}>{l}</text>)}</g></>),
    hero: { x: 540, y: 200, s: 0.7 }, companion: { x: 640, y: 130, s: 0.7 },
  },
  "citadel-mountain": {
    sky: "dawn", moon: false,
    draw: () => (<><Cloud x={120} y={120} s={1.2} o={0.6} /><Cloud x={650} y={90} s={1} o={0.5} /><Citadel x={400} y={160} s={1.15} /><path d="M0 330 Q200 280 400 320 T800 310 V500 H0Z" fill="#2F5E36" /><path d="M0 400 Q240 360 480 400 T800 390 V500 H0Z" fill="#3E8E4F" /><path d="M260 500 Q330 430 400 410 Q470 390 520 330" stroke="#B98F4E" strokeWidth="10" fill="none" opacity=".6" /><Palm x={80} y={470} s={0.8} /></>),
    hero: { x: 560, y: 290, s: 0.85 }, companion: { x: 670, y: 400, s: 0.85 },
  },
  "citadel-inside": {
    sky: "indoor-stone",
    draw: () => (<><rect x="0" y="380" width="800" height="120" fill="#3A3550" />{[60, 260, 460, 660].map((ax) => <path key={ax} d={`M${ax} 380 L${ax} 160 Q${ax + 50} 90 ${ax + 100} 160 L${ax + 100} 380`} fill="#17152D" opacity=".55" />)}<path d="M330 380 L330 190 Q400 120 470 190 L470 380Z" fill="#E2BC7B" opacity=".85" /><path d="M340 380 L340 196 Q400 134 460 196 L460 380Z" fill="#F0D7A6" opacity=".5" /><CannonballPile x={90} y={440} s={1.1} /><CannonballPile x={640} y={440} s={0.9} />{[[200, 200], [600, 200]].map(([tx, ty], i) => <g key={i}><rect x={tx - 4} y={ty} width="8" height="40" fill="#5A3A22" /><path d={`M${tx} ${ty - 30} Q${tx + 14} ${ty - 10} ${tx} ${ty} Q${tx - 14} ${ty - 10} ${tx} ${ty - 30}Z`} fill="#F0A13A" className="animate-twinkle" /></g>)}</>),
    hero: { x: 520, y: 270, s: 0.9 }, companion: { x: 250, y: 390, s: 0.85 },
  },
  "citadel-summit": {
    sky: "day",
    draw: () => (<><Sea y={300} c1="#2F6FB5" c2="#8FD0CC" /><Cloud x={180} y={140} s={1.3} /><Cloud x={600} y={100} s={1} /><path d="M0 360 L800 330 L800 500 L0 500Z" fill="#8A7A6A" /><path d="M0 360 L800 330" stroke="#9C8B79" strokeWidth="14" /><g transform="translate(100 330)"><rect x="0" y="-16" width="130" height="22" rx="10" fill="#17152D" /><circle cx="0" cy="-5" r="18" fill="#3A3550" /></g><MetalBird x={560} y={140} s={0.6} c="#E2BC7B" /></>),
    hero: { x: 420, y: 160, s: 0.95 }, companion: { x: 560, y: 280, s: 0.9 },
  },
  "mango-tree": {
    sky: "dusk", stars: true, moon: { x: 120, y: 80 },
    draw: () => (<><Hills base={360} colors={["#2E2A55", "#2F3E36", "#2B241C"]} /><MangoTree x={300} y={460} s={1.05} glow /><Lantern x={560} y={300} /></>),
    hero: { x: 520, y: 260, s: 0.95 }, companion: { x: 650, y: 380, s: 0.85 },
  },
  "mango-roots": {
    sky: "warm",
    draw: () => (<><rect x="0" y="0" width="800" height="90" fill="#3E8E4F" /><path d="M0 90 H800" stroke="#2F5E36" strokeWidth="8" />{[100, 250, 400, 550, 700].map((rx, i) => <path key={rx} d={`M400 90 Q${rx} ${200 + i * 20} ${rx + (i - 2) * 20} 480`} stroke="#5A3A22" strokeWidth={18 - Math.abs(i - 2) * 4} fill="none" strokeLinecap="round" />)}{[[180, 300], [330, 360], [620, 320], [480, 420]].map(([sx, sy], i) => <g key={i}><circle cx={sx} cy={sy} r="24" fill="#F0D7A6" opacity=".2" /><Sparkle x={sx} y={sy} s={0.6} /></g>)}<g transform="translate(560 400)"><rect x="0" y="0" width="70" height="44" rx="6" fill="#8A5A2B" stroke="#E2BC7B" strokeWidth="3" /><path d="M10 14 h50 M10 26 h50" stroke="#E2BC7B" strokeWidth="2" /></g></>),
    hero: { x: 300, y: 260, s: 0.9 }, companion: { x: 200, y: 400, s: 0.8 },
  },
  "mango-memories": {
    sky: "dusk", stars: true,
    draw: () => (<>{[[150, 140, "#F7C45A"], [320, 90, "#F0A13A"], [520, 120, "#F7C45A"], [670, 200, "#F0A13A"], [260, 260, "#F7C45A"]].map(([cx, cy, c], i) => (<g key={i} className="animate-float" style={{ animationDelay: `${i * 0.5}s` }}><circle cx={cx as number} cy={cy as number} r="62" fill={c as string} opacity=".2" /><ellipse cx={cx as number} cy={cy as number} rx="44" ry="56" fill={c as string} opacity=".85" /><g transform={`translate(${(cx as number) - 18} ${(cy as number) - 26}) scale(.35)`}><path d="M0 120 L50 60 L100 120Z" fill="#5A3A22" opacity=".6" /><circle cx="50" cy="40" r="18" fill="#5A3A22" opacity=".6" /></g></g>))}<path d="M0 420 Q400 380 800 420 V500 H0Z" fill="#2F3E36" /></>),
    hero: { x: 450, y: 250, s: 0.9 }, companion: { x: 600, y: 380, s: 0.8 },
  },
  "noailles-workshop": {
    sky: "indoor-wood",
    draw: () => (<><rect x="0" y="390" width="800" height="110" fill="#3A2218" /><rect x="40" y="60" width="720" height="10" fill="#5A3A22" /><MetalBird x={90} y={130} s={0.9} /><MetalBird x={330} y={110} s={0.7} rot={-8} /><TreeOfLife x={620} y={330} s={1.1} /><g transform="translate(120 330)"><ellipse cx="60" cy="0" rx="60" ry="16" fill="#8A8A8A" /><rect x="0" y="0" width="120" height="70" fill="#6A6A6A" /><path d="M0 24 h120 M0 48 h120" stroke="#8A8A8A" strokeWidth="4" /></g><g transform="translate(300 400)"><rect x="0" y="0" width="200" height="16" fill="#8A5A2B" /><rect x="40" y="-30" width="70" height="8" rx="3" fill="#C9C2BA" /><rect x="120" y="-30" width="12" height="34" fill="#5A3A22" /><rect x="108" y="-40" width="36" height="14" rx="3" fill="#8A8A8A" /></g><Sparkle x={200} y={300} s={0.6} c="#F0D7A6" /></>),
    hero: { x: 450, y: 220, s: 0.95 }, companion: { x: 330, y: 330, s: 0.85 },
  },
  "iron-birds-sky": {
    sky: "night", stars: true, moon: { x: 640, y: 100 },
    draw: () => (<><Hills base={380} colors={["#2E2A55", "#3A2218", "#2B1A12"]} />{[[80, 140, 0.8, -10], [240, 80, 0.6, 5], [380, 180, 0.9, -5], [160, 250, 0.5, 10], [520, 230, 0.7, -12]].map(([bx, by, bs, r], i) => <MetalBird key={i} x={bx} y={by} s={bs} rot={r} c={i % 2 ? "#E2BC7B" : "#B98F4E"} />)}</>),
    hero: { x: 590, y: 270, s: 0.85 }, companion: { x: 520, y: 400, s: 0.8 },
  },
  "iron-birds-sea": {
    sky: "dawn",
    draw: () => (<><Sea y={300} c1="#2F6FB5" c2="#F0D7A6" /><circle cx="160" cy="260" r="60" fill="#F7C45A" opacity=".8" />{[[260, 150, 0.7, -8], [430, 220, 0.6, 6], [120, 120, 0.5, -4]].map(([bx, by, bs, r], i) => <MetalBird key={i} x={bx} y={by} s={bs} rot={r} c="#E2BC7B" />)}<g transform="translate(560 330)"><path d="M0 0 Q20 -50 50 -40 Q40 -20 50 0Z" fill="#B98F4E" stroke="#5A3A22" strokeWidth="2" /><circle cx="38" cy="-54" r="14" fill="#B98F4E" stroke="#5A3A22" strokeWidth="2" /><path d="M0 0 Q-20 20 -40 10 Q-20 0 0 0Z" fill="#B98F4E" /></g><path d="M0 460 Q400 430 800 460 V500 H0Z" fill="#F0D7A6" /></>),
    hero: { x: 640, y: 270, s: 0.8, flip: true }, companion: { x: 420, y: 400, s: 0.8 },
  },
  "gingerbread-night": {
    sky: "night", stars: true, moon: { x: 680, y: 90 },
    draw: () => (<><Hills base={380} colors={["#2E2A55", "#221F40", "#17152D"]} /><Gingerbread x={320} y={260} s={0.9} /><Palm x={720} y={460} s={0.9} /><rect x="0" y="440" width="800" height="60" fill="#17152D" /></>),
    hero: { x: 560, y: 280, s: 0.85 }, companion: { x: 650, y: 400, s: 0.8 },
  },
  "gingerbread-growing": {
    sky: "night", stars: true, moon: { x: 110, y: 90 },
    draw: () => (<><Gingerbread x={320} y={300} s={0.8} extra={2} />{[[520, 120], [560, 200], [140, 250]].map(([sx, sy], i) => <Sparkle key={i} x={sx} y={sy} s={0.8} />)}<rect x="0" y="440" width="800" height="60" fill="#17152D" /></>),
    hero: { x: 560, y: 280, s: 0.85 }, companion: { x: 680, y: 400, s: 0.8 },
  },
  "gingerbread-rain": {
    sky: "indoor-wood",
    draw: () => (<><rect x="0" y="400" width="800" height="100" fill="#8A5A2B" />{Array.from({ length: 16 }, (_, i) => <path key={i} d={`M${i * 50} 400 v100`} stroke="#5A3A22" strokeWidth="2" />)}<Notes seed={9} n={16} y0={30} y1={300} /><rect x="60" y="80" width="140" height="200" fill="#2F6FB5" opacity=".4" /><rect x="600" y="80" width="140" height="200" fill="#2F6FB5" opacity=".4" /><path d="M300 30 Q400 0 500 30" stroke="#E2BC7B" strokeWidth="4" fill="none" /></>),
    hero: { x: 340, y: 220, s: 0.95 }, companion: { x: 490, y: 330, s: 0.85 },
  },
  "moon-balcony": {
    sky: "night", stars: true, moon: { x: 560, y: 150 },
    draw: () => (<><path d="M0 420 Q200 380 400 410 T800 400 V500 H0Z" fill="#0F0E1F" />{Array.from({ length: 30 }, (_, i) => <circle key={i} cx={20 + i * 26} cy={420 + (i % 3) * 8} r="2" fill="#F0D7A6" />)}<rect x="80" y="360" width="460" height="14" fill="#F5E7CF" />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={90 + i * 38} y="374" width="6" height="60" fill="#F5E7CF" />)}<path d="M520 220 Q470 300 500 380" stroke="#C9C2BA" strokeWidth="4" fill="none" opacity=".8" /></>),
    hero: { x: 240, y: 160, s: 0.95 }, companion: { x: 380, y: 270, s: 0.8 },
  },
  "blank-book": {
    sky: "paper", stars: true,
    draw: () => (<><rect x="0" y="0" width="800" height="70" fill="#5A3A22" />{Array.from({ length: 14 }, (_, i) => <rect key={i} x={10 + i * 56} y={8} width={40} height={60} fill={["#6950B5", "#C8553D", "#4A9B98", "#E2BC7B"][i % 4]} />)}<OpenBook x={400} y={330} s={1.1} /><rect x="0" y="450" width="800" height="50" fill="#5A3A22" /></>),
    hero: { x: 610, y: 230, s: 0.9 }, companion: { x: 120, y: 350, s: 0.85 },
  },
  "future-city": {
    sky: "dawn",
    draw: () => (<><FutureCity /><g transform="translate(360 300) scale(.5)"><TapTap x={0} y={0} fly label="SOLÈY DEMEN" /></g></>),
    hero: { x: 380, y: 220, s: 0.85 }, companion: { x: 490, y: 360, s: 0.8 },
  },
  "song-sky": {
    sky: "cosmic", stars: true, moon: { x: 650, y: 110 },
    draw: () => (<><Notes seed={4} n={12} /><Cloud x={200} y={380} s={2} o={0.25} /><Cloud x={600} y={420} s={2.4} o={0.2} /><Kite x={160} y={140} s={1} c1="#E78FB3" c2="#4A9B98" /></>),
    hero: { x: 340, y: 200, s: 0.9 }, companion: { x: 480, y: 300, s: 0.85 },
  },
  waterfall: { sky: "day", draw: () => <Waterfall />, hero: { x: 560, y: 220, s: 0.8 }, companion: { x: 250, y: 330, s: 0.8 } },
  "iron-market": { sky: "day", draw: () => <IronMarket />, hero: { x: 480, y: 240, s: 0.85 }, companion: { x: 380, y: 380, s: 0.75 } },
  "mountain-pines": {
    sky: "day",
    draw: () => (<><Cloud x={300} y={240} s={2.5} o={0.5} /><path d="M0 300 L160 140 L300 260 L460 100 L620 250 L800 160 V500 H0Z" fill="#33716F" /><path d="M0 380 L200 260 L420 360 L620 280 L800 340 V500 H0Z" fill="#2F5E36" />{[[60, 420, 1], [130, 440, 1.2], [700, 430, 1.1], [760, 450, 0.9], [240, 470, 0.9]].map(([px, py, ps], i) => <Pine key={i} x={px} y={py} s={ps} />)}<Cloud x={560} y={200} s={1.6} o={0.6} /></>),
    hero: { x: 380, y: 250, s: 0.9 }, companion: { x: 520, y: 370, s: 0.8 },
  },
  carnival: {
    sky: "dusk", stars: true,
    draw: () => (<><Hills base={400} colors={["#6950B5", "#C8553D", "#2B241C"]} /><Mask x={130} y={160} s={1.1} rot={-10} /><Mask x={330} y={110} s={0.9} c="#4A9B98" c2="#F0D7A6" rot={8} /><Mask x={680} y={170} s={1} c="#E2BC7B" c2="#C8553D" rot={-6} />{Array.from({ length: 20 }, (_, i) => <rect key={i} x={i * 40 + 10} y={30 + (i % 3) * 8} width="12" height="18" fill={["#C8553D", "#E2BC7B", "#4A9B98", "#6950B5"][i % 4]} transform={`rotate(${(i % 5) * 10} ${i * 40 + 16} ${40})`} />)}</>),
    hero: { x: 450, y: 260, s: 0.9 }, companion: { x: 580, y: 380, s: 0.8 },
  },
  island: {
    sky: "day",
    draw: () => (<><circle cx="640" cy="110" r="50" fill="#F7C45A" /><Sea y={280} c1="#4A9B98" c2="#8FD0CC" /><path d="M0 400 Q300 340 560 390 T800 380 V500 H0Z" fill="#F0D7A6" /><Palm x={90} y={420} s={1.1} /><Palm x={180} y={410} s={0.8} /><Boat x={560} y={300} s={0.7} /><Boat x={700} y={320} s={0.5} c="#6950B5" /></>),
    hero: { x: 340, y: 250, s: 0.85 }, companion: { x: 470, y: 380, s: 0.8 },
  },
  "lake-flamingos": {
    sky: "dusk",
    draw: () => (<><path d="M0 230 Q200 180 400 220 T800 210 V280 H0Z" fill="#5A4A6A" /><rect x="0" y="270" width="800" height="230" fill="#4A9B98" /><path d="M0 300 H800 M0 340 H800" stroke="#8FD0CC" strokeWidth="2" opacity=".5" />{[[120, 360], [170, 370], [230, 355], [280, 372]].map(([fx, fy], i) => <Flamingo key={i} x={fx} y={fy} s={1} />)}<g transform="translate(650 310)"><ellipse cx="0" cy="0" rx="60" ry="8" fill="#3E6B3F" /><circle cx="50" cy="-4" r="4" fill="#E2BC7B" /></g><path d="M0 440 Q400 410 800 450 V500 H0Z" fill="#B98F4E" /></>),
    hero: { x: 460, y: 240, s: 0.85 }, companion: { x: 590, y: 380, s: 0.8 },
  },
  "kite-race": {
    sky: "day",
    draw: () => (<><Cloud x={160} y={110} s={1.6} o={0.7} /><Cloud x={620} y={80} s={1.3} o={0.6} /><path d="M0 320 L180 200 L330 290 L500 170 L660 270 L800 210 V500 H0Z" fill="#33716F" /><path d="M0 400 L220 300 L430 380 L640 310 L800 360 V500 H0Z" fill="#2F5E36" />{[[60, 430, 1], [740, 440, 1.1], [150, 460, 0.8]].map(([px, py, ps], i) => <Pine key={i} x={px} y={py} s={ps} />)}<Kite x={120} y={90} s={0.9} c1="#C8553D" c2="#E2BC7B" /><Kite x={260} y={150} s={0.7} c1="#6950B5" c2="#4A9B98" /><Kite x={520} y={70} s={1.1} c1="#E78FB3" c2="#6950B5" /><Kite x={690} y={140} s={0.8} c1="#2F6FB5" c2="#E2BC7B" /><Kite x={400} y={120} s={0.6} c1="#3E8E4F" c2="#F5E7CF" /></>),
    hero: { x: 380, y: 250, s: 0.9 }, companion: { x: 520, y: 370, s: 0.8 },
  },
  whirlwind: {
    sky: "dusk",
    draw: () => (<><Cloud x={200} y={90} s={2} c="#3A3550" o={0.7} /><Cloud x={600} y={70} s={2.2} c="#3A3550" o={0.6} /><Hills base={380} colors={["#33716F", "#2F5E36", "#1F4D3A"]} /><Whirlwind x={620} y={380} s={1.1} /><Kite x={600} y={200} s={0.6} c1="#C8553D" c2="#E2BC7B" /><Kite x={660} y={260} s={0.5} c1="#6950B5" c2="#4A9B98" /><Kite x={570} y={300} s={0.5} c1="#E78FB3" c2="#2F6FB5" /></>),
    hero: { x: 260, y: 240, s: 0.9 }, companion: { x: 400, y: 360, s: 0.8 },
  },
  "sea-storm": {
    sky: "night",
    draw: () => (<><Cloud x={200} y={80} s={2.4} c="#3A3550" o={0.8} /><Cloud x={620} y={60} s={2.2} c="#3A3550" o={0.8} /><path d="M520 40 L490 130 L520 130 L480 230" stroke="#F5E7CF" strokeWidth="5" fill="none" /><Sea y={300} c1="#1F4E7A" c2="#2F6FB5" /><path d="M0 330 Q120 240 240 330 T480 320 T800 310 V500 H0Z" fill="#2F6FB5" opacity=".8" /><g transform="rotate(-8 560 350)"><Boat x={560} y={350} s={2.2} /></g></>),
    front: () => (<><g transform="rotate(-8 560 350)"><path d="M-60 0 L60 0 L44 22 L-44 22Z" transform="translate(560 350) scale(2.2)" fill="#C8553D" /><path d="M-60 0 L60 0 L56 6 L-56 6Z" transform="translate(560 350) scale(2.2)" fill="#4A9B98" /></g><path d="M0 420 Q160 360 320 420 T640 410 T800 400 V500 H0Z" fill="#1F4E7A" /></>),
    hero: { x: 300, y: 240, s: 0.85 }, companion: { x: 330, y: 250, s: 0.8 },
    paintedHero: { cx: 500, bottom: 375, height: 150 },
  },
  reef: {
    sky: "day",
    draw: () => (<><Underwater /><Coral x={90} y={440} /><Coral x={170} y={450} s={0.8} c="#E2BC7B" /><Coral x={690} y={445} s={1.1} c="#C8553D" /><Coral x={740} y={455} s={0.7} /><Turtle x={620} y={170} s={1.1} /><Fish x={180} y={130} /><Fish x={230} y={160} s={0.7} c="#4A9B98" /><Fish x={480} y={90} s={0.8} c="#E78FB3" /></>),
    hero: { x: 360, y: 240, s: 0.9 }, companion: { x: 500, y: 360, s: 0.8 },
  },
  shipwreck: {
    sky: "night",
    draw: () => (<><Underwater dark /><g transform="rotate(-8 560 380)"><path d="M380 380 L760 380 L720 450 L420 450Z" fill="#5A3A22" /><path d="M560 380 L560 200" stroke="#5A3A22" strokeWidth="8" /><path d="M564 210 L640 300 L564 300Z" fill="#9A8A7A" opacity=".6" /></g><Coral x={420} y={450} s={0.7} c="#E2BC7B" /><Fish x={160} y={160} s={0.8} c="#4A9B98" /><Fish x={700} y={140} s={0.7} /></>),
    hero: { x: 220, y: 240, s: 0.9 }, companion: { x: 350, y: 360, s: 0.8 },
  },
  "dawn-home": {
    sky: "dawn",
    draw: () => (<><circle cx="400" cy="330" r="110" fill="#F7C45A" opacity=".9" /><Hills base={340} colors={["#8C77D1", "#3E8E4F", "#2F5E36"]} /><LakouHouses y={320} /><Kite x={180} y={120} s={1} /><Kite x={620} y={90} s={0.8} c1="#4A9B98" c2="#C8553D" /></>),
    hero: { x: 330, y: 280, s: 0.9 }, companion: { x: 460, y: 390, s: 0.8 },
  },
};

/** Décors sous l'eau : seul le lambi (coquillage) y suit le héros ; un oiseau ou un âne n'y nagerait pas. */
const UNDERWATER = new Set<SceneKey>(["reef", "shipwreck"]);

/** Éléments dessinés posés sur un décor peint, dans son ciel. */
const PAINTED_OVERLAYS: Record<NonNullable<PaintedScene["overlay"]>, () => ReactNode> = {
  kites: () => (
    <>
      <Kite x={300} y={60} s={0.55} c1="#C8553D" c2="#E2BC7B" />
      <Kite x={390} y={110} s={0.45} c1="#6950B5" c2="#4A9B98" />
      <Kite x={470} y={45} s={0.6} c1="#E78FB3" c2="#6950B5" />
      <Kite x={545} y={95} s={0.4} c1="#2F6FB5" c2="#E2BC7B" />
      <Kite x={240} y={130} s={0.35} c1="#3E8E4F" c2="#F5E7CF" />
    </>
  ),
  whirlwind: () => (
    <>
      <rect width="800" height="500" fill="#2A2350" opacity=".28" />
      <Whirlwind x={560} y={380} s={1.15} />
      <Kite x={530} y={170} s={0.45} c1="#C8553D" c2="#E2BC7B" />
      <Kite x={600} y={230} s={0.4} c1="#6950B5" c2="#4A9B98" />
      <Kite x={510} y={280} s={0.38} c1="#E78FB3" c2="#2F6FB5" />
    </>
  ),
};

/** Zone normalisée d'un personnage dessiné (position et échelle dans le repère 800 × 500). */
function drawnBox(d: { x: number; y: number; s: number }, w: number, h: number): Box {
  return { x: (d.x + (w * d.s) / 2) / 800 - (w * d.s) / 1600, y: d.y / 500, width: (w * d.s) / 800, height: (h * d.s) / 500 };
}

/** Image ancrée en bas au centre d'une zone normalisée du décor (800 × 500). */
function BoxImage({ href, b }: { href: string; b: Box }) {
  const w = b.width * 800, h = b.height * 500;
  return <image href={href} x={b.x * 800 - w} y={b.y * 500} width={w * 3} height={h} preserveAspectRatio="xMidYMax meet" />;
}

/**
 * Décor peint (public/art) : le héros peint (composé des choix de l'enfant) et le compagnon
 * sont posés dans les zones prévues par l'illustration.
 */
function PaintedSceneView({ p, uid, hero, companion, showHero, portrait, className, title, pose }: {
  p: PaintedScene; uid: string; hero?: HeroAppearance; companion?: string; showHero: boolean; portrait: boolean; className?: string; title?: string; pose?: "move";
}) {
  const zones = portrait && p.cover ? p.cover : p;
  const pc = companion ? PAINTED_COMPANIONS[companion] : undefined;
  const hb = zones.hero;
  return (
    <svg viewBox="0 0 800 500" className={className} role="img" aria-label={title} preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id={`vig${uid}`} cx="50%" cy="45%" r="75%">
          <stop offset="70%" stopColor="#000" stopOpacity="0" />
          <stop offset="100%" stopColor="#0F0E1F" stopOpacity=".35" />
        </radialGradient>
      </defs>
      <image href={p.src} x="0" y="0" width="800" height="500" preserveAspectRatio="xMidYMid slice" />
      {p.overlay && PAINTED_OVERLAYS[p.overlay]()}
      {showHero && companion && (pc
        ? <BoxImage href={pc.rest} b={zones.companion} />
        : <CompanionFigure id={companion} x={zones.companion.x * 800} y={zones.companion.y * 500} scale={(zones.companion.height * 500) / 88} />)}
      {showHero && hero && (
        <PaintedHeroFigure a={hero} cx={(hb.x + hb.width / 2) * 800} bottom={(hb.y + hb.height) * 500} height={hb.height * 500} pose={pose} />
      )}
      <rect width="800" height="500" fill={`url(#vig${uid})`} />
    </svg>
  );
}

export function Scene({
  scene, hero, companion, className, showHero = true, title, story, portrait = false, pose,
}: {
  scene: SceneKey;
  /** Pose du héros peint (pages d'action). */
  pose?: "move"; hero?: HeroAppearance; companion?: string; className?: string; showHero?: boolean; title?: string;
  /** Aventure affichée : certains décors peints ne valent que pour une aventure. */
  story?: string;
  /** Cadrage portrait (couvertures) : zones du héros adaptées si le décor en prévoit. */
  portrait?: boolean;
}) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const painted = paintedScene(scene, story);
  if (painted) return <PaintedSceneView p={painted} uid={uid} hero={hero} companion={companion} showHero={showHero} portrait={portrait} className={className} title={title} pose={pose} />;
  const def = SCENES[scene] ?? SCENES["lakou-night"];
  const [a, b, c] = SKIES[def.sky];
  const moon = def.moon === true ? { x: 640, y: 90 } : def.moon || null;
  return (
    <svg viewBox="0 0 800 500" className={className} role="img" aria-label={title} preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={`sky${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={a} />
          <stop offset="60%" stopColor={b} />
          <stop offset="100%" stopColor={c} />
        </linearGradient>
        <radialGradient id={`vig${uid}`} cx="50%" cy="45%" r="75%">
          <stop offset="65%" stopColor="#000" stopOpacity="0" />
          <stop offset="100%" stopColor="#0F0E1F" stopOpacity=".55" />
        </radialGradient>
      </defs>
      <rect width="800" height="500" fill={`url(#sky${uid})`} />
      {def.stars && <Stars seed={scene.length * 13} />}
      {moon && <Moon x={moon.x} y={moon.y} />}
      {def.draw()}
      {showHero && companion && def.companion && !(UNDERWATER.has(scene) && companion !== "lanbi") && (PAINTED_COMPANIONS[companion]
        ? <BoxImage href={PAINTED_COMPANIONS[companion].rest} b={drawnBox(def.companion, 84, 88)} />
        : <CompanionFigure id={companion} x={def.companion.x} y={def.companion.y} scale={def.companion.s} />)}
      {showHero && hero && def.hero && (def.paintedHero
        ? <PaintedHeroFigure a={hero} {...def.paintedHero} pose={pose} />
        : <PaintedHeroFigure a={hero} cx={def.hero.x + 60 * def.hero.s} bottom={def.hero.y + 205 * def.hero.s} height={190 * def.hero.s} pose={pose} />)}
      {def.front?.()}
      <rect width="800" height="500" fill={`url(#vig${uid})`} />
    </svg>
  );
}

export { TapTap, Citadel, MangoTree, Gingerbread, MetalBird, OpenBook, Kite, Sparkle };
