import { ViewTransition, type ReactNode } from "react";

import Image from "next/image";

import { Ticket } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

import { getLanguageDirection } from "@/i18n/languages";

import styles from "./ticket.module.css";

import "./ticket-flip.css";

type TicketLayoutProps = {
  lng: string;

  image: string;

  children: ReactNode;

  navigationStart: ReactNode;

  navigationEnd: ReactNode;

  variant?: "default" | "signup";

  unoptimizedImage?: boolean;
};

export function TicketLayout({
  lng,
  image,
  children,
  navigationStart,
  navigationEnd,
  variant = "default",
  unoptimizedImage = false,
}: TicketLayoutProps) {
  return (
    <main className={styles.page} data-mode={variant}>
      <ViewTransition
        name="auth-ticket"
        default={{
          "auth-language": "auto",
          default: "none",
        }}
      >
        <Card
          data-auth-ticket=""
          dir={getLanguageDirection(lng)}
          className="w-full max-w-[924px] gap-0 overflow-visible rounded-2xl bg-transparent p-0 shadow-none ring-0 [--card:#fffcf5] [--primary:#25241f] [--primary-foreground:#fff] [--muted-foreground:#60665e] max-[720px]:max-w-[422px]"
        >
          <CardContent className={`${styles.ticket} p-0`}>
            <section className={styles.panel}>
              <nav className={styles.nav}>
                {navigationStart}

                {navigationEnd}
              </nav>

              <div className={styles.content}>{children}</div>
            </section>

            <div className={styles.visual} aria-hidden="true">
              <div className={styles.strip}>
                <Ticket size={26} strokeWidth={1.6} />

                <div className={styles.barcode} />
              </div>

              <div className={styles.photo}>
                <Image
                  src={image}
                  alt=""
                  fill
                  unoptimized={unoptimizedImage}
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
