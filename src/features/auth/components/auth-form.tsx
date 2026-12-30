import { useState } from "react";

import { useT } from "next-i18next/client";

import { FieldDescription } from "@/components/ui/field";

import { toast } from "@/components/ui/toast";

import {
  signupSchema,
  type AuthMode,
  type LoginFormValues,
  type SignupFormValues,
  type ProfileFormValues,
} from "../schema";

import {
  IS_AUTH_DEMO,
  createSignupPayload,
  submitAuthDemo,
  type AuthDemoEvent,
  type AuthDemoHandler,
} from "../auth-demo";

import { useAuthPageDraft, type AuthDraft } from "../auth-page-draft";

import { LoginForm } from "./login-form";

import { SignupForm } from "./signup-form";

import { ProfileForm } from "./profile-form";

type AuthFormProps = {
  mode: AuthMode;

  onDemoSubmit?: AuthDemoHandler;
};

type SignupState =
  | {
      step: "signup";

      contact?: SignupFormValues;

      profile?: ProfileFormValues;
    }
  | {
      step: "profile";

      contact: SignupFormValues;

      profile?: ProfileFormValues;
    };

function getInitialSignupState(draft?: AuthDraft): SignupState {
  if (draft?.step === "signup") {
    return {
      step: "signup",
      contact: draft.values,
      profile: draft.profile,
    };
  }

  if (draft?.step === "profile" && IS_AUTH_DEMO) {
    const result = signupSchema.safeParse(draft.contact);

    if (result.success) {
      return {
        step: "profile",
        contact: result.data,
        profile: draft.values,
      };
    }
  }

  return {
    step: "signup",
  };
}

export function AuthForm({ mode, onDemoSubmit }: AuthFormProps) {
  return <AuthFlow key={mode} mode={mode} onDemoSubmit={onDemoSubmit} />;
}

function AuthFlow({ mode, onDemoSubmit }: AuthFormProps) {
  const { t } = useT("auth");

  const initialDraft = useAuthPageDraft()?.initialDraft;

  const [signup, setSignup] = useState<SignupState>(() =>
    getInitialSignupState(initialDraft),
  );

  function runDemo(event: AuthDemoEvent): boolean {
    const result = submitAuthDemo(event);

    if (!result.ok) {
      toast.error(t(result.reason));

      return false;
    }

    onDemoSubmit?.(result.event);

    return true;
  }

  function handleLogin(values: LoginFormValues) {
    const submitted = runDemo({
      type: "login",
      data: values,
    });

    if (submitted) {
      toast.info(t("demoLoginSuccess"));
    }
  }

  function handleGoogle() {
    const submitted = runDemo({
      type: "google",

      data: {
        method: "google",
      },
    });

    if (submitted) {
      toast.info(t("demoGoogleSuccess"));
    }
  }

  function handleSignup(values: SignupFormValues) {
    const submitted = runDemo({
      type: "signup-request",
      data: values,
    });

    if (!submitted) {
      return;
    }

    // Development only.
    // Integrate the backend and Sina's OTP flow here.

    setSignup({
      step: "profile",

      contact: values,

      profile: signup.profile,
    });
  }

  function handleProfile(values: ProfileFormValues) {
    if (signup.step !== "profile") {
      return;
    }

    const payload = createSignupPayload(signup.contact, values);

    const submitted = runDemo({
      type: "signup-complete",
      data: payload,
    });

    if (submitted) {
      toast.info(t("demoSignupSuccess"));
    }
  }

  function handleEditPhone(values: ProfileFormValues) {
    if (signup.step !== "profile") {
      return;
    }

    setSignup({
      step: "signup",

      contact: signup.contact,

      profile: values,
    });
  }

  function renderForm() {
    if (mode === "login") {
      return (
        <LoginForm
          defaultValues={
            initialDraft?.step === "login" ? initialDraft.values : undefined
          }
          disabled={!IS_AUTH_DEMO}
          onSubmit={handleLogin}
          onGoogle={handleGoogle}
        />
      );
    }

    if (signup.step === "profile") {
      return (
        <ProfileForm
          contact={signup.contact}
          defaultValues={signup.profile}
          disabled={!IS_AUTH_DEMO}
          onSubmit={handleProfile}
          onEditPhone={handleEditPhone}
        />
      );
    }

    return (
      <SignupForm
        defaultValues={signup.contact}
        profileDraft={signup.profile}
        disabled={!IS_AUTH_DEMO}
        onSubmit={handleSignup}
      />
    );
  }

  return (
    <>
      {renderForm()}

      {!IS_AUTH_DEMO && (
        <FieldDescription role="status" className="mt-3 text-center">
          {t("authUnavailable")}
        </FieldDescription>
      )}
    </>
  );
}
