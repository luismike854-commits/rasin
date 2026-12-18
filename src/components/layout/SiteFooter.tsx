import Link from "next/link";
import { getI18n } from "@/lib/i18n/server";
import { Logo } from "./Logo";

export async function SiteFooter() {
  const { t } = await getI18n();
  return (
    <footer className="no-print mt-24 border-t border-creme/10 bg-nuit-900/60">
      <div className="container-r grid gap-8 py-12 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-3 max-w-md font-display text-lg italic text-or/90">{t.meta.slogan}</p>
          <p className="mt-2 max-w-md text-sm text-creme/60">{t.footer.mission}</p>
        </div>
        <ul className="space-y-2 text-sm text-creme/70">
          <li><Link className="hover:text-or" href="/collections">{t.nav.collections}</Link></li>
          <li><Link className="hover:text-or" href="/catalogue">{t.nav.catalog}</Link></li>
          <li><Link className="hover:text-or" href="/abonnements">{t.nav.plans}</Link></li>
        </ul>
        <ul className="space-y-2 text-sm text-creme/70">
          <li><Link className="hover:text-or" href="/confidentialite">{t.footer.privacy}</Link></li>
          <li><Link className="hover:text-or" href="/protection-enfants">{t.footer.safety}</Link></li>
          <li><Link className="hover:text-or" href="/etat-des-services">{t.footer.status}</Link></li>
        </ul>
      </div>
      <p className="container-r pb-8 text-xs text-creme/40">© {new Date().getFullYear()} RÈVORA · {t.footer.rights}</p>
    </footer>
  );
}
