import { getI18n } from "@/lib/i18n/server";

export const metadata = { title: "Confidentialité" };

export default async function PrivacyPage() {
  const { t } = await getI18n();
  return (
    <div className="container-r max-w-3xl py-14">
      <h1 className="h-display text-4xl">{t.legal.privacyTitle}</h1>
      <ul className="card-paper mt-8 space-y-4 p-8 text-lg leading-relaxed">{t.legal.privacy.map((p) => <li key={p}>✦ {p}</li>)}</ul>
    </div>
  );
}
