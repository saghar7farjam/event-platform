"use client";

import { useLayoutEffect, useRef } from "react";

import Link from "next/link";

import { Globe } from "lucide-react";

import type { AuthMode } from "../schema";

type AuthLanguageLinkProps = {
  lng: string;
  mode: AuthMode;
};

type ContactDraft = {
  path: string;
  value: string;
};

let draft: ContactDraft | null = null;

function getContactField(link: HTMLAnchorElement | null) {
  return link
    ?.closest("[data-auth-ticket]")
    ?.querySelector<HTMLInputElement>(
      'input[name="phone"], input[name="identifier"]',
    );
}

export function AuthLanguageLink({ lng, mode }: AuthLanguageLinkProps) {
  const ref = useRef<HTMLAnchorElement>(null);

  const target = lng === "fa" ? "en" : "fa";

  const href = `/${target}/${mode}`;

  function rememberContact() {
    const field = getContactField(ref.current);

    if (!field) {
      draft = null;
      return;
    }

    const saved: ContactDraft = {
      path: href,
      value: field.value,
    };

    draft = saved;

    window.setTimeout(() => {
      if (draft === saved) {
        draft = null;
      }
    }, 10000);
  }

  useLayoutEffect(() => {
    const saved = draft;

    draft = null;

    if (!saved || saved.path !== `/${lng}/${mode}`) {
      return;
    }

    queueMicrotask(() => {
      const field = getContactField(ref.current);

      if (!field || field.value === saved.value) {
        return;
      }

      field.setRangeText(saved.value, 0, field.value.length, "end");

      requestAnimationFrame(() => {
        if (field.isConnected && field.value === saved.value) {
          field.dispatchEvent(
            new Event("input", {
              bubbles: true,
            }),
          );
        }
      });
    });
  }, [lng, mode]);

  return (
    <Link
      ref={ref}
      href={href}
      lang={target}
      hrefLang={target}
      dir="ltr"
      scroll={false}
      onNavigate={rememberContact}
      transitionTypes={["auth-language"]}
    >
      <Globe size={17} aria-hidden />

      {target === "fa" ? "فارسی" : "English"}
    </Link>
  );
}
