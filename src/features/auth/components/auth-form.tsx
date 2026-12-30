"use client";

import { useEffect, useId, useState } from "react";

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
  FieldSeparator,
} from "@/components/ui/field";

import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";

import {
  OTP_LENGTH,
  normalizeDigits,
  loginSchema,
  signupSchema,
  otpSchema,
  profileSchema,
  type AuthMode,
  type LoginFormValues,
  type SignupFormValues,
  type OtpFormValues,
  type ProfileFormValues,
} from "../schema";

type AuthFormProps = {
  mode: AuthMode;
  eventId?: string;
};

type AuthStep = "contact" | "otp" | "profile" | "done";

const RESEND_SECONDS = 60;

const IS_DEVELOPMENT = process.env.NODE_ENV === "development";

const GOOGLE_AUTH_URL = process.env.NEXT_PUBLIC_GOOGLE_AUTH_START;

function generateDemoCode() {
  return Array.from({ length: OTP_LENGTH }, () =>
    Math.floor(Math.random() * 10),
  ).join("");
}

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

export function AuthForm({ mode, eventId }: AuthFormProps) {
  const { t } = useT("auth");

  const id = useId();

  const isLogin = mode === "login";

  const [step, setStep] = useState<AuthStep>("contact");

  const [identifier, setIdentifier] = useState("");

  const [demoCode, setDemoCode] = useState("");

  const [seconds, setSeconds] = useState(0);

  const [message, setMessage] = useState<
    "googleUnavailable" | "demoNotice" | null
  >(null);

  // Login form

  const loginForm = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),

    defaultValues: {
      identifier: "",
    },
  });

  // Signup form

  const signupForm = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),

    defaultValues: {
      phone: "",
      termsAccepted: false,
    },
  });

  // OTP form

  const otpForm = useForm<OtpFormValues>({
    resolver: zodResolver(otpSchema),

    defaultValues: {
      code: "",
    },
  });

  // Profile form

  const profileForm = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),

    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
    },
  });

  const focusOtp = otpForm.setFocus;
  const focusProfile = profileForm.setFocus;

  // Resend countdown

  useEffect(() => {
    if (step !== "otp" || seconds <= 0) {
      return;
    }

    const timer = window.setTimeout(() => {
      setSeconds((current) => Math.max(0, current - 1));
    }, 1000);

    return () => {
      window.clearTimeout(timer);
    };
  }, [step, seconds]);

  // Step focus management

  useEffect(() => {
    if (step === "otp") {
      focusOtp("code");
    }

    if (step === "profile") {
      focusProfile("firstName");
    }
  }, [step, focusOtp, focusProfile]);

  // Request verification code

  function requestCode(value: string) {
    if (!IS_DEVELOPMENT) {
      setMessage("demoNotice");
      return;
    }

    const code = generateDemoCode();

    setIdentifier(value);
    setDemoCode(code);

    setSeconds(RESEND_SECONDS);
    setMessage(null);

    otpForm.reset();

    setStep("otp");

    console.info("Auth OTP requested:", {
      mode,
      identifier: value,
      eventId,
    });
  }

  // Login submission

  function handleLogin(values: LoginFormValues) {
    requestCode(values.identifier);
  }

  // Signup submission

  function handleSignup(values: SignupFormValues) {
    requestCode(values.phone);
  }

  // OTP verification

  function handleVerify(values: OtpFormValues) {
    if (!IS_DEVELOPMENT || !demoCode) {
      return;
    }

    if (values.code !== demoCode) {
      otpForm.setError(
        "code",
        {
          type: "manual",
          message: "incorrectOtp",
        },
        {
          shouldFocus: true,
        },
      );

      return;
    }

    setDemoCode("");
    setSeconds(0);

    otpForm.reset();

    if (isLogin) {
      console.info("Login demo completed:", {
        identifier,
        eventId,
      });

      setStep("done");
      return;
    }

    setStep("profile");
  }

  // Complete signup

  function handleProfile(values: ProfileFormValues) {
    if (!IS_DEVELOPMENT || !identifier) {
      return;
    }

    console.info("Signup demo completed:", {
      phone: identifier,
      firstName: values.firstName,
      lastName: values.lastName,
      email: values.email || undefined,
      termsAccepted: signupForm.getValues("termsAccepted"),
      eventId,
    });

    setStep("done");
  }

  // Resend verification code

  function handleResend() {
    if (seconds > 0 || !identifier || step !== "otp") {
      return;
    }

    requestCode(identifier);
  }

  // Edit mobile number or email

  function handleEdit() {
    setDemoCode("");
    setIdentifier("");
    setSeconds(0);
    setMessage(null);

    otpForm.reset();

    setStep("contact");
  }

  // Google authentication

  function handleGoogleLogin() {
    if (!GOOGLE_AUTH_URL) {
      setMessage("googleUnavailable");
      return;
    }

    window.location.assign(GOOGLE_AUTH_URL);
  }

  // Restart demo

  function handleRestart() {
    loginForm.reset();
    signupForm.reset();
    profileForm.reset();

    handleEdit();
  }

  // Success state

  if (step === "done") {
    return (
      <FieldGroup>
        <div className="flex flex-col items-center gap-2 text-center">
          <h2 className="text-xl font-semibold">
            {t(isLogin ? "demoLoginSuccess" : "demoSignupSuccess")}
          </h2>

          <FieldDescription role="status" className="text-center">
            {t("demoNotice")}
          </FieldDescription>
        </div>

        <Field>
          <Button
            type="button"
            variant="outline"
            size="lg"
            onClick={handleRestart}
          >
            {t("restart")}
          </Button>
        </Field>
      </FieldGroup>
    );
  }

  // Profile completion

  if (step === "profile") {
    const { errors } = profileForm.formState;

    return (
      <form noValidate onSubmit={profileForm.handleSubmit(handleProfile)}>
        <FieldGroup className="gap-4">
          <div className="flex flex-col items-center gap-2 text-center">
            <h2 className="text-xl font-semibold">{t("profileTitle")}</h2>

            <FieldDescription className="text-center">
              {t("profileHint")}
            </FieldDescription>
          </div>

          <Field>
            <FieldDescription className="flex flex-wrap items-center justify-between gap-2">
              <span>{t("verifiedPhone")}</span>

              <bdi dir="ltr" className="font-medium text-foreground">
                {identifier}
              </bdi>
            </FieldDescription>
          </Field>

          <FieldGroup className="grid grid-cols-1 gap-3 min-[360px]:grid-cols-2">
            <Field data-invalid={!!errors.firstName} className="min-w-0">
              <FieldLabel htmlFor={`${id}-first-name`}>
                {t("firstName")}
              </FieldLabel>

              <Input
                id={`${id}-first-name`}
                autoComplete="given-name"
                required
                className="h-10 bg-white"
                aria-invalid={!!errors.firstName}
                aria-describedby={
                  errors.firstName ? `${id}-first-name-error` : undefined
                }
                {...profileForm.register("firstName")}
              />

              {errors.firstName && (
                <FieldError id={`${id}-first-name-error`}>
                  {t("required")}
                </FieldError>
              )}
            </Field>

            <Field data-invalid={!!errors.lastName} className="min-w-0">
              <FieldLabel htmlFor={`${id}-last-name`}>
                {t("lastName")}
              </FieldLabel>

              <Input
                id={`${id}-last-name`}
                autoComplete="family-name"
                required
                className="h-10 bg-white"
                aria-invalid={!!errors.lastName}
                aria-describedby={
                  errors.lastName ? `${id}-last-name-error` : undefined
                }
                {...profileForm.register("lastName")}
              />

              {errors.lastName && (
                <FieldError id={`${id}-last-name-error`}>
                  {t("required")}
                </FieldError>
              )}
            </Field>
          </FieldGroup>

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
              spellCheck={false}
              placeholder="name@example.com"
              className="h-10 bg-white"
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? `${id}-email-error` : undefined}
              {...profileForm.register("email")}
            />

            {errors.email && (
              <FieldError id={`${id}-email-error`}>
                {t("invalidEmail")}
              </FieldError>
            )}
          </Field>

          <Field>
            <Button type="submit" size="lg" className="h-11">
              {t("completeSignup")}
            </Button>
          </Field>

          <Button type="button" variant="link" onClick={handleEdit}>
            {t("editPhone")}
          </Button>
        </FieldGroup>
      </form>
    );
  }

  // OTP verification

  if (step === "otp") {
    const { errors } = otpForm.formState;

    return (
      <form noValidate onSubmit={otpForm.handleSubmit(handleVerify)}>
        <FieldGroup>
          <div className="flex flex-col items-center gap-2 text-center">
            <h2 className="text-xl font-semibold">{t("otpTitle")}</h2>

            <FieldDescription className="text-center">
              {t("otpHint")}
            </FieldDescription>

            <bdi dir="ltr" className="max-w-full text-sm font-medium break-all">
              {identifier}
            </bdi>
          </div>

          {IS_DEVELOPMENT && demoCode && (
            <FieldDescription
              role="status"
              className="rounded-lg bg-muted px-3 py-2 text-center"
            >
              {t("demoCode", {
                code: demoCode,
              })}
            </FieldDescription>
          )}

          <Controller
            name="code"
            control={otpForm.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid} className="items-center">
                <FieldLabel htmlFor={`${id}-otp`} className="justify-center">
                  {t("otp")}
                </FieldLabel>

                <div dir="ltr" className="flex justify-center">
                  <InputOTP
                    id={`${id}-otp`}
                    name={field.name}
                    ref={field.ref}
                    value={field.value}
                    onBlur={field.onBlur}
                    onChange={(value) => {
                      field.onChange(
                        normalizeDigits(value)
                          .replace(/\D/g, "")
                          .slice(0, OTP_LENGTH),
                      );
                    }}
                    pasteTransformer={(value) =>
                      normalizeDigits(value).replace(/\D/g, "")
                    }
                    maxLength={OTP_LENGTH}
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    aria-invalid={fieldState.invalid}
                    aria-describedby={
                      fieldState.error ? `${id}-otp-error` : undefined
                    }
                  >
                    <InputOTPGroup>
                      {Array.from({ length: OTP_LENGTH }, (_, index) => (
                        <InputOTPSlot
                          key={index}
                          index={index}
                          className="size-9 bg-white text-base sm:size-10"
                        />
                      ))}
                    </InputOTPGroup>
                  </InputOTP>
                </div>

                {errors.code && (
                  <FieldError id={`${id}-otp-error`} className="text-center">
                    {t(
                      errors.code.message === "incorrectOtp"
                        ? "incorrectOtp"
                        : "invalidOtp",
                    )}
                  </FieldError>
                )}
              </Field>
            )}
          />

          <Field>
            <Button type="submit" size="lg" className="h-11">
              {t(isLogin ? "login" : "verify")}
            </Button>
          </Field>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <Button
              type="button"
              variant="link"
              size="sm"
              className="px-0"
              onClick={handleEdit}
            >
              {t(isLogin ? "editIdentifier" : "editPhone")}
            </Button>

            <Button
              type="button"
              variant="link"
              size="sm"
              className="px-0"
              onClick={handleResend}
              disabled={seconds > 0}
            >
              {seconds > 0 ? t("resendIn", { seconds }) : t("resendCode")}
            </Button>
          </div>
        </FieldGroup>
      </form>
    );
  }

  // Login — based on shadcn login-04

  if (isLogin) {
    const { errors } = loginForm.formState;

    return (
      <form
        noValidate
        onSubmit={loginForm.handleSubmit(handleLogin)}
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
              {...loginForm.register("identifier")}
            />

            {errors.identifier && (
              <FieldError id={`${id}-identifier-error`}>
                {t("invalidIdentifier")}
              </FieldError>
            )}
          </Field>

          <Field>
            <Button type="submit" size="lg" className="h-11">
              {t("sendCode")}
            </Button>
          </Field>

          <FieldSeparator className="*:data-[slot=field-separator-content]:bg-card">
            {t("or")}
          </FieldSeparator>

          <Field>
            <Button
              variant="outline"
              type="button"
              size="lg"
              className="h-11 gap-2 bg-white"
              onClick={handleGoogleLogin}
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
        </FieldGroup>
      </form>
    );
  }

  // Signup — based on shadcn signup-04

  const { errors } = signupForm.formState;

  return (
    <form
      noValidate
      onSubmit={signupForm.handleSubmit(handleSignup)}
      onChange={() => setMessage(null)}
    >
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
            dir="ltr"
            autoComplete="tel-national"
            placeholder="09123456789"
            required
            className="h-11 bg-white tracking-wider"
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? `${id}-phone-error` : undefined}
            {...signupForm.register("phone")}
          />

          {errors.phone && (
            <FieldError id={`${id}-phone-error`}>{t("invalid")}</FieldError>
          )}
        </Field>

        <Controller
          name="termsAccepted"
          control={signupForm.control}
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
          <Button type="submit" size="lg" className="h-11">
            {t("submit")}
          </Button>
        </Field>

        {message && (
          <FieldDescription role="status" className="text-center">
            {t(message)}
          </FieldDescription>
        )}
      </FieldGroup>
    </form>
  );
}
