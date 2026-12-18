export function SectionTitle({ kicker, title, intro, center = false }: { kicker?: string; title: string; intro?: string; center?: boolean }) {
  return (
    <div className={`mb-10 ${center ? "mx-auto max-w-2xl text-center" : "max-w-3xl"}`}>
      {kicker && <p className={`ornament mb-3 text-xs font-bold uppercase tracking-[.3em] ${center ? "" : "before:hidden"}`}>{kicker}</p>}
      <h1 className="h-display text-3xl sm:text-5xl">{title}</h1>
      {intro && <p className="mt-4 text-lg text-creme/70">{intro}</p>}
    </div>
  );
}
