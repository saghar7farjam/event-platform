import Image from "next/image";
import Link from "next/link";

import {
  ArrowLeft,
  Globe,
  Ticket,
} from "lucide-react";

import "@fontsource-variable/manrope";
import "@fontsource-variable/vazirmatn";

import { getT } from "@/i18n/server";

import type { AuthMode } from "../schema";

import { AuthForm } from "./auth-form";

import styles from "./auth-ticket.module.css";

type AuthScreenProps = {
  mode: AuthMode;
  lng: string;
};

export async function AuthScreen({
  mode,
  lng,
}: AuthScreenProps) {
  const { t } = await getT("auth", { lng });

  const login = mode === "login";

  const otherMode = login ? "signup" : "login";

  const otherLanguage = lng === "fa" ? "en" : "fa";

  return (
    <main className={styles.page} data-mode={mode}>
      <div className={styles.ticket}>
        {/* Form Section */}

        <section className={styles.panel}>
          {/* Navigation */}

          <nav className={styles.nav}>
            <Link href={`/${lng}`}>
              <ArrowLeft size={17} aria-hidden />

              {t("home")}
            </Link>

            <Link
              href={`/${otherLanguage}/${mode}`}
              lang={otherLanguage}
              hrefLang={otherLanguage}
              dir="ltr"
            >
              <Globe size={17} aria-hidden />

              {otherLanguage === "fa"
                ? "فارسی"
                : "English"}
            </Link>
          </nav>

          {/* Form Content */}

          <div className={styles.content}>
            <h1>
              {t(login ? "welcome" : "create")}
            </h1>

            <p className={styles.hint}>
              {t(login ? "loginHint" : "signupHint")}
            </p>

            {/* Phone Form */}

            <div className={styles.formArea}>
              <span className={styles.country}>
                <bdi dir="ltr">IR +98</bdi>
              </span>

              <AuthForm mode={mode} />
            </div>

            {/* Login / Signup Switch */}

            <p className={styles.switchMode}>
              {t(login ? "newHere" : "hasAccount")}{" "}

              <Link href={`/${lng}/${otherMode}`}>
                {t(login ? "signupLink" : "loginLink")}
              </Link>
            </p>
          </div>
        </section>

        {/* Ticket Visual Section */}

        <div
          className={styles.visual}
          aria-hidden="true"
        >
          {/* Ticket Barcode */}

          <div className={styles.strip}>
            <Ticket
              size={26}
              strokeWidth={1.6}
            />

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
      </div>
    </main>
  );
}