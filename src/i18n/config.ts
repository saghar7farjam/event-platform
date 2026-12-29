import type { I18nConfig } from "next-i18next/proxy";

export const supportedLanguages = ["fa", "en"] as const;

export type Language = (typeof supportedLanguages)[number];

export const defaultLanguage: Language = "fa";

export const languageCookieName = "beshinim-lng";

export function isSupportedLanguage(
  language: string | undefined,
): language is Language {
  return supportedLanguages.some((lng) => lng === language);
}

const i18nConfig: I18nConfig = {
  supportedLngs: [...supportedLanguages],

  fallbackLng: defaultLanguage,

  defaultNS: "common",

  ns: ["common", "landing" , "auth"],

  localeInPath: true,

  cookieName: languageCookieName,

  cookieMaxAge: 60 * 60 * 24 * 365,

  resourceLoader: (language, namespace) =>
    import(`./locales/${language}/${namespace}.json`),
};

export default i18nConfig;
