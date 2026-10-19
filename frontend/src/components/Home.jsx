import axios from "axios";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import ConfirmDialog from "./ConfirmDialog";
import {
  AlertIcon,
  ArrowRightIcon,
  CloseIcon,
  PencilIcon,
  PlusIcon,
  SearchIcon,
  TrashIcon,
} from "./Icons";
import NoteModal from "./NoteModal";
import Toast from "./Toast";

const NOTE_ACCENTS = [
  { bar: "bg-[#c2603e]", wash: "from-[#fff5ef]" },
  { bar: "bg-[#5f7d64]", wash: "from-[#f3f8f1]" },
  { bar: "bg-[#b18a3d]", wash: "from-[#fff9ed]" },
  { bar: "bg-[#5e7f9a]", wash: "from-[#f2f8fb]" },
  { bar: "bg-[#8a6a8f]", wash: "from-[#faf6fb]" },
];

const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
};

const formatRelativeTime = (value) => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "recently";

  const minutes = Math.floor((Date.now() - date.getTime()) / 60000);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m ago`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;

  const days = Math.floor(hours / 24);
  if (days === 1) return "yesterday";
  if (days < 7) return `${days}d ago`;

  return date.toLocaleDateString(undefined, { month: "short", day: "numeric" });
};

const formatShortDate = (value) => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString(undefined, { month: "short", day: "numeric" });
};

const NoteCard = ({ note, accent, onEdit, onDelete }) => (
  <article className={`group relative flex min-h-[238px] flex-col overflow-hidden rounded-2xl border border-line/80 bg-gradient-to-br ${accent.wash} via-card to-card p-5 shadow-card transition duration-300 hover:-translate-y-1 hover:border-line hover:shadow-lift`}>
    <span className={`absolute inset-x-0 top-0 h-[3px] ${accent.bar}`} />
    <div className="flex items-center justify-between gap-3">
      <span className="flex min-w-0 items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-muted">
        <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${accent.bar}`} />
        <span className="truncate">Edited {formatRelativeTime(note.updatedAt)}</span>
      </span>
      <div className="flex shrink-0 items-center gap-1 transition duration-200 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-focus-within:opacity-100 [@media(hover:hover)]:group-hover:opacity-100">
        <button
          type="button"
          onClick={() => onEdit(note)}
          aria-label={`Edit ${note.title}`}
          title="Edit note"
          className="grid h-8 w-8 place-items-center rounded-lg text-muted transition hover:bg-black/[0.05] hover:text-ink"
        >
          <PencilIcon className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => onDelete(note)}
          aria-label={`Delete ${note.title}`}
          title="Delete note"
          className="grid h-8 w-8 place-items-center rounded-lg text-muted transition hover:bg-red-50 hover:text-red-600"
        >
          <TrashIcon className="h-4 w-4" />
        </button>
      </div>
    </div>

    <button
      type="button"
      onClick={() => onEdit(note)}
      className="mt-4 line-clamp-2 text-left font-display text-[1.35rem] leading-[1.22] tracking-[-0.02em] text-ink transition hover:text-accent"
    >
      {note.title}
    </button>

    <p className="mt-2.5 line-clamp-5 whitespace-pre-line break-words text-[13.5px] leading-6 text-ink-soft/80">
      {note.description}
    </p>

    <div className="mt-auto flex items-center justify-between border-t border-line/60 pt-4">
      <span className="text-[11px] text-muted">
        {formatShortDate(note.createdAt)}
      </span>
      <button
        type="button"
        onClick={() => onEdit(note)}
        className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-soft/60 transition hover:text-accent"
      >
        Open note
        <ArrowRightIcon className="h-3.5 w-3.5" />
      </button>
    </div>
  </article>
);

const SkeletonGrid = () => (
  <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
    {Array.from({ length: 6 }).map((_, index) => (
      <div
        key={index}
        className="min-h-[238px] animate-pulse rounded-2xl border border-line/70 bg-card p-5"
      >
        <div className="flex items-center justify-between">
          <div className="h-2.5 w-24 rounded-full bg-line" />
          <div className="h-7 w-16 rounded-lg bg-line/60" />
        </div>
        <div className="mt-6 h-5 w-3/4 rounded-full bg-line" />
        <div className="mt-4 space-y-2.5">
          <div className="h-2.5 w-full rounded-full bg-line/80" />
          <div className="h-2.5 w-11/12 rounded-full bg-line/80" />
          <div className="h-2.5 w-3/5 rounded-full bg-line/70" />
        </div>
        <div className="mt-7 h-2.5 w-20 rounded-full bg-line/70" />
      </div>
    ))}
  </div>
);

