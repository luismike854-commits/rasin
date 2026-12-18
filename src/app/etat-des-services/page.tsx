import { getI18n } from "@/lib/i18n/server";
import { integrationStatus } from "@/lib/ai/status";

export const metadata = { title: "État des services" };
export const dynamic = "force-dynamic";

export default async function StatusPage() {
  const { t } = await getI18n();
  const items = integrationStatus();
  return (
    <div className="container-r max-w-4xl py-14">
      <h1 className="h-display text-4xl">{t.status.title}</h1>
      <p className="mt-3 text-creme/70">{t.status.intro}</p>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2">
        {items.map((i) => (
          <li key={i.key} className="card p-5">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-display text-xl">{t.status.service[i.key]}</h2>
              <span className={`rounded-full px-3 py-1 text-xs font-bold ${i.configured ? "bg-turquoise/30 text-turquoise" : "bg-white/10 text-creme/70"}`}>
                {i.configured ? `● ${t.admin.configured}${i.mode === "test" ? " (test)" : ""}` : `○ ${t.admin.notConfigured} — ${t.common.demoBadge}`}
              </span>
            </div>
            {i.note && <p className="mt-2 text-sm text-creme/70">{i.note}</p>}
          </li>
        ))}
      </ul>
    </div>
  );
}
