"use client";

import Link from "next/link";
import { useState } from "react";

export function MobileNav({ links, label }: { links: { href: string; label: string }[]; label: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="xl:hidden">
      <button type="button" className="btn-ghost px-3 py-2" aria-expanded={open} aria-label={label} onClick={() => setOpen((o) => !o)}>
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true"><path d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
      </button>
      {open && (
        <nav className="absolute inset-x-0 top-full z-40 border-b border-creme/10 bg-nuit-900/95 px-4 py-4 backdrop-blur">
          <ul className="grid gap-1">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={() => setOpen(false)} className="block rounded-xl px-3 py-3 font-semibold hover:bg-nuit-700">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}
