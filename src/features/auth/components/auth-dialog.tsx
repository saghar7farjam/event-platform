"use client";

import { useT } from "next-i18next/client";

import { Button } from "@/components/ui/button";

import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from "@/components/ui/dialog";

import type { AuthMode } from "../schema";

import { AuthForm } from "./auth-form";

type AuthDialogProps = {
  mode: AuthMode;

  event?: {
    id: string;
    title: string;
  };
};

export function AuthDialog({ mode, event }: AuthDialogProps) {
  const { t } = useT("auth");

  const isLogin = mode === "login";

  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button className="rounded-full bg-teal-900 px-5 text-white hover:bg-teal-800" />
        }
      >
        {event ? t("join") : t(mode)}
      </DialogTrigger>

      <DialogContent
        showCloseButton={false}
        className="max-h-[90dvh] gap-5 overflow-y-auto rounded-3xl p-6 sm:p-7"
      >
        <DialogTitle className="sr-only">{t(mode)}</DialogTitle>

        <DialogDescription
          className={event ? "text-center text-sm font-medium" : "sr-only"}
        >
          {event?.title ?? t(isLogin ? "contactHint" : "signupHint")}
        </DialogDescription>

        <AuthForm key={mode} mode={mode} eventId={event?.id} />

        <DialogClose render={<Button type="button" variant="ghost" />}>
          {t("close")}
        </DialogClose>
      </DialogContent>
    </Dialog>
  );
}
