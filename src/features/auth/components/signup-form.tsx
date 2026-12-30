"use client";

import { useCallback, useId, useState } from "react";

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

import { useAuthDraft, type AuthDraft } from "./auth-language-link";

import { ProfileForm } from "./profile-form";

type SignupFormProps = {
  eventId?: string;
};

type ProfileStep = {
  contact: SignupFormValues;
  draft?: ProfileFormValues;
};

const IS_DEVELOPMENT = process.env.NODE_ENV === "development";

export function SignupForm({ eventId }: SignupFormProps) {
  const { t } = useT("auth");

  const id = useId();

  const [profileStep, setProfileStep] = useState<ProfileStep | null>(null);

  const [profileDraft, setProfileDraft] = useState<ProfileFormValues>();

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),

    defaultValues: {
      phone: "",
      termsAccepted: false,
    },

    mode: "onSubmit",

    reValidateMode: "onChange",
  });

  const restoreDraft = useCallback(
    (draft: AuthDraft) => {
      if (draft.step === "login") {
        return;
      }

      const contact = {
        phone: draft.phone,
        termsAccepted: draft.termsAccepted,
      };

      reset(contact);

      if (draft.step !== "profile" || !IS_DEVELOPMENT) {
        return;
      }

      const result = signupSchema.safeParse(contact);

      if (!result.success) {
        return;
      }

      setProfileStep({
        contact: result.data,

        draft: {
          firstName: draft.firstName,
          lastName: draft.lastName,
          email: draft.email,
        },
      });
    },
    [reset],
  );

  useAuthDraft("signup", restoreDraft);

  function onSubmit(values: SignupFormValues) {
    if (!IS_DEVELOPMENT) {
      return;
    }

    console.info("[AUTH] SIGNUP REQUEST", {
      phone: values.phone,
      termsAccepted: values.termsAccepted,
      ...(eventId ? { eventId } : {}),
    });

    // Development only.
    // Integrate the backend and Sina's OTP flow here.

    setProfileStep({
      contact: values,
      draft: profileDraft,
    });
  }

  function handleEditPhone(values: ProfileFormValues) {
    setProfileDraft(values);

    setProfileStep(null);
  }

  if (profileStep && IS_DEVELOPMENT) {
    return (
      <ProfileForm
        contact={profileStep.contact}
        defaultValues={profileStep.draft}
        eventId={eventId}
        onEditPhone={handleEditPhone}
      />
    );
  }

  return (
    <form noValidate data-auth-step="signup" onSubmit={handleSubmit(onSubmit)}>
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
            disabled={isSubmitting || !IS_DEVELOPMENT}
          >
            {t("submit")}
          </Button>
        </Field>

        {!IS_DEVELOPMENT && (
          <FieldDescription role="status" className="text-center">
            {t("authUnavailable")}
          </FieldDescription>
        )}
      </FieldGroup>
    </form>
  );
}
