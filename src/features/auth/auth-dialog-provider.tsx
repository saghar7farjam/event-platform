"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { usePathname } from "next/navigation";
import { useT } from "next-i18next/client";
import { Button } from "@/components/ui/button";
import type { AuthMode } from "./schema";
import type { AuthDemoHandler } from "./auth-demo";
import { AuthDialog } from "./components/auth-dialog";

export type OpenAuthOptions = {
  mode: AuthMode;
  onDemoSubmit?: AuthDemoHandler;
};

type AuthDialogContextValue = {
  openAuth: (options: OpenAuthOptions) => void;
  closeAuth: () => void;
};

type AuthDialogProviderProps = {
  children: ReactNode;
};

type AuthButtonProps = {
  mode: AuthMode;
  children?: ReactNode;
  className?: string;
};

type DialogRequest = OpenAuthOptions & {
  id: number;
};

const AuthDialogContext = createContext<AuthDialogContextValue | null>(null);

export function AuthDialogProvider({ children }: AuthDialogProviderProps) {
  const pathname = usePathname();

  const [request, setRequest] = useState<DialogRequest | null>(null);

  const openAuth = useCallback((options: OpenAuthOptions) => {
    setRequest((current) => ({
      ...options,
      id: (current?.id ?? 0) + 1,
    }));
  }, []);

  const closeAuth = useCallback(() => {
    setRequest(null);
  }, []);

  const changeMode = useCallback((mode: AuthMode) => {
    setRequest((current) => {
      if (!current) {
        return null;
      }

      return {
        ...current,
        mode,
      };
    });
  }, []);

  useEffect(() => {
    return () => {
      closeAuth();
    };
  }, [pathname, closeAuth]);

  const contextValue = useMemo(
    () => ({
      openAuth,
      closeAuth,
    }),
    [openAuth, closeAuth],
  );

  return (
    <AuthDialogContext.Provider value={contextValue}>
      {children}

      <AuthDialog
        key={request?.id ?? 0}
        open={request !== null}
        mode={request?.mode ?? "login"}
        onClose={closeAuth}
        onModeChange={changeMode}
        onDemoSubmit={request?.onDemoSubmit}
      />
    </AuthDialogContext.Provider>
  );
}

export function useAuthDialog() {
  const context = useContext(AuthDialogContext);

  if (!context) {
    throw new Error("useAuthDialog must be used within AuthDialogProvider.");
  }

  return context;
}

export function AuthButton({ mode, children, className }: AuthButtonProps) {
  const { t } = useT("auth");

  const { openAuth } = useAuthDialog();

  return (
    <Button
      type="button"
      className={className}
      onClick={() => {
        openAuth({ mode });
      }}
    >
      {children ?? t(mode)}
    </Button>
  );
}
