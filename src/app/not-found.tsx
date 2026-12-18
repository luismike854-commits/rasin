import Link from "next/link";
import { getI18n } from "@/lib/i18n/server";
import { Kite } from "@/components/art/Scene";

export default async function NotFound() {
  const { t } = await getI18n();
  return (
    <div className="container-r flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <svg viewBox="0 0 200 200" className="h-40 w-40" aria-hidden="true"><Kite x={100} y={90} s={1.4} /></svg>
      <h1 className="h-display mt-6 text-3xl">{t.errors.notFound}</h1>
      <Link href="/" className="btn-gold mt-8">{t.errors.goHome}</Link>
    </div>
  );
}
