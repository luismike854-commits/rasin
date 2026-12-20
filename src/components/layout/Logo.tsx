import { EMBLEM_VIEWBOX, GOLD_PATH, WINGS_PATH, WORDMARK_PATH, WORDMARK_VIEWBOX } from "./logo-paths";

/** Emblème RÈVORA : ailes-livre et étoile. Ailes en crème sur fond sombre. */
export function LogoMark({ className = "h-8 w-auto", wings = "#F5E7CF" }: { className?: string; wings?: string }) {
  return (
    <svg viewBox={EMBLEM_VIEWBOX} className={className} aria-hidden="true">
      <path d={WINGS_PATH} fill={wings} />
      <path d={GOLD_PATH} fill="#E2BC7B" />
    </svg>
  );
}

/** Logo complet : emblème et nom « RÈVORA ». `stacked` place l'emblème au-dessus du nom. */
export function Logo({ className = "", stacked = false }: { className?: string; stacked?: boolean }) {
  return (
    <span
      role="img"
      aria-label="RÈVORA"
      className={`inline-flex items-center ${stacked ? "flex-col gap-2" : "gap-2.5"} ${className}`}
    >
      <LogoMark className={stacked ? "h-12 w-auto" : "h-7 w-auto"} />
      <svg viewBox={WORDMARK_VIEWBOX} className={stacked ? "h-8 w-auto" : "h-5 w-auto"} aria-hidden="true">
        <path d={WORDMARK_PATH} fill="#F5E7CF" />
      </svg>
    </span>
  );
}
