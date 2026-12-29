"use client";

import { useT } from "next-i18next/client";

import { Button } from "@/components/ui/button";

import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogClose,
} from "@/components/ui/dialog";

import type { AuthMode } from "../schema";

import { AuthForm } from "./auth-form";

type AuthDialogProps = {
  mode: AuthMode;
};

export function AuthDialog({ mode }: AuthDialogProps) {
  const { t } = useT("auth");

  return (
    <Dialog>
      <DialogTrigger render={<Button />}>{t(mode)}</DialogTrigger>

      <DialogContent showCloseButton={false}>
        <DialogTitle>{t(mode)}</DialogTitle>

        <AuthForm mode={mode} />

        <DialogClose render={<Button variant="outline" />}>
          {t("close")}
        </DialogClose>
      </DialogContent>
    </Dialog>
  );
}
