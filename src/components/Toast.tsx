"use client";

import { useState, useCallback, createContext, useContext } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, XCircle, Info, X } from "lucide-react";

import { colors, spacing } from "@/lib/theme";

type ToastType = "success" | "error" | "info";

interface Toast {
  id: number;
  type: ToastType;
  message: string;
}

interface ToastContextType {
  toast: (type: ToastType, message: string) => void;
}

const ToastContext = createContext<ToastContextType>({ toast: () => {} });

export function useToast() {
  return useContext(ToastContext);
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const toast = useCallback((type: ToastType, message: string) => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, type, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }, []);

  const dismiss = (id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const icons = {
    success: <CheckCircle2 size={16} />,
    error: <XCircle size={16} />,
    info: <Info size={16} />,
  };

  const toastClasses = {
    success: `pointer-events-auto relative overflow-hidden flex items-center gap-3 px-${spacing[4]} py-3 rounded-xl border border-[var(--color-border)] text-[var(--color-text)] shadow-sm hover:shadow-md transition-colors`,
    error: `pointer-events-auto relative overflow-hidden flex items-center gap-3 px-${spacing[4]} py-3 rounded-xl border border-[var(--color-border)] text-[var(--color-text)] shadow-sm hover:shadow-md transition-colors`,
    info: `pointer-events-auto relative overflow-hidden flex items-center gap-3 px-${spacing[4]} py-3 rounded-xl border border-[var(--color-border)] text-[var(--color-text)] shadow-sm hover:shadow-md transition-colors`,
  };

  const iconsSvg = {
    success: (
      <CheckCircle2
        className="flex-shrink-0 w-4 h-4 text-[var(--color-success)]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
    error: (
      <XCircle
        className="flex-shrink-0 w-4 h-4 text-[var(--color-error)]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
    info: (
      <Info
        className="flex-shrink-0 w-4 h-4 text-[var(--color-info)]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  };

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      <div className="fixed top-4 right-4 z-[100] space-y-2 pointer-events-none">
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              layout
              initial={{ opacity: 0, x: 80, scale: 0.85 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 90, scale: 0.85 }}
              transition={{ type: "spring", stiffness: 420, damping: 30, mass: 0.65 }}
              className={toastClasses[t.type]}
              onClick={() => dismiss(t.id)}
            >
              <span className="toast-pop inline-flex">{iconsSvg[t.type]}</span>
              <span className="flex-1">{t.message}</span>
              <button onClick={(e) => { e.stopPropagation(); dismiss(t.id); }} aria-label="Fechar aviso" className="opacity-40 hover:opacity-100 transition-opacity p-0.5">
                <X size={14} className="opacity-40" />
              </button>
              <span className="toast-bar" aria-hidden="true" />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}
