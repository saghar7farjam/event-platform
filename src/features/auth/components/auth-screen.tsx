import Link from "next/link";

import { ArrowLeft } from "lucide-react";

import { TicketLayout } from "@/components/ticket-layout";

import { FieldDescription } from "@/components/ui/field";

import { getT } from "@/i18n/server";

import type { AuthMode } from "../schema";

import { AuthPageDraftProvider } from "../auth-page-draft";

import { AuthForm } from "../index";

import { AuthLanguageLink } from "./auth-language-link";

import styles from "@/components/ticket.module.css";

type AuthScreenProps = {
  mode: AuthMode;
  lng: string;
};

export async function AuthScreen({ mode, lng }: AuthScreenProps) {
  const { t } = await getT("auth", { lng });

  const isLogin = mode === "login";

  const otherMode: AuthMode = isLogin ? "signup" : "login";

  return (
    <AuthPageDraftProvider key={`${lng}-${mode}`} lng={lng} mode={mode}>
      <TicketLayout
        lng={lng}
        image={`/images/auth/${mode}.jpg`}
        variant={isLogin ? "default" : "signup"}
        unoptimizedImage={isLogin}
        navigationStart={
          <Link href={`/${lng}`}>
            <ArrowLeft size={17} aria-hidden />

            {t("home")}
          </Link>
        }
        navigationEnd={<AuthLanguageLink lng={lng} mode={mode} />}
      >
        <h1 className="sr-only">{t(mode)}</h1>

        <AuthForm mode={mode} />

        <FieldDescription className={`${styles.switchMode} text-center`}>
          {t(isLogin ? "newHere" : "hasAccount")}{" "}
          <Link href={`/${lng}/${otherMode}`}>
            {t(isLogin ? "signupLink" : "loginLink")}
          </Link>
        </FieldDescription>
      </TicketLayout>
    </AuthPageDraftProvider>
  );
}
