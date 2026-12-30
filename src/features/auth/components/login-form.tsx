"use client";

import { useCallback, useId, useState } from "react";

import { useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import { useT } from "next-i18next/client";

import { Button } from "@/components/ui/button";

import { Input } from "@/components/ui/input";

import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field";

import { loginSchema, type LoginFormValues } from "../schema";

import { useAuthDraft, type AuthDraft } from "./auth-language-link";

type LoginFormProps = {
  eventId?: string;
};

const IS_DEVELOPMENT = process.env.NODE_ENV === "development";

function GoogleIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="size-4"
    >
      <path
        fill="currentColor"
        d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"
      />
    </svg>
  );
}

export function LoginForm({ eventId }: LoginFormProps) {
  const { t } = useT("auth");

  const id = useId();

  const [message, setMessage] = useState<
    "demoLoginSuccess" | "demoGoogleSuccess" | null
  >(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),

    defaultValues: {
      identifier: "",
    },

    mode: "onSubmit",

    reValidateMode: "onChange",
  });

  const restoreDraft = useCallback(
    (draft: AuthDraft) => {
      if (draft.step !== "login") {
        return;
      }

      reset({
        identifier: draft.identifier,
      });
    },
    [reset],
  );

  useAuthDraft("login", restoreDraft);

  function onSubmit(values: LoginFormValues) {
    if (!IS_DEVELOPMENT) {
      return;
    }

    const method =
      values.identifier.startsWith("+98") && !values.identifier.includes("@")
        ? "phone"
        : "email";

    console.info("[AUTH] LOGIN", {
      identifier: values.identifier,
      method,
      ...(eventId ? { eventId } : {}),
    });

    setMessage("demoLoginSuccess");
  }

  function handleGoogleLogin() {
    if (!IS_DEVELOPMENT) {
      return;
    }

    console.info("[AUTH] GOOGLE LOGIN", {
      method: "google",
      ...(eventId ? { eventId } : {}),
    });

    setMessage("demoGoogleSuccess");
  }

  return (
    <form
      noValidate
      data-auth-step="login"
      onSubmit={handleSubmit(onSubmit)}
      onChange={() => setMessage(null)}
    >
      <FieldGroup>
        <div className="flex flex-col items-center gap-2 text-center">
          <h2 className="text-2xl font-bold">{t("welcome")}</h2>

          <FieldDescription className="text-center text-balance">
            {t("contactHint")}
          </FieldDescription>
        </div>

        <Field data-invalid={!!errors.identifier}>
          <FieldLabel htmlFor={`${id}-identifier`}>
            {t("identifier")}
          </FieldLabel>

          <Input
            id={`${id}-identifier`}
            type="text"
            dir="ltr"
            autoComplete="username"
            autoCapitalize="none"
            spellCheck={false}
            required
            className="h-11 bg-white"
            aria-invalid={!!errors.identifier}
            aria-describedby={
              errors.identifier ? `${id}-identifier-error` : undefined
            }
            {...register("identifier")}
          />

          {errors.identifier && (
            <FieldError id={`${id}-identifier-error`}>
              {t(errors.identifier.message ?? "invalidIdentifier")}
            </FieldError>
          )}
        </Field>

        <Field>
          <Button
            type="submit"
            size="lg"
            className="h-11"
            disabled={isSubmitting || !IS_DEVELOPMENT}
          >
            {t("login")}
          </Button>
        </Field>

        <FieldSeparator className="*:data-[slot=field-separator-content]:bg-card">
          {t("or")}
        </FieldSeparator>

        <Field>
          <Button
            type="button"
            variant="outline"
            size="lg"
            className="h-11 gap-2 bg-white"
            onClick={handleGoogleLogin}
            disabled={isSubmitting || !IS_DEVELOPMENT}
          >
            <GoogleIcon />

            {t("googleLogin")}
          </Button>
        </Field>

        {message && (
          <FieldDescription role="status" className="text-center">
            {t(message)}
          </FieldDescription>
        )}

        {!IS_DEVELOPMENT && (
          <FieldDescription role="status" className="text-center">
            {t("authUnavailable")}
          </FieldDescription>
        )}
      </FieldGroup>
    </form>
  );
}
