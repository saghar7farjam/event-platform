"use client";

import { useEffect, useRef } from "react";

import Link from "next/link";

import { Globe } from "lucide-react";

import type { AuthMode } from "../schema";

type AuthLanguageLinkProps = {
  lng: string;
  mode: AuthMode;
};

export type AuthDraft = {
  mode: AuthMode;
  path: string;
  step: "login" | "signup" | "profile";
  identifier: string;
  phone: string;
  termsAccepted: boolean;
  firstName: string;
  lastName: string;
  email: string;
};

let pendingDraft: AuthDraft | null = null;

function getText(data: FormData, name: string): string {
  const value = data.get(name);

  return typeof value === "string" ? value : "";
}

export function useAuthDraft(
  mode: AuthMode,
  onRestore: (draft: AuthDraft) => void,
) {
  useEffect(() => {
    const draft = pendingDraft;

    if (
      !draft ||
      draft.mode !== mode ||
      draft.path !== window.location.pathname
    ) {
      return;
    }

    pendingDraft = null;

    onRestore(draft);
  }, [mode, onRestore]);
}

export function AuthLanguageLink({ lng, mode }: AuthLanguageLinkProps) {
  const ref = useRef<HTMLAnchorElement>(null);

  const target = lng === "fa" ? "en" : "fa";

  const href = `/${target}/${mode}`;

  function rememberDraft() {
    const form = ref.current
      ?.closest("[data-auth-ticket]")
      ?.querySelector<HTMLFormElement>("form[data-auth-step]");

    if (!form) {
      pendingDraft = null;
      return;
    }

    const step = form.dataset.authStep;

    if (step !== "login" && step !== "signup" && step !== "profile") {
      pendingDraft = null;
      return;
    }

    const data = new FormData(form);

    const draft: AuthDraft = {
      mode,
      path: href,
      step,
      identifier: getText(data, "identifier"),
      phone: getText(data, "phone"),
      termsAccepted: data.has("termsAccepted"),
      firstName: getText(data, "firstName"),
      lastName: getText(data, "lastName"),
      email: getText(data, "email"),
    };

    pendingDraft = draft;

    window.setTimeout(() => {
      if (pendingDraft === draft) {
        pendingDraft = null;
      }
    }, 15000);
  }

  return (
    <Link
      ref={ref}
      href={href}
      lang={target}
      hrefLang={target}
      dir="ltr"
      scroll={false}
      onNavigate={rememberDraft}
      transitionTypes={["auth-language"]}
    >
      <Globe size={17} aria-hidden />

      {target === "fa" ? "فارسی" : "English"}
    </Link>
  );
}
