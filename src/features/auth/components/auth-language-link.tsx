"use client";

import { LanguageLink } from "@/components/language-link";

import { useAuthPageDraft } from "../auth-page-draft";

import type { AuthMode } from "../schema";

type AuthLanguageLinkProps = {
  lng: string;
  mode: AuthMode;
};

export function AuthLanguageLink({ lng, mode }: AuthLanguageLinkProps) {
  const draft = useAuthPageDraft();

  return (
    <LanguageLink
      lng={lng}
      path={mode}
      animateTicket
      onLanguageNavigate={draft?.rememberDraft}
    />
  );
}
