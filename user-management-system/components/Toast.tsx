"use client";

import { useEffect, useState, useCallback } from "react";

export type ToastType = "success" | "error" | "info";

interface ToastMessage {
  id: number;
  message: string;
  type: ToastType;
}

let toastId = 0;

export function showToast(message: string, type: ToastType = "info") {
  const id = ++toastId;
  window.dispatchEvent(
    new CustomEvent("app-toast", { detail: { id, message, type } })
  );
}

export default function ToastContainer() {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = useCallback((e: Event) => {
    const toast = (e as CustomEvent<ToastMessage>).detail;
    setToasts((prev) => [...prev, toast]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== toast.id));
    }, 3500);
  }, []);

  useEffect(() => {
    window.addEventListener("app-toast", addToast);
    return () => {
      window.removeEventListener("app-toast", addToast);
    };
  }, [addToast]);

  if (toasts.length === 0) return null;

  const colors: Record<ToastType, string> = {
    success: "bg-green-500",
    error: "bg-red-500",
    info: "bg-indigo-500",
  };

  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col gap-2">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`${colors[t.type]} text-white px-4 py-3 rounded-lg shadow-lg text-sm animate-slide-in max-w-sm`}
        >
          {t.message}
        </div>
      ))}
    </div>
  );
}
