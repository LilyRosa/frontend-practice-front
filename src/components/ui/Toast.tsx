"use client";

import { X } from "lucide-react";

export type ToastType = "success" | "error" | "info" | "warning";

export type ToastData = {
  id: string;
  message: string;
  type: ToastType;
};

const typeStyles: Record<ToastType, string> = {
  success: "bg-primary text-on-primary",
  error: "bg-error text-on-error",
  info: "bg-secondary text-on-secondary",
  warning: "bg-tertiary text-on-tertiary",
};

type ToastProps = {
  toast: ToastData;
  onClose: (id: string) => void;
};

export function Toast({ toast, onClose }: ToastProps) {
  return (
    <div
      className={`flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg min-w-[280px] max-w-md animate-slide-in ${
        typeStyles[toast.type]
      }`}
      role="alert"
    >
      <span className="text-body-medium flex-1">{toast.message}</span>
      <button
        onClick={() => onClose(toast.id)}
        className="p-1 rounded-full opacity-70 hover:opacity-100 transition-opacity"
        aria-label="Cerrar"
      >
        <X size={16} />
      </button>
    </div>
  );
}
