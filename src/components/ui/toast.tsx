"use client";

import type { ReactNode } from "react";

import { Toast as ToastPrimitive } from "@base-ui/react/toast";

import { CircleCheck, CircleAlert, Info, X } from "lucide-react";

import { useT } from "next-i18next/client";

import { cn } from "cn";

type ToastProviderProps = {
  children: ReactNode;
};

type NotificationType = "success" | "error" | "info";

const toastManager = ToastPrimitive.createToastManager();

function showToast(type: NotificationType, title: string) {
  return toastManager.add({
    title,
    type,
    timeout: 3500,
  });
}

export const toast = {
  success: (title: string) => showToast("success", title),

  error: (title: string) => showToast("error", title),

  info: (title: string) => showToast("info", title),
};

function ToastIcon({ type }: { type?: string }) {
  if (type === "success") {
    return (
      <CircleCheck
        size={19}
        className="shrink-0 text-emerald-700"
        aria-hidden
      />
    );
  }

  if (type === "error") {
    return (
      <CircleAlert size={19} className="shrink-0 text-red-700" aria-hidden />
    );
  }

  return <Info size={19} className="shrink-0 text-[#93351e]" aria-hidden />;
}

function ToastList() {
  const { t } = useT("auth");

  const { toasts } = ToastPrimitive.useToastManager();

  return (
    <>
      {toasts.map((item) => (
        <ToastPrimitive.Root
          key={item.id}
          toast={item}
          className={cn(
            "pointer-events-auto flex w-full items-center gap-3",
            "rounded-xl border border-black/10 bg-[#fffcf5]",
            "px-4 py-3 text-[#25241f] shadow-lg",
            "transition-opacity duration-200",
            "data-starting-style:opacity-0",
            "data-ending-style:opacity-0",
          )}
        >
          <ToastIcon type={item.type} />

          <ToastPrimitive.Content className="min-w-0 flex-1">
            <ToastPrimitive.Title className="text-sm font-medium leading-6" />

            <ToastPrimitive.Description className="text-sm text-muted-foreground" />
          </ToastPrimitive.Content>

          <ToastPrimitive.Close
            aria-label={t("close")}
            className="inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-[#60665e] hover:bg-black/5"
          >
            <X size={16} aria-hidden />
          </ToastPrimitive.Close>
        </ToastPrimitive.Root>
      ))}
    </>
  );
}

export function ToastProvider({ children }: ToastProviderProps) {
  return (
    <ToastPrimitive.Provider toastManager={toastManager} limit={3}>
      {children}

      <ToastPrimitive.Portal>
        <ToastPrimitive.Viewport className="pointer-events-none fixed inset-x-4 bottom-4 z-[100] mx-auto flex max-w-sm flex-col gap-3 outline-none sm:start-auto sm:end-6 sm:mx-0 sm:w-full">
          <ToastList />
        </ToastPrimitive.Viewport>
      </ToastPrimitive.Portal>
    </ToastPrimitive.Provider>
  );
}
