import axios from "axios";
import { useEffect, useState } from "react";
import { AlertIcon, CloseIcon, LoaderIcon } from "./Icons";

const NoteModal = ({ isOpen, onClose, note, onSave }) => {
  const [title, setTitle] = useState(note?.title || "");
  const [description, setDescription] = useState(note?.description || "");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape" && !saving) onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, saving, onClose]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (saving) return;

    setSaving(true);
    setError("");

    try {
      const token = localStorage.getItem("token");
      if (!token) throw new Error("Your session has expired. Please log in again.");

      const payload = {
        title: title.trim(),
        description: description.trim(),
      };
      const config = { headers: { Authorization: `Bearer ${token}` } };
      const { data } = note
        ? await axios.put(`/api/notes/${note._id}`, payload, config)
        : await axios.post("/api/notes", payload, config);

      onSave(data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          `Couldn't ${note ? "update" : "create"} your note. Try again.`,
      );
    } finally {
      setSaving(false);
    }
  };

  const handleFormKeyDown = (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
      event.preventDefault();
      event.currentTarget.requestSubmit();
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="animate-fade-in fixed inset-0 z-[60] flex items-end justify-center bg-stone-950/40 backdrop-blur-sm sm:items-center sm:p-6"
      onMouseDown={() => !saving && onClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="note-dialog-title"
        className="animate-scale-in flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl border border-line bg-card shadow-float sm:rounded-3xl"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-line/70 px-5 py-5 sm:px-7">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-accent">
              {note ? "Editing note" : "New note"}
            </p>
            <h2
              id="note-dialog-title"
              className="mt-1 font-display text-2xl tracking-[-0.02em] text-ink sm:text-3xl"
            >
              {note ? "Refine your thought." : "What's on your mind?"}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            aria-label="Close note editor"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-muted transition hover:bg-black/5 hover:text-ink disabled:cursor-not-allowed disabled:opacity-40"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          onKeyDown={handleFormKeyDown}
          className="flex min-h-0 flex-1 flex-col"
        >
          <div className="overflow-y-auto px-5 py-5 sm:px-7">
            {error && (
              <div className="mb-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                <AlertIcon className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <label className="block">
              <span className="mb-2 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                Title
                <span className="font-normal normal-case tracking-normal text-muted/70">
                  {title.length}/120
                </span>
              </span>
              <input
                type="text"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                maxLength={120}
                required
                autoFocus
                placeholder="A name you'll recognize later..."
                className="w-full border-0 border-b border-line bg-transparent px-0 py-2 font-display text-2xl tracking-[-0.02em] text-ink outline-none transition placeholder:font-sans placeholder:text-base placeholder:font-normal placeholder:tracking-normal placeholder:text-muted/60 focus:border-accent sm:text-3xl"
              />
            </label>

            <label className="mt-6 block">
              <span className="mb-2 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                Note
                <span className="font-normal normal-case tracking-normal text-muted/70">
                  {description.length} characters
                </span>
              </span>
              <textarea
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                required
                placeholder="Start writing..."
                className="min-h-[220px] w-full resize-none rounded-xl border border-line bg-paper/50 px-4 py-3.5 text-[15px] leading-7 text-ink outline-none transition placeholder:text-muted/60 focus:border-accent/50 focus:bg-card focus:ring-4 focus:ring-accent/10 sm:min-h-[260px]"
              />
            </label>
          </div>

          <div className="flex flex-col-reverse gap-3 border-t border-line/70 bg-paper/40 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
            <p className="hidden text-[11px] text-muted sm:block">
              Press{" "}
              <kbd className="rounded border border-line bg-card px-1.5 py-0.5 font-sans text-[10px] text-ink-soft">
                ⌘ Enter
              </kbd>{" "}
              to save
            </p>
            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                disabled={saving}
                className="rounded-xl border border-line bg-card px-4 py-2.5 text-sm font-medium text-ink-soft transition hover:border-ink/20 hover:bg-paper disabled:cursor-not-allowed disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving || !title.trim() || !description.trim()}
                className="inline-flex items-center gap-2 rounded-xl bg-ink px-5 py-2.5 text-sm font-medium text-[#fbf8f1] shadow-sm transition hover:bg-accent disabled:cursor-not-allowed disabled:bg-muted/50"
              >
                {saving && <LoaderIcon />}
                {saving ? "Saving…" : note ? "Update note" : "Save note"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NoteModal;
