"use client";

import { useEffect, useId, useState } from "react";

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

type ProfileFormProps = {
  contact: SignupFormValues;

  defaultValues?: ProfileFormValues;

  eventId?: string;

  onEditPhone: (values: ProfileFormValues) => void;
};

const IS_DEVELOPMENT = process.env.NODE_ENV === "development";

export function ProfileForm({
  contact,
  defaultValues,
  eventId,
  onEditPhone,
}: ProfileFormProps) {
  const { t } = useT("auth");

  const id = useId();

  const [submitted, setSubmitted] = useState(false);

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

  function onSubmit(values: ProfileFormValues) {
    if (!IS_DEVELOPMENT) {
      return;
    }

    const payload = {
      phone: contact.phone,

      termsAccepted: contact.termsAccepted,

      firstName: values.firstName,

      lastName: values.lastName,

      ...(values.email ? { email: values.email } : {}),

      ...(eventId ? { eventId } : {}),
    };

    console.info("[AUTH] SIGNUP COMPLETE", payload);

    setSubmitted(true);
  }

  function handleEditPhone() {
    onEditPhone(getValues());
  }

  return (
    <form
      noValidate
      data-auth-step="profile"
      onSubmit={handleSubmit(onSubmit)}
      onChange={() => setSubmitted(false)}
    >
      <input type="hidden" name="phone" value={contact.phone} />

      {contact.termsAccepted && (
        <input type="hidden" name="termsAccepted" value="true" />
      )}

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
            onClick={handleEditPhone}
          >
            {t("editPhone")}
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-3 min-[360px]:grid-cols-2">
          <Field data-invalid={!!errors.firstName} className="min-w-0">
            <FieldLabel htmlFor={`${id}-firstName`}>
              {t("firstName")}
            </FieldLabel>

            <Input
              id={`${id}-firstName`}
              type="text"
              dir="auto"
              autoComplete="given-name"
              placeholder={t("firstNamePlaceholder")}
              required
              className="h-10 bg-white"
              aria-invalid={!!errors.firstName}
              aria-describedby={
                errors.firstName ? `${id}-firstName-error` : undefined
              }
              {...register("firstName")}
            />

            {errors.firstName && (
              <FieldError id={`${id}-firstName-error`}>
                {t(errors.firstName.message ?? "required")}
              </FieldError>
            )}
          </Field>

          <Field data-invalid={!!errors.lastName} className="min-w-0">
            <FieldLabel htmlFor={`${id}-lastName`}>{t("lastName")}</FieldLabel>

            <Input
              id={`${id}-lastName`}
              type="text"
              dir="auto"
              autoComplete="family-name"
              placeholder={t("lastNamePlaceholder")}
              required
              className="h-10 bg-white"
              aria-invalid={!!errors.lastName}
              aria-describedby={
                errors.lastName ? `${id}-lastName-error` : undefined
              }
              {...register("lastName")}
            />

            {errors.lastName && (
              <FieldError id={`${id}-lastName-error`}>
                {t(errors.lastName.message ?? "required")}
              </FieldError>
            )}
          </Field>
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
            disabled={isSubmitting || !IS_DEVELOPMENT}
          >
            {t("completeSignup")}
          </Button>
        </Field>

        {submitted && (
          <FieldDescription role="status" className="text-center">
            {t("demoSignupSuccess")}
          </FieldDescription>
        )}
      </FieldGroup>
    </form>
  );
}
