import { z } from "zod";

export type AuthMode = "login" | "signup";

export function normalizeDigits(value: string): string {
  return value
    .replace(/[۰-۹]/g, (digit) => String(digit.charCodeAt(0) - 1776))
    .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 1632));
}

export function normalizePhone(value: string): string {
  const phone = normalizeDigits(value).trim().replace(/[\s-]/g, "");

  if (/^09\d{9}$/.test(phone)) {
    return `+98${phone.slice(1)}`;
  }

  if (/^9\d{9}$/.test(phone)) {
    return `+98${phone}`;
  }

  if (/^00989\d{9}$/.test(phone)) {
    return `+${phone.slice(2)}`;
  }

  return phone;
}

const phoneSchema = z
  .string()
  .trim()
  .min(1, "required")
  .transform(normalizePhone)
  .pipe(z.string().regex(/^\+989\d{9}$/, "invalid"));

const emailSchema = z.email({
  error: "invalidEmail",
});

const nameSchema = z
  .string()
  .trim()
  .min(1, "required")
  .max(80, "nameTooLong")
  .regex(/^[\p{L}\p{M}][\p{L}\p{M}\s\u200C'’-]*$/u, "invalidName")
  .refine((value) => /\p{L}/u.test(value), "invalidName");

export const loginSchema = z
  .object({
    identifier: z.string().trim().min(1, "required"),
  })
  .transform(({ identifier }, context) => {
    const email = emailSchema.safeParse(identifier);

    if (email.success) {
      return {
        identifier: email.data,
        method: "email" as const,
      };
    }

    const phone = phoneSchema.safeParse(identifier);

    if (phone.success) {
      return {
        identifier: phone.data,
        method: "phone" as const,
      };
    }

    context.addIssue({
      code: "custom",
      path: ["identifier"],
      message: "invalidIdentifier",
    });

    return z.NEVER;
  });

export const signupSchema = z.object({
  phone: phoneSchema,

  termsAccepted: z.boolean().refine((value) => value, {
    message: "termsRequired",
  }),
});

export const profileSchema = z.object({
  firstName: nameSchema,

  lastName: nameSchema,

  email: z
    .string()
    .trim()
    .refine((value) => value === "" || emailSchema.safeParse(value).success, {
      message: "invalidEmail",
    }),
});

export type LoginFormInput = z.input<typeof loginSchema>;

export type LoginFormValues = z.output<typeof loginSchema>;

export type SignupFormValues = z.output<typeof signupSchema>;

export type ProfileFormValues = z.output<typeof profileSchema>;
