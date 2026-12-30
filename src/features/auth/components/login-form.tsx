import { useCallback, useId } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useT } from "next-i18next/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuthDraftReader } from "../auth-page-draft";

import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field";

import {
  loginSchema,
  type LoginFormInput,
  type LoginFormValues,
} from "../schema";


type LoginFormProps = {
  defaultValues?: LoginFormInput;

  disabled?: boolean;

  onSubmit: (values: LoginFormValues) => void | Promise<void>;

  onGoogle: () => void;

  onChange?: () => void;
};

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

export function LoginForm({
  defaultValues,
  disabled = false,
  onSubmit,
  onGoogle,
  onChange,
}: LoginFormProps) {
  const { t } = useT("auth");

  const id = useId();

  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormInput, unknown, LoginFormValues>({
    resolver: zodResolver(loginSchema),

    defaultValues: defaultValues ?? {
      identifier: "",
    },

    mode: "onSubmit",

    reValidateMode: "onChange",
  });

  const readDraft = useCallback(
    () => ({
      step: "login" as const,
      values: getValues(),
    }),
    [getValues],
  );

  useAuthDraftReader(readDraft);

  const isDisabled = disabled || isSubmitting;

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} onChange={onChange}>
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
            disabled={isDisabled}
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
            onClick={onGoogle}
            disabled={isDisabled}
          >
            <GoogleIcon />

            {t("googleLogin")}
          </Button>
        </Field>
      </FieldGroup>
    </form>
  );
}
