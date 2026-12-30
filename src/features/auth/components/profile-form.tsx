import { useCallback, useEffect, useId } from "react";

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
} from "@/components/ui/field";

import {
  profileSchema,
  type ProfileFormValues,
  type SignupFormValues,
} from "../schema";

import { useAuthDraftReader } from "../auth-page-draft";

type ProfileFormProps = {
  contact: SignupFormValues;

  defaultValues?: ProfileFormValues;

  disabled?: boolean;

  onSubmit: (values: ProfileFormValues) => void | Promise<void>;

  onEditPhone: (values: ProfileFormValues) => void;

  onChange?: () => void;
};

const nameFields = [
  {
    name: "firstName",
    autoComplete: "given-name",
    placeholder: "firstNamePlaceholder",
  },
  {
    name: "lastName",
    autoComplete: "family-name",
    placeholder: "lastNamePlaceholder",
  },
] as const;

export function ProfileForm({
  contact,
  defaultValues,
  disabled = false,
  onSubmit,
  onEditPhone,
  onChange,
}: ProfileFormProps) {
  const { t } = useT("auth");

  const id = useId();

  const {
    register,
    handleSubmit,
    getValues,
    setFocus,
    formState: { errors, isSubmitting },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),

    defaultValues: defaultValues ?? {
      firstName: "",
      lastName: "",
      email: "",
    },

    mode: "onSubmit",

    reValidateMode: "onChange",
  });

  useEffect(() => {
    setFocus("firstName");
  }, [setFocus]);

  const readDraft = useCallback(
    () => ({
      step: "profile" as const,
      contact,
      values: getValues(),
    }),
    [contact, getValues],
  );

  useAuthDraftReader(readDraft);

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} onChange={onChange}>
      <FieldGroup className="gap-4">
        <div className="flex flex-col items-center gap-2 text-center">
          <h2 className="text-xl font-semibold">{t("profileTitle")}</h2>

          <FieldDescription className="text-center">
            {t("profileHint")}
          </FieldDescription>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-col gap-1">
            <span className="text-xs text-muted-foreground">{t("phone")}</span>

            <bdi dir="ltr" className="text-sm font-medium text-foreground">
              {contact.phone}
            </bdi>
          </div>

          <Button
            type="button"
            variant="link"
            size="sm"
            className="px-0"
            disabled={isSubmitting}
            onClick={() => {
              onEditPhone(getValues());
            }}
          >
            {t("editPhone")}
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-3 min-[360px]:grid-cols-2">
          {nameFields.map((field) => {
            const error = errors[field.name];

            const fieldId = `${id}-${field.name}`;

            return (
              <Field
                key={field.name}
                data-invalid={!!error}
                className="min-w-0"
              >
                <FieldLabel htmlFor={fieldId}>{t(field.name)}</FieldLabel>

                <Input
                  id={fieldId}
                  type="text"
                  dir="auto"
                  autoComplete={field.autoComplete}
                  placeholder={t(field.placeholder)}
                  required
                  className="h-10 bg-white"
                  aria-invalid={!!error}
                  aria-describedby={error ? `${fieldId}-error` : undefined}
                  {...register(field.name)}
                />

                {error && (
                  <FieldError id={`${fieldId}-error`}>
                    {t(error.message ?? "required")}
                  </FieldError>
                )}
              </Field>
            );
          })}
        </div>

        <Field data-invalid={!!errors.email}>
          <FieldLabel htmlFor={`${id}-email`}>
            {t("email")}

            <span className="text-xs font-normal text-muted-foreground">
              ({t("optional")})
            </span>
          </FieldLabel>

          <Input
            id={`${id}-email`}
            type="email"
            dir="ltr"
            autoComplete="email"
            autoCapitalize="none"
            placeholder={t("emailPlaceholder")}
            spellCheck={false}
            className="h-10 bg-white"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? `${id}-email-error` : undefined}
            {...register("email")}
          />

          {errors.email && (
            <FieldError id={`${id}-email-error`}>
              {t("invalidEmail")}
            </FieldError>
          )}
        </Field>

        <Field>
          <Button
            type="submit"
            size="lg"
            className="h-11"
            disabled={disabled || isSubmitting}
          >
            {t("completeSignup")}
          </Button>
        </Field>
      </FieldGroup>
    </form>
  );
}
