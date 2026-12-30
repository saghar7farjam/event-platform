"use client";

import Link from "next/link";

import { Globe } from "lucide-react";

import type { AuthMode } from "../schema";

import { useAuthPageDraft } from "../auth-page-draft";

type AuthLanguageLinkProps = {
  lng: string;
  mode: AuthMode;
};

export function AuthLanguageLink({ lng, mode }: AuthLanguageLinkProps) {
  const draft = useAuthPageDraft();

  const target = lng === "fa" ? "en" : "fa";

  const href = `/${target}/${mode}`;

  return (
    <Link
      href={href}
      lang={target}
      hrefLang={target}
      dir="ltr"
      scroll={false}
      onNavigate={() => {
        draft?.rememberDraft(href);
      }}
      transitionTypes={["auth-language"]}
    >
      <Globe size={17} aria-hidden />

      {target === "fa" ? "فارسی" : "English"}
    </Link>
  );
}
