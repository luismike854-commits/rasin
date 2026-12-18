export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <svg viewBox="0 0 40 40" className="h-8 w-8" aria-hidden="true">
        <circle cx="20" cy="20" r="19" fill="#221F40" stroke="#E2BC7B" strokeWidth="1.5" />
        <path d="M20 6 L23 16 L33 16 L25 22 L28 32 L20 26 L12 32 L15 22 L7 16 L17 16Z" fill="#E2BC7B" />
        <path d="M14 33 Q20 28 26 33" stroke="#4A9B98" strokeWidth="2" fill="none" />
      </svg>
      <span className="font-display text-xl font-bold tracking-[.18em] text-creme">RÈVORA</span>
    </span>
  );
}
