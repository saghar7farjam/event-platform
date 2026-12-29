import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { I18nProvider } from "next-i18next/client";

import { QueryProvider } from "@/providers/query-provider";

import { getT, getResources, generateI18nStaticParams } from "@/i18n/server";

import { defaultLanguage, isSupportedLanguage } from "@/i18n/config";

import "../globals.css";

export const metadata: Metadata = {
  title: {
    default: "Beshinim",
    template: "%s | Beshinim",
  },
  description: "Discover and join amazing events.",
};

export function generateStaticParams() {
  return generateI18nStaticParams();
}

type RootLayoutProps = {
  children: React.ReactNode;
  params: Promise<{
    lng: string;
  }>;
};

export default async function RootLayout({
  children,
  params,
}: RootLayoutProps) {
  const { lng } = await params;

  if (!isSupportedLanguage(lng)) {
    notFound();
  }

  const { i18n } = await getT(["common" , "auth"], { lng });

  const resources = getResources(i18n, undefined, [
    ...new Set([lng, defaultLanguage]),
  ]);

  return (
    <html lang={lng} dir={lng === "fa" ? "rtl" : "ltr"}>
      <body>
        <I18nProvider language={lng} resources={resources}>
          <QueryProvider>{children}</QueryProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
