import axios from "axios";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthShell from "./AuthShell";
import {
  AlertIcon,
  ArrowRightIcon,
  EyeIcon,
  EyeOffIcon,
  LoaderIcon,
  LockIcon,
  MailIcon,
} from "./Icons";

const Login = ({ setUser }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const { data } = await axios.post("/api/users/login", { email, password });
      localStorage.setItem("token", data.token);
      setUser(data);
      navigate("/");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "We couldn't sign you in. Check your details and try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      eyebrow="Welcome back"
      title="Pick up where you left off."
      subtitle="Your notes are exactly where you left them — sign in and keep going."
      footer={
        <p>
          New to NoteHub?{" "}
          <Link
            to="/register"
            className="font-semibold text-ink underline decoration-accent/40 decoration-2 underline-offset-4 transition hover:text-accent"
          >
            Create an account
          </Link>
        </p>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        {error && (
          <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            <AlertIcon className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <label className="block">
          <span className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
            Email
          </span>
          <div className="relative">
            <MailIcon className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-muted" />
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              autoComplete="email"
              placeholder="you@example.com"
              className="h-12 w-full rounded-xl border border-line bg-card pl-11 pr-4 text-sm text-ink shadow-sm outline-none transition placeholder:text-muted/60 focus:border-accent/50 focus:ring-4 focus:ring-accent/10"
            />
          </div>
        </label>

        <label className="block">
          <span className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
            Password
          </span>
          <div className="relative">
            <LockIcon className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-muted" />
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              autoComplete="current-password"
              placeholder="Enter your password"
              className="h-12 w-full rounded-xl border border-line bg-card pl-11 pr-12 text-sm text-ink shadow-sm outline-none transition placeholder:text-muted/60 focus:border-accent/50 focus:ring-4 focus:ring-accent/10"
            />
            <button
              type="button"
              onClick={() => setShowPassword((current) => !current)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-2 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-lg text-muted transition hover:bg-black/5 hover:text-ink"
            >
              {showPassword ? (
                <EyeOffIcon className="h-[18px] w-[18px]" />
              ) : (
                <EyeIcon className="h-[18px] w-[18px]" />
              )}
            </button>
          </div>
        </label>

        <button
          type="submit"
          disabled={loading}
          className="group flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-ink text-sm font-medium text-[#fbf8f1] shadow-float transition hover:bg-accent disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading && <LoaderIcon />}
          {loading ? "Signing in…" : "Sign in"}
          {!loading && (
            <ArrowRightIcon className="h-4 w-4 transition group-hover:translate-x-0.5" />
          )}
        </button>
      </form>
    </AuthShell>
  );
};

export default Login;
