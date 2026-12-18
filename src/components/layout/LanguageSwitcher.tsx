"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { LOCALES, LOCALE_COOKIE, LOCALE_META, type Locale } from "@/lib/i18n/locales";

export function LanguageSwitcher({ current, label }: { current: Locale; label: string }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  function choose(l: Locale) {
    document.cookie = `${LOCALE_COOKIE}=${l}; path=/; max-age=31536000; samesite=lax`;
    fetch("/api/me/locale", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ locale: l }) }).catch(() => {});
    start(() => router.refresh());
  }
  return (
    <div role="group" aria-label={label} className={`flex rounded-full border border-creme/15 p-0.5 text-xs font-bold ${pending ? "opacity-60" : ""}`}>
      {LOCALES.map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => choose(l)}
          aria-pressed={l === current}
          title={LOCALE_META[l].label}
          className={`rounded-full px-2.5 py-1 transition ${l === current ? "bg-or text-nuit" : "text-creme/70 hover:text-or"}`}
        >
          {LOCALE_META[l].short}
        </button>
      ))}
    </div>
  );
}
