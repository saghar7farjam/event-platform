export const supportedLanguages = ["fa", "en"] as const;

export type Language = (typeof supportedLanguages)[number];

export type LanguageDirection = "rtl" | "ltr";

type LanguageConfig = {
  label: string;
  direction: LanguageDirection;
  alternate: Language;
};

export const languages = {
  fa: {
    label: "فارسی",
    direction: "rtl",
    alternate: "en",
  },

  en: {
    label: "English",
    direction: "ltr",
    alternate: "fa",
  },
} as const satisfies Record<Language, LanguageConfig>;

export const defaultLanguage: Language = "fa";

export const languageCookieName = "beshinim-lng";

export function isSupportedLanguage(
  value: string | undefined,
): value is Language {
  return supportedLanguages.some((language) => language === value);
}

export function getLanguage(value: string): Language {
  return isSupportedLanguage(value) ? value : defaultLanguage;
}

export function getLanguageDirection(value: string): LanguageDirection {
  return languages[getLanguage(value)].direction;
}

export function getAlternateLanguage(value: string): Language {
  return languages[getLanguage(value)].alternate;
}
