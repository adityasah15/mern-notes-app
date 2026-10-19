import { useEffect } from "react";
import { LoaderIcon, TrashIcon } from "./Icons";

const ConfirmDialog = ({ note, loading, onCancel, onConfirm }) => {
  useEffect(() => {
    if (!note) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape" && !loading) onCancel();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [note, loading, onCancel]);

  if (!note) return null;

  return (
    <div
      className="animate-fade-in fixed inset-0 z-[60] flex items-center justify-center bg-stone-950/40 p-4 backdrop-blur-sm"
      onMouseDown={() => !loading && onCancel()}
    >
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="delete-note-title"
        className="animate-scale-in w-full max-w-md rounded-2xl border border-line bg-card p-6 shadow-float sm:p-7"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <span className="grid h-11 w-11 place-items-center rounded-full bg-red-50 text-red-600">
          <TrashIcon className="h-5 w-5" />
        </span>
        <h2
          id="delete-note-title"
          className="mt-5 font-display text-2xl tracking-[-0.02em] text-ink"
        >
          Delete this note?
        </h2>
        <p className="mt-2 text-sm leading-6 text-ink-soft/70">
          “{note.title}” will be permanently removed. This can’t be undone.
        </p>
        <div className="mt-6 flex justify-end gap-2">
          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="rounded-xl border border-line bg-card px-4 py-2.5 text-sm font-medium text-ink-soft transition hover:border-ink/20 hover:bg-paper disabled:cursor-not-allowed disabled:opacity-50"
          >
            Keep it
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading && <LoaderIcon />}
            {loading ? "Deleting…" : "Delete note"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDialog;
