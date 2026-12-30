import { ViewTransition } from "react";

import Image from "next/image";

import Link from "next/link";

import { ArrowRight, Globe, Ticket } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

import { buttonVariants } from "@/components/ui/button";

import { cn } from "cn";

import { getT } from "@/i18n/server";

import styles from "@/features/auth/components/auth-ticket.module.css";

import "@/features/auth/components/auth-flip.css";

type HomePageProps = {
  params: Promise<{
    lng: string;
  }>;
};

export default async function HomePage({ params }: HomePageProps) {
  const { lng } = await params;

  const { t } = await getT(["landing", "auth", "common"], { lng });

  const isPersian = lng === "fa";

  const targetLanguage = isPersian ? "en" : "fa";

  return (
    <main className={styles.page}>
      <ViewTransition
        name="auth-ticket"
        default={{
          "auth-language": "auto",
          default: "none",
        }}
      >
        <Card
          data-auth-ticket=""
          dir={isPersian ? "rtl" : "ltr"}
          className="w-full max-w-[924px] gap-0 overflow-visible rounded-2xl bg-transparent p-0 shadow-none ring-0 [--card:#fffcf5] [--primary:#25241f] [--primary-foreground:#fff] [--muted-foreground:#60665e] max-[720px]:max-w-[422px]"
        >
          <CardContent className={`${styles.ticket} p-0`}>
            <section className={styles.panel}>
              <nav className={styles.nav}>
                <span className="text-base font-semibold text-[#25241f]">
                  {t("brand", { ns: "common" })}
                </span>

                <Link
                  href={`/${targetLanguage}`}
                  lang={targetLanguage}
                  hrefLang={targetLanguage}
                  dir="ltr"
                  scroll={false}
                  transitionTypes={["auth-language"]}
                >
                  <Globe size={17} aria-hidden />

                  {isPersian ? "English" : "فارسی"}
                </Link>
              </nav>

              <div className={styles.content}>
                <div className="flex flex-col gap-7">
                  <div className="flex flex-col gap-3">
                    <div
                      aria-hidden="true"
                      className="h-1 w-10 rounded-full bg-[#ff7143]"
                    />

                    <h1>{t("title", { ns: "landing" })}</h1>

                    <p className="text-base leading-7 text-[#60665e]">
                      {t("description", {
                        ns: "landing",
                      })}
                    </p>
                  </div>

                  <div className="flex flex-col gap-3">
                    <Link
                      href={`/${lng}/login`}
                      className={cn(
                        buttonVariants({
                          size: "lg",
                        }),
                        "relative h-12 w-full rounded-lg bg-[#25241f] text-base font-semibold text-white hover:bg-[#403c33] hover:no-underline!",
                      )}
                    >
                      {t("login", { ns: "auth" })}

                      <ArrowRight
                        size={19}
                        aria-hidden
                        className="absolute end-4 rtl:rotate-180"
                      />
                    </Link>

                    <Link
                      href={`/${lng}/signup`}
                      className={cn(
                        buttonVariants({
                          variant: "outline",
                          size: "lg",
                        }),
                        "h-12 w-full rounded-lg border-[#d5dad4] bg-transparent text-base font-semibold text-[#25241f] hover:bg-[#f2eee5] hover:no-underline!",
                      )}
                    >
                      {t("signup", { ns: "auth" })}
                    </Link>
                  </div>
                </div>
              </div>
            </section>

            <div className={styles.visual} aria-hidden="true">
              <div className={styles.strip}>
                <Ticket size={26} strokeWidth={1.6} />

                <div className={styles.barcode} />
              </div>

              <div className={styles.photo}>
                <Image
                  src="/images/auth/login.jpg"
                  alt=""
                  fill
                  unoptimized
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