const EmptyState = ({ onCreate }) => (
  <div className="relative overflow-hidden rounded-3xl border border-line bg-card/70 px-6 py-16 text-center shadow-card sm:py-20">
    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(194,96,62,0.08),transparent_55%)]" />
    <div className="relative mx-auto h-28 w-40">
      <div className="absolute left-1 top-8 h-20 w-32 -rotate-6 rounded-xl border border-line bg-[#f8f2e6]" />
      <div className="absolute left-5 top-4 h-20 w-32 rotate-3 rounded-xl border border-line bg-[#fbf7ee]" />
      <div className="absolute left-4 top-0 flex h-20 w-32 flex-col justify-center gap-2 rounded-xl border border-line bg-card p-4 shadow-lg">
        <span className="h-2 w-14 rounded-full bg-accent/45" />
        <span className="h-2 w-24 rounded-full bg-line" />
        <span className="h-2 w-20 rounded-full bg-line" />
        <span className="h-2 w-12 rounded-full bg-line" />
      </div>
    </div>

    <h2 className="relative mt-8 text-balance font-display text-3xl tracking-[-0.02em] text-ink">
      A blank page is a good place to start.
    </h2>
    <p className="relative mx-auto mt-2 max-w-sm text-sm leading-6 text-ink-soft/70">
      Write down the thought before it disappears. You can always find it
      again — that&apos;s what this space is for.
    </p>
    <button
      type="button"
      onClick={onCreate}
      className="relative mt-6 inline-flex items-center gap-2 rounded-xl bg-ink px-5 py-3 text-sm font-medium text-[#fbf8f1] shadow-float transition hover:-translate-y-0.5 hover:bg-accent"
    >
      <PlusIcon className="h-4 w-4" />
      Write your first note
    </button>
  </div>
);

const NoResults = ({ query, onClear }) => (
  <div className="rounded-3xl border border-dashed border-line bg-card/50 px-6 py-16 text-center">
    <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-paper-deep text-ink-soft">
      <SearchIcon className="h-5 w-5" />
    </span>
    <h2 className="mt-4 text-balance font-display text-2xl tracking-[-0.02em] text-ink">
      No notes match “{query}”
    </h2>
    <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-ink-soft/70">
      Try a different word, or clear the search to see everything again.
    </p>
    <button
      type="button"
      onClick={onClear}
      className="mt-5 rounded-xl border border-line bg-card px-4 py-2.5 text-sm font-medium text-ink-soft transition hover:border-ink/20 hover:text-ink"
    >
      Clear search
    </button>
  </div>
);

const ErrorState = ({ message, onRetry }) => (
  <div className="rounded-2xl border border-red-200 bg-red-50/80 p-5">
    <div className="flex items-start gap-3">
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-red-100 text-red-600">
        <AlertIcon className="h-4 w-4" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-red-900">Couldn&apos;t load your notes</p>
        <p className="mt-1 text-sm leading-6 text-red-700/80">{message}</p>
      </div>
      <button
        type="button"
        onClick={onRetry}
        className="rounded-lg border border-red-200 bg-white px-3 py-1.5 text-xs font-semibold text-red-700 transition hover:bg-red-100"
      >
        Try again
      </button>
    </div>
  </div>
);

