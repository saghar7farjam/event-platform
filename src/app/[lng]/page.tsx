import Link from "next/link";

import { ArrowRight } from "lucide-react";

import { cn } from "cn";

import { buttonVariants } from "@/components/ui/button";

import { LanguageLink } from "@/components/language-link";

import { TicketLayout } from "@/components/ticket-layout";

import { getT } from "@/i18n/server";

type HomePageProps = {
  params: Promise<{
    lng: string;
  }>;
};

export default async function HomePage({ params }: HomePageProps) {
  const { lng } = await params;

  const { t } = await getT(["landing", "auth", "common"], { lng });

  return (
    <TicketLayout
      lng={lng}
      image="/images/auth/login.jpg"
      unoptimizedImage
      navigationStart={
        <span className="text-base font-semibold text-[#25241f]">
          {t("brand", { ns: "common" })}
        </span>
      }
      navigationEnd={<LanguageLink lng={lng} animateTicket />}
    >
      <div className="flex flex-col gap-7">
        <div className="flex flex-col gap-3">
          <div
            aria-hidden="true"
            className="h-1 w-10 rounded-full bg-[#ff7143]"
          />

          <h1>{t("title", { ns: "landing" })}</h1>

          <p className="text-base leading-7 text-[#60665e]">
            {t("description", { ns: "landing" })}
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
    </TicketLayout>
  );
}
