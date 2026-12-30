import { useState } from "react";

import { useT } from "next-i18next/client";

import { FieldDescription } from "@/components/ui/field";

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

type AuthMessage =
  | "demoLoginSuccess"
  | "demoGoogleSuccess"
  | "demoSignupSuccess";

function getInitialSignupState(draft?: AuthDraft): SignupState {
  if (draft?.step === "signup") {
    return {
      step: "signup",
      contact: draft.values,
      profile: draft.profile,
    };
  }

  if (draft?.step === "profile" && IS_AUTH_DEMO) {
    const contact = signupSchema.safeParse(draft.contact);

    if (contact.success) {
      return {
        step: "profile",
        contact: contact.data,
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

  const [message, setMessage] = useState<AuthMessage | null>(null);

  const [signup, setSignup] = useState<SignupState>(() =>
    getInitialSignupState(initialDraft),
  );

  function clearMessage() {
    setMessage(null);
  }

  function handleLogin(values: LoginFormValues) {
    const submitted = submitAuthDemo(
      {
        type: "login",
        data: values,
      },
      onDemoSubmit,
    );

    if (submitted) {
      setMessage("demoLoginSuccess");
    }
  }

  function handleGoogle() {
    const submitted = submitAuthDemo(
      {
        type: "google",
        data: {
          method: "google",
        },
      },
      onDemoSubmit,
    );

    if (submitted) {
      setMessage("demoGoogleSuccess");
    }
  }

  function handleSignup(values: SignupFormValues) {
    const submitted = submitAuthDemo(
      {
        type: "signup-request",
        data: values,
      },
      onDemoSubmit,
    );

    if (!submitted) {
      return;
    }

    clearMessage();

    // Development only.
    // Replace this transition with server verification
    // and Sina's OTP component when available.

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

    const submitted = submitAuthDemo(
      {
        type: "signup-complete",
        data: payload,
      },
      onDemoSubmit,
    );

    if (submitted) {
      setMessage("demoSignupSuccess");
    }
  }

  function handleEditPhone(values: ProfileFormValues) {
    if (signup.step !== "profile") {
      return;
    }

    clearMessage();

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
          onChange={clearMessage}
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
          onChange={clearMessage}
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

      {IS_AUTH_DEMO && message && (
        <FieldDescription role="status" className="mt-3 text-center">
          {t(message)}
        </FieldDescription>
      )}
    </>
  );
}
