import { useEffect } from "react";
import { AlertIcon, CheckIcon, CloseIcon } from "./Icons";

const Toast = ({ toast, onDismiss }) => {
  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(onDismiss, 3400);
    return () => clearTimeout(timer);
  }, [toast, onDismiss]);

  if (!toast) return null;

  const isError = toast.tone === "error";

  return (
    <div
      role="status"
      aria-live="polite"
      className="animate-slide-up fixed inset-x-4 bottom-24 z-[70] sm:inset-x-auto sm:bottom-8 sm:right-8"
    >
      <div
        className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-sm shadow-float backdrop-blur ${
          isError
            ? "border-red-200 bg-red-50/95 text-red-800"
            : "border-line bg-card/95 text-ink"
        }`}
      >
        <span
          className={`grid h-7 w-7 shrink-0 place-items-center rounded-full ${
            isError ? "bg-red-100 text-red-600" : "bg-sage-soft text-sage"
          }`}
        >
          {isError ? (
            <AlertIcon className="h-4 w-4" />
          ) : (
            <CheckIcon className="h-4 w-4" />
          )}
        </span>
        <span className="font-medium">{toast.message}</span>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notification"
          className="ml-2 grid h-7 w-7 shrink-0 place-items-center rounded-lg text-muted transition hover:bg-black/5 hover:text-ink"
        >
          <CloseIcon className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};

export default Toast;
