import type { I18nConfig } from "next-i18next/proxy";

import {
  supportedLanguages,
  defaultLanguage,
  languageCookieName,
} from "./languages";

export {
  supportedLanguages,
  defaultLanguage,
  languageCookieName,
  isSupportedLanguage,
} from "./languages";

export type { Language } from "./languages";

const i18nConfig: I18nConfig = {
  supportedLngs: [...supportedLanguages],

  fallbackLng: defaultLanguage,

  defaultNS: "common",

  ns: ["common", "landing", "auth"],

  localeInPath: true,

  cookieName: languageCookieName,

  cookieMaxAge: 60 * 60 * 24 * 365,

  resourceLoader: (language, namespace) =>
    import(`./locales/${language}/${namespace}.json`),
};

export default i18nConfig;
