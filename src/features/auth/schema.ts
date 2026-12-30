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
  .regex(/^[\p{L}\p{M}][\p{L}\p{M}\s‌'’-]*$/u, "invalidName")
  .refine((value) => /\p{L}/u.test(value), "invalidName");

export const loginSchema = z.object({
  identifier: z
    .string()
    .trim()
    .min(1, "required")
    .transform((value, context) => {
      const email = emailSchema.safeParse(value);

      if (email.success) {
        return email.data;
      }

      const phone = phoneSchema.safeParse(value);

      if (phone.success) {
        return phone.data;
      }

      context.addIssue({
        code: "custom",
        message: "invalidIdentifier",
      });

      return z.NEVER;
    }),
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

export type LoginFormValues = z.infer<typeof loginSchema>;

export type SignupFormValues = z.infer<typeof signupSchema>;

export type ProfileFormValues = z.infer<typeof profileSchema>;
