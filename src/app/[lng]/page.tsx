import Image from "next/image";

import Link from "next/link";

import { ArrowUpRight, X } from "lucide-react";

import { cn } from "cn";

import { LanguageLink } from "@/components/language-link";

import { buttonVariants } from "@/components/ui/button";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { getT } from "@/i18n/server";

import { EventSearch } from "./event-search";

import styles from "./landing.module.css";

const sampleIds = ["tech", "art", "business", "learning"] as const;

export default async function HomePage({ params }: PageProps<"/[lng]">) {
  const { lng } = await params;

  const { t } = await getT(["landing", "common", "auth"], { lng });

  const close = t("close", {
    ns: "auth",
  });

  const samples = sampleIds.map((id) => ({
    id,

    topic: t(`samples.${id}.topic`, {
      ns: "landing",
    }),

    title: t(`samples.${id}.title`, {
      ns: "landing",
    }),

    city: t(`samples.${id}.city`, {
      ns: "landing",
    }),
  }));

  const accountLinks = (
    <div className={styles.accounts} dir="ltr">
      <Link
        href={`/${lng}/login`}
        className={cn(
          buttonVariants({
            variant: "outline",
          }),
          styles.login,
        )}
      >
        {t("actions.login", {
          ns: "common",
        })}
      </Link>

      <Link href={`/${lng}/signup`} className={buttonVariants()}>
        {t("actions.signup", {
          ns: "common",
        })}
      </Link>
    </div>
  );

  return (
    <div className={styles.page}>
      <div className={styles.scene} aria-hidden="true">
        <Image
          src="/images/conference.jpg"
          alt=""
          fill
          sizes="(max-aspect-ratio: 185/100) 185vh, 100vw"
          loading="eager"
          fetchPriority="high"
        />
      </div>

      <header className={styles.header}>
        <nav className={styles.nav} dir="ltr">
          <Link href={`/${lng}`} className={styles.brand}>
            {t("brand", {
              ns: "common",
            })}
          </Link>

          <LanguageLink lng={lng} className={styles.language} />

          {accountLinks}
        </nav>
      </header>

      <main className={styles.hero}>
        <div className={styles.focus}>
          <h1>
            {t("title", {
              ns: "landing",
            })}

            <span>
              {t("questionMark", {
                ns: "landing",
              })}
            </span>
          </h1>

          <EventSearch
            key={lng}
            events={samples}
            labels={{
              placeholder: t("placeholder", {
                ns: "landing",
              }),

              search: t("search", {
                ns: "landing",
              }),

              results: t("results", {
                ns: "landing",
              }),

              preview: t("preview", {
                ns: "landing",
              }),

              empty: t("empty", {
                ns: "landing",
              }),

              close,
            }}
          />
        </div>

        <Dialog>
          <DialogTrigger className={styles.host}>
            {t("host", {
              ns: "landing",
            })}

            <ArrowUpRight size={22} aria-hidden />
          </DialogTrigger>

          <DialogContent className={styles.popup} showCloseButton={false}>
            <DialogClose className={styles.close} aria-label={close}>
              <X size={18} aria-hidden />
            </DialogClose>

            <DialogTitle>
              {t("host", {
                ns: "landing",
              })}
            </DialogTitle>

            <DialogDescription>
              {t("hostInfo", {
                ns: "landing",
              })}
            </DialogDescription>

            {accountLinks}
          </DialogContent>
        </Dialog>
      </main>
    </div>
  );
}
