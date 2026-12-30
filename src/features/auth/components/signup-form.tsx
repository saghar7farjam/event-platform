import { useCallback, useId } from "react";

import { Controller, useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import { useT } from "next-i18next/client";

import { Button } from "@/components/ui/button";

import { Checkbox } from "@/components/ui/checkbox";

import { Input } from "@/components/ui/input";

import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";

import {
  signupSchema,
  type SignupFormValues,
  type ProfileFormValues,
} from "../schema";

import { useAuthDraftReader } from "../auth-page-draft";

type SignupFormProps = {
  defaultValues?: SignupFormValues;

  profileDraft?: ProfileFormValues;

  disabled?: boolean;

  onSubmit: (values: SignupFormValues) => void | Promise<void>;
};

export function SignupForm({
  defaultValues,
  profileDraft,
  disabled = false,
  onSubmit,
}: SignupFormProps) {
  const { t } = useT("auth");

  const id = useId();

  const {
    register,
    control,
    handleSubmit,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),

    defaultValues: defaultValues ?? {
      phone: "",
      termsAccepted: false,
    },

    mode: "onSubmit",

    reValidateMode: "onChange",
  });

  const readDraft = useCallback(
    () => ({
      step: "signup" as const,
      values: getValues(),
      profile: profileDraft,
    }),
    [getValues, profileDraft],
  );

  useAuthDraftReader(readDraft);

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)}>
      <FieldGroup>
        <div className="flex flex-col items-center gap-2 text-center">
          <h2 className="text-2xl font-bold">{t("create")}</h2>

          <FieldDescription className="text-center text-balance">
            {t("signupHint")}
          </FieldDescription>
        </div>

        <Field data-invalid={!!errors.phone}>
          <div className="flex items-center justify-between gap-3">
            <FieldLabel htmlFor={`${id}-phone`}>{t("phone")}</FieldLabel>

            <bdi
              dir="ltr"
              className="text-xs font-medium text-muted-foreground"
            >
              IR +98
            </bdi>
          </div>

          <Input
            id={`${id}-phone`}
            type="tel"
            inputMode="tel"
            dir="ltr"
            autoComplete="tel"
            placeholder="09123456789"
            required
            className="h-11 bg-white tracking-wider"
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? `${id}-phone-error` : undefined}
            {...register("phone")}
          />

          {errors.phone && (
            <FieldError id={`${id}-phone-error`}>
              {t(errors.phone.message ?? "invalid")}
            </FieldError>
          )}
        </Field>

        <Controller
          name="termsAccepted"
          control={control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <Field orientation="horizontal">
                <Checkbox
                  id={`${id}-terms`}
                  name={field.name}
                  ref={field.ref}
                  checked={field.value}
                  onCheckedChange={(checked) => {
                    field.onChange(checked === true);
                  }}
                  onBlur={field.onBlur}
                  required
                  aria-invalid={fieldState.invalid}
                  aria-describedby={
                    fieldState.error ? `${id}-terms-error` : undefined
                  }
                />

                <FieldLabel
                  htmlFor={`${id}-terms`}
                  className="cursor-pointer text-sm font-normal leading-6"
                >
                  {t("termsAccepted")}
                </FieldLabel>
              </Field>

              {fieldState.error && (
                <FieldError id={`${id}-terms-error`}>
                  {t("termsRequired")}
                </FieldError>
              )}
            </Field>
          )}
        />

        <Field>
          <Button
            type="submit"
            size="lg"
            className="h-11"
            disabled={disabled || isSubmitting}
          >
            {t("submit")}
          </Button>
        </Field>
      </FieldGroup>
    </form>
  );
}
