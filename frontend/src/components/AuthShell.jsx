import { Link } from "react-router-dom";
import { CheckIcon, NoteIcon } from "./Icons";

const AuthShell = ({ eyebrow, title, subtitle, children, footer }) => {
  return (
    <div className="min-h-screen bg-paper lg:grid lg:grid-cols-[1.08fr_1fr]">
      <section className="relative hidden overflow-hidden bg-sidebar px-10 py-10 text-paper lg:flex lg:flex-col xl:px-14">
        <div className="pointer-events-none absolute -right-32 -top-40 h-[28rem] w-[28rem] rounded-full bg-accent/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -left-24 h-[26rem] w-[26rem] rounded-full bg-sage/10 blur-3xl" />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "24px 24px",
          }}
        />

        <Link to="/login" className="relative flex w-fit items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-accent text-white shadow-[0_10px_30px_-10px_rgba(194,96,62,0.9)]">
            <NoteIcon className="h-5 w-5" />
          </span>
          <span>
            <span className="block font-display text-2xl leading-none">NoteHub</span>
            <span className="mt-1 block text-[10px] uppercase tracking-[0.24em] text-paper/35">
              A quiet place
            </span>
          </span>
        </Link>

        <div className="relative my-auto max-w-xl py-14">
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-accent-soft/80">
            Your notes, your space
          </p>
          <h1 className="mt-4 text-balance font-display text-[2.9rem] leading-[1.06] tracking-[-0.03em] xl:text-5xl">
            A quiet place for everything you need to{" "}
            <span className="italic text-[#e4b29d]">remember</span>.
          </h1>
          <p className="mt-5 max-w-md text-[15px] leading-7 text-paper/55">
            Capture ideas, keep the details, and find them again in seconds. No
            boards, no noise — just your notes.
          </p>

          <div className="relative mt-11 h-[250px] max-w-md">
            <div className="absolute left-2 top-9 h-40 w-[290px] -rotate-6 rounded-2xl border border-white/[0.08] bg-white/[0.05]" />
            <div className="absolute left-12 top-4 h-40 w-[290px] rotate-3 rounded-2xl border border-white/[0.08] bg-white/[0.07]" />
            <div className="animate-float absolute left-6 top-0 w-[290px] rounded-2xl bg-[#fffaf0] p-5 text-ink shadow-[0_28px_60px_-20px_rgba(0,0,0,0.55)]">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                  Today
                </span>
                <span className="h-2 w-2 rounded-full bg-accent" />
              </div>
              <p className="mt-4 font-display text-2xl leading-tight">
                Things worth remembering
              </p>
              <div className="mt-4 space-y-2.5">
                <div className="h-2 w-4/5 rounded-full bg-line" />
                <div className="h-2 w-full rounded-full bg-line/80" />
                <div className="h-2 w-3/5 rounded-full bg-line/80" />
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-line/70 pt-3">
                <span className="text-[11px] text-muted">4 notes · one quiet place</span>
                <span className="grid h-5 w-5 place-items-center rounded-full bg-sage-soft text-sage">
                  <CheckIcon className="h-3 w-3" />
                </span>
              </div>
            </div>
          </div>

          <ul className="mt-8 space-y-3">
            {[
              "Private, account-scoped notes",
              "Search across every title and body",
              "A workspace that fits any screen",
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm text-paper/55">
                <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.06] text-[#b8d0b6]">
                  <CheckIcon className="h-3 w-3" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <p className="relative text-[11px] text-paper/30">
          © 2026 NoteHub · MIT licensed
        </p>
      </section>

      <main className="flex min-h-screen flex-col">
        <div className="flex items-center justify-between px-5 py-5 lg:hidden">
          <Link to="/login" className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-ink text-paper">
              <NoteIcon className="h-4 w-4" />
            </span>
            <span className="font-display text-xl">NoteHub</span>
          </Link>
          <span className="rounded-full border border-line bg-card px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-muted">
            Secure sign-in
          </span>
        </div>

        <div className="flex flex-1 items-center justify-center px-5 pb-12 pt-4 sm:px-8">
          <div className="animate-fade-in w-full max-w-[420px]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">
              {eyebrow}
            </p>
            <h2 className="mt-3 text-balance font-display text-[2.5rem] leading-[1.08] tracking-[-0.03em] text-ink">
              {title}
            </h2>
            <p className="mt-3 text-sm leading-6 text-ink-soft/70">{subtitle}</p>

            <div className="mt-8">{children}</div>
            {footer && <div className="mt-7 text-sm text-ink-soft/60">{footer}</div>}
          </div>
        </div>

        <p className="px-6 pb-6 text-center text-[11px] text-muted">
          Your notes stay tied to your account.
        </p>
      </main>
    </div>
  );
};

export default AuthShell;
