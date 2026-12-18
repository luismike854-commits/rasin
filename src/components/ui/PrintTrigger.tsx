"use client";
import { useEffect } from "react";

export function PrintTrigger({ label, hint }: { label: string; hint: string }) {
  useEffect(() => {
    const t = setTimeout(() => window.print(), 900);
    return () => clearTimeout(t);
  }, []);
  return (
    <div className="no-print container-r flex flex-wrap items-center gap-3 py-4">
      <button type="button" onClick={() => window.print()} className="btn-gold">⇩ {label}</button>
      <span className="text-sm text-creme/60">{hint}</span>
    </div>
  );
}
