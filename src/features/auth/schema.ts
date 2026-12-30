import { z } from "zod";

export type AuthMode = "login" | "signup";

export const OTP_LENGTH = 6;

export function normalizeDigits(value: string): string {
  return value
    .replace(/[۰-۹]/g, (digit) => String(digit.charCodeAt(0) - 1776))
    .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 1632));
}

const phoneSchema = z
  .string()
  .trim()
  .transform(normalizeDigits)
  .transform((value) => value.replace(/[\s-]/g, "").replace(/^\+98(?=9)/, "0"))
  .pipe(z.string().regex(/^09[0-9]{9}$/, "invalid"));

const emailSchema = z.email();

const nameSchema = z.string().trim().min(1, "required");

// Existing phone form compatibility
export const authSchema = z.object({
  phone: phoneSchema,
});

// Login
export const loginSchema = z.object({
  identifier: z
    .string()
    .trim()
    .transform((value, ctx) => {
      const emailResult = emailSchema.safeParse(value);

      if (emailResult.success) {
        return emailResult.data;
      }

      const phoneResult = phoneSchema.safeParse(value);

      if (phoneResult.success) {
        return phoneResult.data;
      }

      ctx.addIssue({
        code: "custom",
        message: "invalidIdentifier",
      });

      return z.NEVER;
    }),
});

// Signup
export const signupSchema = z.object({
  phone: phoneSchema,

  termsAccepted: z.boolean().refine((value) => value, {
    message: "termsRequired",
  }),
});

// OTP verification
export const otpSchema = z.object({
  code: z
    .string()
    .trim()
    .transform(normalizeDigits)
    .pipe(
      z
        .string()
        .length(OTP_LENGTH, "invalidOtp")
        .regex(/^[0-9]+$/, "invalidOtp"),
    ),
});

// Profile completion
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

// Form types
export type AuthFormValues = z.infer<typeof authSchema>;

export type LoginFormValues = z.infer<typeof loginSchema>;

export type SignupFormValues = z.infer<typeof signupSchema>;

export type OtpFormValues = z.infer<typeof otpSchema>;

export type ProfileFormValues = z.infer<typeof profileSchema>;
