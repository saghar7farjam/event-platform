import { ViewTransition } from "react";

import Image from "next/image";

import Link from "next/link";

import { ArrowLeft, Ticket } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

import { FieldDescription } from "@/components/ui/field";

import { getT } from "@/i18n/server";

import type { AuthMode } from "../schema";

import { AuthPageDraftProvider } from "../auth-page-draft";

import { AuthForm } from "../index";

import { AuthLanguageLink } from "./auth-language-link";

import styles from "./auth-ticket.module.css";

import "./auth-flip.css";

type AuthScreenProps = {
  mode: AuthMode;
  lng: string;
};

export async function AuthScreen({ mode, lng }: AuthScreenProps) {
  const { t } = await getT("auth", { lng });

  const login = mode === "login";

  const otherMode = login ? "signup" : "login";

  return (
    <main className={styles.page} data-mode={mode}>
      <AuthPageDraftProvider key={`${lng}-${mode}`} lng={lng} mode={mode}>
        <ViewTransition
          name="auth-ticket"
          default={{
            "auth-language": "auto",
            default: "none",
          }}
        >
          <Card
            data-auth-ticket=""
            dir={lng === "fa" ? "rtl" : "ltr"}
            className="w-full max-w-[924px] gap-0 overflow-visible rounded-2xl bg-transparent p-0 shadow-none ring-0 [--card:#fffcf5] [--primary:#25241f] [--primary-foreground:#fff] [--muted-foreground:#60665e] max-[720px]:max-w-[422px]"
          >
            <CardContent className={`${styles.ticket} p-0`}>
              <section className={styles.panel}>
                <nav className={styles.nav}>
                  <Link href={`/${lng}`}>
                    <ArrowLeft size={17} aria-hidden />

                    {t("home")}
                  </Link>

                  <AuthLanguageLink lng={lng} mode={mode} />
                </nav>

                <div className={styles.content}>
                  <h1 className="sr-only">{t(login ? "login" : "signup")}</h1>

                  <AuthForm mode={mode} />

                  <FieldDescription
                    className={`${styles.switchMode} text-center`}
                  >
                    {t(login ? "newHere" : "hasAccount")}{" "}
                    <Link href={`/${lng}/${otherMode}`}>
                      {t(login ? "signupLink" : "loginLink")}
                    </Link>
                  </FieldDescription>
                </div>
              </section>

              <div className={styles.visual} aria-hidden="true">
                <div className={styles.strip}>
                  <Ticket size={26} strokeWidth={1.6} />

                  <div className={styles.barcode} />
                </div>

                <div className={styles.photo}>
                  <Image
                    src={`/images/auth/${mode}.jpg`}
                    alt=""
                    fill
                    unoptimized={login}
                    sizes="(max-width: 720px) min(100vw, 422px), 750px"
                    loading="eager"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </ViewTransition>
      </AuthPageDraftProvider>
    </main>
  );
}
