import { ViewTransition } from "react";

import Image from "next/image";
import Link from "next/link";

import { ArrowLeft, Ticket } from "lucide-react";

import "@fontsource-variable/manrope";
import "@fontsource-variable/vazirmatn";

import { Card, CardContent } from "@/components/ui/card";

import { FieldDescription } from "@/components/ui/field";

import { getT } from "@/i18n/server";

import type { AuthMode } from "../schema";

import { AuthForm } from "./auth-form";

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
            {/* Form Panel */}

            <section className={styles.panel}>
              {/* Navigation */}

              <nav className={styles.nav}>
                <Link href={`/${lng}`}>
                  <ArrowLeft size={17} aria-hidden />

                  {t("home")}
                </Link>

                <AuthLanguageLink lng={lng} mode={mode} />
              </nav>

              {/* Authentication Form */}

              <div className={styles.content}>
                <h1 className="sr-only">{t(login ? "login" : "signup")}</h1>

                <AuthForm key={mode} mode={mode} />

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

            {/* Ticket Visual */}

            <div className={styles.visual} aria-hidden="true">
              {/* Barcode */}

              <div className={styles.strip}>
                <Ticket size={26} strokeWidth={1.6} />

                <div className={styles.barcode} />
              </div>

              {/* Event Image */}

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
    </main>
  );
}
