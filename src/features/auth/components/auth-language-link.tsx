"use client";

import { useLayoutEffect, useRef } from "react";

import Link from "next/link";

import { Globe } from "lucide-react";

import type { AuthMode } from "../schema";

type Props = {
  lng: string;
  mode: AuthMode;
};

let draft: {
  path: string;
  phone: string;
} | null = null;

function phoneField(link: HTMLAnchorElement | null) {
  return link
    ?.closest("[data-auth-ticket]")
    ?.querySelector<HTMLInputElement>('input[name="phone"], input[type="tel"]');
}

export function AuthLanguageLink({ lng, mode }: Props) {
  const ref = useRef<HTMLAnchorElement>(null);

  const target = lng === "fa" ? "en" : "fa";

  const href = `/${target}/${mode}`;

  function rememberPhone() {
    const phone = phoneField(ref.current)?.value ?? "";

    const saved = {
      path: href,
      phone,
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
      const field = phoneField(ref.current);

      if (!field || field.value === saved.phone) {
        return;
      }

      field.setRangeText(saved.phone, 0, field.value.length, "end");

      requestAnimationFrame(() => {
        if (field.isConnected && field.value === saved.phone) {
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
      onNavigate={rememberPhone}
      transitionTypes={["auth-language"]}
    >
      <Globe size={17} aria-hidden />

      {target === "fa" ? "فارسی" : "English"}
    </Link>
  );
}
