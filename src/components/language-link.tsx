"use client";

import Link from "next/link";

import { Globe } from "lucide-react";

import { getAlternateLanguage, languages } from "@/i18n/languages";

type LanguageLinkProps = {
  lng: string;

  path?: string;

  className?: string;

  animateTicket?: boolean;

  onLanguageNavigate?: (href: string) => void;
};

export function LanguageLink({
  lng,
  path = "",
  className,
  animateTicket = false,
  onLanguageNavigate,
}: LanguageLinkProps) {
  const target = getAlternateLanguage(lng);

  const language = languages[target];

  const normalizedPath = path.replace(/^\/+/, "");

  const href = normalizedPath ? `/${target}/${normalizedPath}` : `/${target}`;

  return (
    <Link
      href={href}
      lang={target}
      hrefLang={target}
      dir={language.direction}
      className={className}
      scroll={false}
      onNavigate={() => {
        onLanguageNavigate?.(href);
      }}
      transitionTypes={animateTicket ? ["auth-language"] : undefined}
    >
      <Globe size={17} aria-hidden />

      {language.label}
    </Link>
  );
}
