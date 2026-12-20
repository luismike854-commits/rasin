import type { Metadata, Viewport } from "next";
import { Fraunces, Nunito } from "next/font/google";
import "./globals.css";
import { getI18n } from "@/lib/i18n/server";
import { LOCALE_META } from "@/lib/i18n/locales";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";

const display = Fraunces({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = Nunito({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return {
    title: { default: `RÈVORA — ${t.meta.slogan}`, template: "%s · RÈVORA" },
    description: t.meta.description,
    icons: { icon: "/favicon.svg", apple: "/apple-touch-icon.png" },
    robots: { index: true, follow: true },
  };
}

export const viewport: Viewport = { themeColor: "#17152D", width: "device-width", initialScale: 1 };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { locale } = await getI18n();
  return (
    <html lang={LOCALE_META[locale].htmlLang} className={`${display.variable} ${body.variable}`}>
      <body className="font-sans antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-or focus:px-4 focus:py-2 focus:text-nuit">
          Aller au contenu
        </a>
        <SiteHeader />
        <main id="main" className="min-h-[70vh]">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
