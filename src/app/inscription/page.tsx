import { redirect } from "next/navigation";
import { getI18n } from "@/lib/i18n/server";
import { getCurrentUser } from "@/lib/server/auth";
import { AuthForm } from "@/components/forms/AuthForm";
import { DbMissing, databaseConfigured } from "@/components/ui/DbGuard";
import { Logo } from "@/components/layout/Logo";

export default async function Page({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { t, locale } = await getI18n();
  if (!databaseConfigured()) return <DbMissing message={t.errors.dbMissing} />;
  const { next } = await searchParams;
  if (await getCurrentUser()) redirect(next && next.startsWith("/") && !next.startsWith("//") ? next : "/bibliotheque");
  return (
    <div className="container-r flex min-h-[70vh] items-center justify-center py-14">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="mb-4 flex justify-center"><Logo stacked /></div>
          <h1 className="h-display text-3xl">{t.auth.signupTitle}</h1>
          <p className="mt-2 text-sm text-creme/70">{t.auth.adultsOnly}</p>
        </div>
        <AuthForm mode="signup" t={t.auth} next={next} locale={locale} />
      </div>
    </div>
  );
}
