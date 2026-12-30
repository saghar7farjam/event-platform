import type {
  LoginFormValues,
  ProfileFormValues,
  SignupFormValues,
} from "./schema";

export const IS_AUTH_DEMO = process.env.NODE_ENV === "development";

type SignupPayload = SignupFormValues & {
  firstName: string;
  lastName: string;
  email?: string;
};

export type AuthDemoEvent =
  | {
      type: "login";
      data: LoginFormValues;
    }
  | {
      type: "google";
      data: {
        method: "google";
      };
    }
  | {
      type: "signup-request";
      data: SignupFormValues;
    }
  | {
      type: "signup-complete";
      data: SignupPayload;
    };

export type AuthDemoHandler = (event: AuthDemoEvent) => void;

const eventLabels: Record<AuthDemoEvent["type"], string> = {
  login: "[AUTH] LOGIN",
  google: "[AUTH] GOOGLE LOGIN",
  "signup-request": "[AUTH] SIGNUP REQUEST",
  "signup-complete": "[AUTH] SIGNUP COMPLETE",
};

export function submitAuthDemo(
  event: AuthDemoEvent,
  onDemoSubmit?: AuthDemoHandler,
): boolean {
  if (!IS_AUTH_DEMO) {
    return false;
  }

  console.info(eventLabels[event.type], event.data);

  onDemoSubmit?.(event);

  return true;
}

export function createSignupPayload(
  contact: SignupFormValues,
  profile: ProfileFormValues,
): SignupPayload {
  return {
    phone: contact.phone,
    termsAccepted: contact.termsAccepted,
    firstName: profile.firstName,
    lastName: profile.lastName,
    ...(profile.email ? { email: profile.email } : {}),
  };
}
