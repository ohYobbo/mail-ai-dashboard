"use client";

import { createContext, PropsWithChildren, useContext, useEffect, useMemo, useState } from "react";
import { cn } from "@/lib/utils";

type ToastItem = {
  id: number;
  title: string;
  description?: string;
  variant?: "default" | "error";
};

type ToastInput = Omit<ToastItem, "id">;

const ToastContext = createContext<{
  toast: (input: ToastInput) => void;
} | null>(null);

let toastId = 0;

export function ToastProvider({ children }: PropsWithChildren) {
  const [items, setItems] = useState<ToastItem[]>([]);

  const value = useMemo(
    () => ({
      toast: (input: ToastInput) => {
        const id = ++toastId;
        setItems((current) => [...current, { id, ...input }]);
      },
    }),
    [],
  );

  useEffect(() => {
    if (!items.length) {
      return;
    }

    const timers = items.map((item) =>
      window.setTimeout(() => {
        setItems((current) => current.filter((entry) => entry.id !== item.id));
      }, 2800),
    );

    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [items]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="pointer-events-none fixed right-4 top-4 z-[60] flex w-full max-w-sm flex-col gap-3">
        {items.map((item) => (
          <div
            key={item.id}
            className={cn(
              "cal-panel pointer-events-auto rounded-[20px] px-4 py-3",
              item.variant === "error" ? "border-red-200 bg-white" : "",
            )}
          >
            <p className="font-semibold">{item.title}</p>
            {item.description ? (
              <p className="mt-1 text-sm leading-6 text-muted">{item.description}</p>
            ) : null}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error("useToast must be used within ToastProvider");
  }

  return context;
}
