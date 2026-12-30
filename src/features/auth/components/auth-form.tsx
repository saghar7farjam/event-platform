"use client";

import type { AuthMode } from "../schema";

import { LoginForm } from "./login-form";

import { SignupForm } from "./signup-form";

type AuthFormProps = {
  mode: AuthMode;
  eventId?: string;
};

export function AuthForm({ mode, eventId }: AuthFormProps) {
  if (mode === "login") {
    return <LoginForm eventId={eventId} />;
  }

  return <SignupForm eventId={eventId} />;
}
