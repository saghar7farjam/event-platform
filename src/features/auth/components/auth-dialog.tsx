import { useT } from "next-i18next/client";

import { Button } from "@/components/ui/button";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogClose,
} from "@/components/ui/dialog";

import { FieldDescription } from "@/components/ui/field";

import type { AuthMode } from "../schema";

import type { AuthDemoHandler } from "../auth-demo";

import { AuthForm } from "./auth-form";

type AuthDialogProps = {
  open: boolean;

  mode: AuthMode;

  onClose: () => void;

  onModeChange: (mode: AuthMode) => void;

  onDemoSubmit?: AuthDemoHandler;
};

export function AuthDialog({
  open,
  mode,
  onClose,
  onModeChange,
  onDemoSubmit,
}: AuthDialogProps) {
  const { t } = useT("auth");

  const isLogin = mode === "login";

  const otherMode: AuthMode = isLogin ? "signup" : "login";

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) {
          onClose();
        }
      }}
    >
      <DialogContent
        showCloseButton={false}
        className="max-h-[90dvh] gap-5 overflow-y-auto rounded-3xl p-6 sm:p-7"
      >
        <DialogTitle className="sr-only">{t(mode)}</DialogTitle>

        <DialogDescription className="sr-only">
          {t(isLogin ? "contactHint" : "signupHint")}
        </DialogDescription>

        {open && <AuthForm mode={mode} onDemoSubmit={onDemoSubmit} />}

        <FieldDescription className="text-center">
          {t(isLogin ? "newHere" : "hasAccount")}{" "}
          <Button
            type="button"
            variant="link"
            className="h-auto p-0 font-semibold"
            onClick={() => {
              onModeChange(otherMode);
            }}
          >
            {t(isLogin ? "signupLink" : "loginLink")}
          </Button>
        </FieldDescription>

        <DialogClose render={<Button type="button" variant="ghost" />}>
          {t("close")}
        </DialogClose>
      </DialogContent>
    </Dialog>
  );
}
