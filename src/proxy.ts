import { NextRequest, NextResponse } from "next/server";
import { createProxy } from "next-i18next/proxy";

import i18nConfig, {
  defaultLanguage,
  isSupportedLanguage,
  languageCookieName,
} from "@/i18n/config";

const handleI18n = createProxy(i18nConfig);

export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  const currentLanguage = pathname.split("/")[1];

  const savedLanguage = request.cookies.get(languageCookieName)?.value;

  if (
    !isSupportedLanguage(currentLanguage) &&
    !isSupportedLanguage(savedLanguage)
  ) {
    const url = request.nextUrl.clone();

    url.pathname =
      pathname === "/"
        ? `/${defaultLanguage}`
        : `/${defaultLanguage}${pathname}`;

    return NextResponse.redirect(url);
  }

  return handleI18n(request);
}

export const config = {
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};
