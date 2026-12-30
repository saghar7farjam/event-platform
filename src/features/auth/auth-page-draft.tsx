"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

import type {
  AuthMode,
  LoginFormInput,
  ProfileFormValues,
  SignupFormValues,
} from "./schema";

export type AuthDraft =
  | {
      step: "login";
      values: LoginFormInput;
    }
  | {
      step: "signup";
      values: SignupFormValues;
      profile?: ProfileFormValues;
    }
  | {
      step: "profile";
      contact: SignupFormValues;
      values: ProfileFormValues;
    };

type DraftReader = () => AuthDraft;

type PendingDraft = {
  path: string;
  draft: AuthDraft;
};

type AuthPageDraftContextValue = {
  initialDraft?: AuthDraft;
  registerReader: (reader: DraftReader) => () => void;
  rememberDraft: (path: string) => void;
};

type AuthPageDraftProviderProps = {
  children: ReactNode;
  lng: string;
  mode: AuthMode;
};

const AuthPageDraftContext = createContext<AuthPageDraftContextValue | null>(
  null,
);

let pendingDraft: PendingDraft | null = null;

export function AuthPageDraftProvider({
  children,
  lng,
  mode,
}: AuthPageDraftProviderProps) {
  const readerRef = useRef<DraftReader | null>(null);

  const path = `/${lng}/${mode}`;

  const [saved] = useState<PendingDraft | null>(() => {
    if (typeof window === "undefined" || pendingDraft?.path !== path) {
      return null;
    }

    return pendingDraft;
  });

  useEffect(() => {
    if (saved && pendingDraft === saved) {
      pendingDraft = null;
    }
  }, [saved]);

  const registerReader = useCallback((reader: DraftReader) => {
    readerRef.current = reader;

    return () => {
      if (readerRef.current === reader) {
        readerRef.current = null;
      }
    };
  }, []);

  const rememberDraft = useCallback((targetPath: string) => {
    const reader = readerRef.current;

    if (!reader) {
      pendingDraft = null;
      return;
    }

    const nextDraft: PendingDraft = {
      path: targetPath,
      draft: reader(),
    };

    pendingDraft = nextDraft;

    window.setTimeout(() => {
      if (pendingDraft === nextDraft) {
        pendingDraft = null;
      }
    }, 15000);
  }, []);

  const value = useMemo(
    () => ({
      initialDraft: saved?.draft,
      registerReader,
      rememberDraft,
    }),
    [saved, registerReader, rememberDraft],
  );

  return (
    <AuthPageDraftContext.Provider value={value}>
      {children}
    </AuthPageDraftContext.Provider>
  );
}

export function useAuthPageDraft() {
  return useContext(AuthPageDraftContext);
}

export function useAuthDraftReader(reader: DraftReader) {
  const context = useAuthPageDraft();

  useLayoutEffect(() => {
    return context?.registerReader(reader);
  }, [context, reader]);
}
