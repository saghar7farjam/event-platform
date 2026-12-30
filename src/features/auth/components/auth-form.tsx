"use client";

import { useId, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useT } from "next-i18next/client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { authSchema, type AuthMode, type AuthFormValues } from "../schema";

type AuthFormProps = {
  mode: AuthMode;
  eventId?: string;
};

export function AuthForm({ mode, eventId }: AuthFormProps) {
  const { t } = useT("auth");

  const id = useId();

  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AuthFormValues>({
    resolver: zodResolver(authSchema),

    defaultValues: {
      phone: "",
    },
  });

  function submit({ phone }: AuthFormValues) {
    if (process.env.NODE_ENV === "development") {
      console.log("Auth Form Submitted:", {
        mode,
        phone,
        eventId,
      });
    }

    setSubmitted(true);
  }

  return (
    <form noValidate onSubmit={handleSubmit(submit)} className="grid gap-4">
      <Label htmlFor={id}>{t("phone")}</Label>

      <Input
        id={id}
        type="tel"
        dir="ltr"
        autoComplete="tel-national"
        placeholder="09123456789"
        required
        className="h-12 rounded-xl bg-white px-4 tracking-wider text-stone-900"
        aria-invalid={!!errors.phone}
        aria-describedby={errors.phone ? `${id}-error` : undefined}
        {...register("phone", {
          onChange: () => setSubmitted(false),
        })}
      />

      {errors.phone && (
        <p id={`${id}-error`} role="alert" className="text-sm text-destructive">
          {t("invalid")}
        </p>
      )}

      <Button
        type="submit"
        className="h-12 rounded-xl bg-teal-900 text-white hover:bg-teal-800"
      >
        {t("submit")}
      </Button>

      <p role="status" className="text-sm leading-6">
        {submitted && t("demo")}
      </p>
    </form>
  );
}
