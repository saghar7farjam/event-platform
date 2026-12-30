"use client";

import { useT } from "next-i18next/client";

import { Button } from "@/components/ui/button";

import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogClose,
  DialogDescription,
} from "@/components/ui/dialog";

import { AuthForm } from "./auth-form";

import type { AuthMode } from "../schema";

type AuthDialogProps = {
  mode: AuthMode;

  event?: {
    id: string;
    title: string;
  };
};

export function AuthDialog({ mode, event }: AuthDialogProps) {
  const { t } = useT("auth");

  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button className="rounded-full bg-teal-900 px-5 text-white hover:bg-teal-800" />
        }
      >
        {event ? t("join") : t(mode)}
      </DialogTrigger>

      <DialogContent showCloseButton={false} className="gap-5 rounded-3xl p-7">
        <DialogTitle>{t(mode)}</DialogTitle>

        <DialogDescription>
          {event?.title ?? t(mode === "login" ? "loginHint" : "signupHint")}
        </DialogDescription>

        <AuthForm mode={mode} eventId={event?.id} />

        <DialogClose render={<Button variant="ghost" />}>
          {t("close")}
        </DialogClose>
      </DialogContent>
    </Dialog>
  );
}
