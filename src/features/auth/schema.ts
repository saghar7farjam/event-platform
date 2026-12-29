import { z } from "zod";

export type AuthMode = "login" | "signup";

export const authSchema = z.object({
  phone: z
    .string()
    .transform((value) =>
      value
        .trim()
        .replace(/[۰-۹]/g, (digit) => String(digit.charCodeAt(0) - 1776)),
    )
    .pipe(z.string().regex(/^09[0-9]{9}$/)),
});

export type AuthFormValues = z.infer<typeof authSchema>;
