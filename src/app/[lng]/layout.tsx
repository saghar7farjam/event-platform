import type { Metadata } from "next";

import { notFound } from "next/navigation";

import { I18nProvider } from "next-i18next/client";

import "@fontsource-variable/manrope";

import "@fontsource-variable/vazirmatn";

import { AuthDialogProvider } from "@/features/auth";

import { ToastProvider } from "@/components/ui/toast";

import { QueryProvider } from "@/providers/query-provider";

import { getT, getResources, generateI18nStaticParams } from "@/i18n/server";

import {
  defaultLanguage,
  getLanguageDirection,
  isSupportedLanguage,
} from "@/i18n/languages";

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

  const { i18n } = await getT(["common", "auth"], { lng });

  const resources = getResources(i18n, undefined, [
    ...new Set([lng, defaultLanguage]),
  ]);

  return (
    <html lang={lng} dir={getLanguageDirection(lng)}>
      <body
        style={{
          fontFamily: '"Manrope Variable", "Vazirmatn Variable", sans-serif',
        }}
      >
        <I18nProvider language={lng} resources={resources}>
          <QueryProvider>
            <ToastProvider>
              <AuthDialogProvider>{children}</AuthDialogProvider>
            </ToastProvider>
          </QueryProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