const Home = ({ user }) => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editNote, setEditNote] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [toast, setToast] = useState(null);
  const searchRef = useRef(null);

  const showToast = useCallback((message, tone = "success") => {
    setToast({ message, tone, id: Date.now() });
  }, []);

  const dismissToast = useCallback(() => setToast(null), []);

  const fetchNotes = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const token = localStorage.getItem("token");
      if (!token) throw new Error("Your session has expired. Please log in again.");

      const { data } = await axios.get("/api/notes", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setNotes(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          "Something went wrong while fetching your notes.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // Notes are loaded once on mount; retries go through the error action.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchNotes();
  }, [fetchNotes]);

  useEffect(() => {
    const handleShortcut = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  const orderedNotes = useMemo(
    () =>
      [...notes].sort(
        (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
      ),
    [notes],
  );

  const filteredNotes = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return orderedNotes;

    return orderedNotes.filter(
      (note) =>
        note.title.toLowerCase().includes(query) ||
        note.description.toLowerCase().includes(query),
    );
  }, [orderedNotes, search]);

  const openNewNote = () => {
    setEditNote(null);
    setIsModalOpen(true);
  };

  const openEditNote = (note) => {
    setEditNote(note);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditNote(null);
  };

  const handleSaveNote = (savedNote) => {
    if (editNote) {
      setNotes((current) =>
        current.map((note) => (note._id === savedNote._id ? savedNote : note)),
      );
      showToast("Note updated");
    } else {
      setNotes((current) => [savedNote, ...current]);
      showToast("Note created");
    }
    closeModal();
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;

    setDeleting(true);
    try {
      const token = localStorage.getItem("token");
      if (!token) throw new Error("Your session has expired. Please log in again.");

      await axios.delete(`/api/notes/${deleteTarget._id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setNotes((current) => current.filter((note) => note._id !== deleteTarget._id));
      setDeleteTarget(null);
      showToast("Note deleted");
    } catch (err) {
      showToast(
        err.response?.data?.message || "Couldn't delete that note. Try again.",
        "error",
      );
    } finally {
      setDeleting(false);
    }
  };

  const today = new Date().toLocaleDateString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="min-h-screen">
      <main className="mx-auto max-w-[1280px] px-5 pb-28 pt-8 sm:px-8 lg:px-12 lg:pt-12">
        <header>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">
                {today}
              </p>
              <h1 className="mt-3 text-balance font-display text-[2.35rem] leading-[1.05] tracking-[-0.035em] text-ink sm:text-[3.2rem]">
                {getGreeting()},{" "}
                <span className="text-accent">{user?.username || "there"}</span>.
              </h1>
              <p className="mt-3 max-w-lg text-sm leading-6 text-ink-soft/70">
                {notes.length === 0
                  ? "A fresh page, ready when you are."
                  : `${notes.length} note${notes.length === 1 ? "" : "s"} in your workspace — everything in one place.`}
              </p>
            </div>

            <button
              type="button"
              onClick={openNewNote}
              className="hidden shrink-0 items-center gap-2 rounded-xl bg-ink px-5 py-3 text-sm font-medium text-[#fbf8f1] shadow-float transition hover:-translate-y-0.5 hover:bg-accent sm:inline-flex"
            >
              <PlusIcon className="h-4 w-4" />
              New note
            </button>
          </div>

          <div className="relative mt-8">
            <SearchIcon className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-muted" />
            <input
              ref={searchRef}
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search your notes..."
              aria-label="Search your notes"
              className="h-12 w-full rounded-xl border border-line bg-card/80 pl-11 pr-28 text-sm text-ink shadow-card outline-none transition placeholder:text-muted/70 focus:border-accent/40 focus:bg-card focus:ring-4 focus:ring-accent/10"
            />
            {search ? (
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  searchRef.current?.focus();
                }}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-lg text-muted transition hover:bg-black/5 hover:text-ink"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            ) : (
              <kbd className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 items-center gap-1 rounded-lg border border-line bg-paper px-2 py-1 font-sans text-[10px] font-medium text-muted sm:flex">
                <span className="text-[12px]">⌘</span>K
              </kbd>
            )}
          </div>
        </header>

        <section className="mt-9" aria-live="polite">
          {error ? (
            <ErrorState message={error} onRetry={fetchNotes} />
          ) : loading ? (
            <SkeletonGrid />
          ) : filteredNotes.length > 0 ? (
            <>
              {search.trim() && (
                <p className="mb-5 text-xs font-medium text-muted">
                  {filteredNotes.length}{" "}
                  {filteredNotes.length === 1 ? "result" : "results"} for “{search.trim()}”
                </p>
              )}
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                {filteredNotes.map((note, index) => (
                  <NoteCard
                    key={note._id}
                    note={note}
                    accent={NOTE_ACCENTS[index % NOTE_ACCENTS.length]}
                    onEdit={openEditNote}
                    onDelete={setDeleteTarget}
                  />
                ))}
              </div>
            </>
          ) : notes.length === 0 ? (
            <EmptyState onCreate={openNewNote} />
          ) : (
            <NoResults query={search.trim()} onClear={() => setSearch("")} />
          )}
        </section>
      </main>

      <button
        type="button"
        onClick={openNewNote}
        aria-label="Create a new note"
        className="fixed bottom-6 right-5 z-30 grid h-14 w-14 place-items-center rounded-full bg-accent text-white shadow-float transition hover:scale-105 hover:bg-[#ad5032] sm:hidden"
      >
        <PlusIcon className="h-6 w-6" />
      </button>

      {isModalOpen && (
        <NoteModal
          key={editNote?._id || "new-note"}
          isOpen={isModalOpen}
          onClose={closeModal}
          note={editNote}
          onSave={handleSaveNote}
        />
      )}

      <ConfirmDialog
        note={deleteTarget}
        loading={deleting}
        onCancel={() => !deleting && setDeleteTarget(null)}
        onConfirm={handleDelete}
      />

      <Toast toast={toast} onDismiss={dismissToast} />
    </div>
  );
};

export default Home;
