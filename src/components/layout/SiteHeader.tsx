import Link from "next/link";
import { getI18n } from "@/lib/i18n/server";
import { getCurrentUser } from "@/lib/server/auth";
import { creditBalance } from "@/lib/server/credits";
import { Logo } from "./Logo";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { MobileNav } from "./MobileNav";
import { LogoutButton } from "./LogoutButton";

export async function SiteHeader() {
  const { t, locale } = await getI18n();
  const user = await getCurrentUser().catch(() => null);
  const balance = user ? await creditBalance(user.id).catch(() => 0) : 0;
  const links = [
    { href: "/collections", label: t.nav.collections },
    { href: "/catalogue", label: t.nav.catalog },
    { href: "/creer", label: t.nav.create },
    ...(user ? [{ href: "/heros", label: t.nav.heroes }, { href: "/bibliotheque", label: t.nav.library }, { href: "/parents", label: t.nav.parents }] : []),
    { href: "/abonnements", label: t.nav.plans },
    ...(user?.role === "admin" ? [{ href: "/admin", label: t.nav.admin }] : []),
  ];
  return (
    <header className="no-print sticky top-0 z-30 border-b border-creme/10 bg-nuit/80 backdrop-blur-md">
      <div className="container-r relative flex h-16 items-center gap-4">
        <Link href="/" aria-label="RÈVORA — accueil"><Logo /></Link>
        <nav className="ml-2 hidden flex-1 items-center gap-0.5 xl:flex" aria-label="Navigation principale">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="whitespace-nowrap rounded-full px-2 py-2 text-[13.5px] font-semibold text-creme/80 transition hover:bg-nuit-700 hover:text-or">
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <LanguageSwitcher current={locale} label={t.nav.language} />
          {user ? (
            <>
              <Link href="/abonnements" className="chip hidden whitespace-nowrap border-or/40 text-or sm:inline-flex" title={`${balance} ${t.nav.credits}`} aria-label={`${balance} ${t.nav.credits}`}>
                ✦ {balance}<span className="hidden 2xl:inline"> {t.nav.credits}</span>
              </Link>
              <div className="hidden whitespace-nowrap xl:block"><LogoutButton label={t.nav.logout} /></div>
            </>
          ) : (
            <>
              <Link href="/connexion" className="hidden text-sm font-semibold text-creme/80 hover:text-or sm:block">{t.nav.login}</Link>
              <Link href="/inscription" className="btn-gold hidden sm:inline-flex">{t.nav.signup}</Link>
            </>
          )}
          <MobileNav
            label={t.nav.menu}
            links={[...links, ...(user ? [] : [{ href: "/connexion", label: t.nav.login }, { href: "/inscription", label: t.nav.signup }])]}
          />
        </div>
      </div>
    </header>
  );
}
