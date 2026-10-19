import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  CloseIcon,
  LogoutIcon,
  MenuIcon,
  NoteIcon,
  SparkleIcon,
} from "./Icons";

const Navbar = ({ user, setUser }) => {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setUser(null);
    setOpen(false);
    navigate("/login");
  };

  const initials = (user?.username || "NH").slice(0, 2).toUpperCase();

  const sidebarContent = (showClose = false) => (
    <>
      <div className="flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-accent text-white shadow-[0_10px_30px_-10px_rgba(194,96,62,0.9)]">
            <NoteIcon className="h-5 w-5" />
          </span>
          <span>
            <span className="block font-display text-2xl leading-none tracking-[-0.02em] text-paper">
              NoteHub
            </span>
            <span className="mt-1 block text-[10px] uppercase tracking-[0.24em] text-paper/35">
              A quiet place
            </span>
          </span>
        </Link>
        {showClose && (
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="grid h-9 w-9 place-items-center rounded-lg text-paper/50 transition hover:bg-white/10 hover:text-paper"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        )}
      </div>

      <nav className="mt-10">
        <p className="px-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-paper/30">
          Workspace
        </p>
        <Link
          to="/"
          onClick={() => setOpen(false)}
          aria-current={location.pathname === "/" ? "page" : undefined}
          className="mt-3 flex items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.07] px-3 py-2.5 text-sm font-medium text-paper shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
        >
          <NoteIcon className="h-[18px] w-[18px] text-accent-soft" />
          All notes
          <span className="ml-auto h-1.5 w-1.5 rounded-full bg-accent" />
        </Link>
      </nav>

      <div className="mt-6 rounded-2xl border border-white/[0.07] bg-white/[0.04] p-4">
        <div className="flex items-center gap-2 text-paper/45">
          <SparkleIcon className="h-3.5 w-3.5" />
          <span className="text-[10px] font-semibold uppercase tracking-[0.18em]">
            Quick tip
          </span>
        </div>
        <p className="mt-2 text-[13px] leading-5 text-paper/55">
          Press{" "}
          <kbd className="rounded border border-white/10 bg-white/10 px-1.5 py-0.5 font-sans text-[10px] text-paper/80">
            ⌘ K
          </kbd>{" "}
          to jump to search from anywhere.
        </p>
      </div>

      <div className="mt-auto pt-6">
        <div className="flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.04] p-3">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-sage text-xs font-semibold text-white">
            {initials}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-paper">{user?.username}</p>
            <p className="mt-0.5 flex items-center gap-1.5 text-[11px] text-paper/40">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Signed in
            </p>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            aria-label="Log out"
            title="Log out"
            className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-paper/40 transition hover:bg-white/10 hover:text-paper"
          >
            <LogoutIcon className="h-4 w-4" />
          </button>
        </div>
      </div>
    </>
  );

  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[272px] flex-col overflow-y-auto border-r border-black/5 bg-sidebar px-5 py-6 lg:flex">
        {sidebarContent()}
      </aside>

      <header className="fixed inset-x-0 top-0 z-40 flex h-16 items-center justify-between border-b border-line/80 bg-paper/85 px-4 backdrop-blur-xl lg:hidden">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          aria-expanded={open}
          className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-card text-ink-soft transition hover:border-ink/20 hover:text-ink"
        >
          <MenuIcon className="h-5 w-5" />
        </button>
        <Link to="/" className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-accent text-white">
            <NoteIcon className="h-4 w-4" />
          </span>
          <span className="font-display text-xl tracking-[-0.02em] text-ink">NoteHub</span>
        </Link>
        <span className="grid h-9 w-9 place-items-center rounded-full bg-sidebar text-[11px] font-semibold text-paper">
          {initials}
        </span>
      </header>

      {open && (
        <div
          className="fixed inset-0 z-50 flex bg-stone-950/40 backdrop-blur-sm lg:hidden"
          onMouseDown={() => setOpen(false)}
        >
          <div
            className="animate-slide-in-left flex h-full w-[86%] max-w-[320px] flex-col overflow-y-auto bg-sidebar px-5 py-6 shadow-2xl"
            onMouseDown={(event) => event.stopPropagation()}
          >
            {sidebarContent(true)}
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
