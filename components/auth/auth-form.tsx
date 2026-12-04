"use client";

import { useId, useRef, useState } from "react";
import { ArrowRight, Eye, EyeOff } from "lucide-react";

type AuthMode = "signin" | "signup";

export function AuthForm() {
  const [mode, setMode] = useState<AuthMode>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [touched, setTouched] = useState<{ email: boolean; password: boolean }>(
    { email: false, password: false },
  );
  const [errors, setErrors] = useState<{ email?: string; password?: string }>(
    {},
  );
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const headingId = useId();
  const emailId = useId();
  const emailErrorId = useId();
  const passwordId = useId();
  const passwordHintId = useId();
  const passwordErrorId = useId();
  const toggleWarningId = useId();

  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  const validateField = (
    field: "email" | "password",
    value: string,
    currentMode: AuthMode,
  ): string | undefined => {
    if (field === "email") {
      if (!value.trim()) return "Enter your email address.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) {
        return "Enter a valid email address.";
      }
      return undefined;
    }

    if (!value) return "Enter your password.";
    if (currentMode === "signup" && value.length < 8) {
      return "Use at least 8 characters.";
    }
    return undefined;
  };

  const switchMode = (nextMode: AuthMode) => {
    setMode(nextMode);
    setErrors({});
    setTouched({ email: false, password: false });
    setStatusMessage(null);
  };

  const handleOAuth = (provider: "Google" | "Spotify") => {
    setErrors({});
    setStatusMessage(
      `${provider} sign-in will connect in the next step once auth providers are configured.`,
    );
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const emailError = validateField("email", email, mode);
    const passwordError = validateField("password", password, mode);

    setTouched({ email: true, password: true });
    setErrors({ email: emailError, password: passwordError });

    if (emailError) {
      emailRef.current?.focus();
      setStatusMessage(null);
      return;
    }
    if (passwordError) {
      passwordRef.current?.focus();
      setStatusMessage(null);
      return;
    }

    setStatusMessage(
      mode === "signin"
        ? `Ready to sign in as ${email.trim()} once backend auth is connected.`
        : `Ready to create an account for ${email.trim()} once backend auth is connected.`,
    );
  };

  return (
    <section
      aria-labelledby={headingId}
      className="w-full max-w-md rounded-3xl border border-white/20 bg-black/78 p-6 text-white shadow-[0_0_50px_rgba(255,255,255,0.12)] backdrop-blur-md sm:p-8"
    >
      <div className="flex items-center justify-between gap-4">
        <h1
          id={headingId}
          className="font-display text-3xl font-black italic tracking-tight text-white text-neon-sm sm:text-4xl"
        >
          {mode === "signin" ? "sign in" : "sign up"}
        </h1>

        <div
          role="group"
          aria-label="Authentication mode"
          className="inline-flex rounded-full border border-white/15 bg-black/60 p-1"
        >
          <button
            type="button"
            aria-pressed={mode === "signin"}
            onClick={() => switchMode("signin")}
            className={`min-h-8 rounded-full px-3 py-1 text-xs font-bold italic transition-colors ${
              mode === "signin"
                ? "bg-white text-black"
                : "text-zinc-300 hover:text-white"
            }`}
          >
            Sign in
          </button>
          <button
            type="button"
            aria-pressed={mode === "signup"}
            onClick={() => switchMode("signup")}
            className={`min-h-8 rounded-full px-3 py-1 text-xs font-bold italic transition-colors ${
              mode === "signup"
                ? "bg-white text-black"
                : "text-zinc-300 hover:text-white"
            }`}
          >
            Sign up
          </button>
        </div>
      </div>

      <p className="mt-2 text-sm text-zinc-300">
        {mode === "signin"
          ? "Continue with Google, Spotify, or email."
          : "Create your account to unify your listening history."}
      </p>

      {/* Neutral OAuth providers per PRD Section 5 & Section 11 */}
      <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => handleOAuth("Google")}
          className="min-h-12 cursor-pointer rounded-full border border-white/25 bg-white/[0.06] px-4 py-2.5 text-sm font-bold italic text-white transition-colors hover:border-white/55 hover:bg-white/12"
        >
          Continue with Google
        </button>
        <button
          type="button"
          onClick={() => handleOAuth("Spotify")}
          className="min-h-12 cursor-pointer rounded-full border border-white/25 bg-white/[0.06] px-4 py-2.5 text-sm font-bold italic text-white transition-colors hover:border-white/55 hover:bg-white/12"
        >
          Continue with Spotify
        </button>
      </div>

      <div className="my-5 flex items-center gap-3">
        <span className="h-px flex-1 bg-white/15" aria-hidden="true" />
        <span className="text-xs font-medium uppercase tracking-[0.18em] text-zinc-400">
          or
        </span>
        <span className="h-px flex-1 bg-white/15" aria-hidden="true" />
      </div>

      <form
        method="POST"
        action="/auth"
        onSubmit={handleSubmit}
        noValidate
        className="space-y-4"
      >
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor={emailId}
            className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-200"
          >
            Email <span aria-hidden="true">*</span>
          </label>
          <input
            ref={emailRef}
            id={emailId}
            name="email"
            type="email"
            required
            value={email}
            autoComplete={mode === "signin" ? "username" : "email"}
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="next"
            aria-invalid={errors.email ? "true" : undefined}
            aria-describedby={errors.email ? emailErrorId : undefined}
            onChange={(e) => {
              const next = e.target.value;
              setEmail(next);
              if (errors.email) {
                setErrors((prev) => ({
                  ...prev,
                  email: validateField("email", next, mode),
                }));
              }
            }}
            onBlur={() => {
              if (!email && !touched.email) return;
              setTouched((prev) => ({ ...prev, email: true }));
              setErrors((prev) => ({
                ...prev,
                email: validateField("email", email, mode),
              }));
            }}
            className="min-h-12 w-full rounded-xl border border-white/20 bg-black/70 px-3.5 py-2.5 text-base text-white placeholder:text-zinc-500 transition-colors focus:border-white/70 focus:outline-none"
            placeholder="you@example.com"
          />
          {errors.email && (
            <p
              id={emailErrorId}
              role="alert"
              className="text-xs font-medium text-rose-300"
            >
              {errors.email}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <label
              htmlFor={passwordId}
              className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-200"
            >
              Password <span aria-hidden="true">*</span>
            </label>
            <button
              type="button"
              aria-pressed={showPassword}
              aria-label={showPassword ? "Hide password" : "Show password"}
              aria-describedby={toggleWarningId}
              onClick={() => setShowPassword((prev) => !prev)}
              className="inline-flex min-h-8 items-center gap-1 rounded-md px-2 text-xs font-medium text-zinc-300 transition-colors hover:text-white"
            >
              {showPassword ? (
                <EyeOff className="size-3.5" aria-hidden="true" />
              ) : (
                <Eye className="size-3.5" aria-hidden="true" />
              )}
              <span>{showPassword ? "Hide" : "Show"}</span>
            </button>
            <span id={toggleWarningId} className="sr-only">
              Warning: showing password displays it on screen.
            </span>
          </div>

          <input
            ref={passwordRef}
            id={passwordId}
            name="password"
            type={showPassword ? "text" : "password"}
            required
            minLength={mode === "signup" ? 8 : undefined}
            value={password}
            autoComplete={
              mode === "signin" ? "current-password" : "new-password"
            }
            enterKeyHint="done"
            aria-invalid={errors.password ? "true" : undefined}
            aria-describedby={
              [
                mode === "signup" ? passwordHintId : undefined,
                errors.password ? passwordErrorId : undefined,
              ]
                .filter(Boolean)
                .join(" ") || undefined
            }
            onChange={(e) => {
              const next = e.target.value;
              setPassword(next);
              if (errors.password) {
                setErrors((prev) => ({
                  ...prev,
                  password: validateField("password", next, mode),
                }));
              }
            }}
            onBlur={() => {
              if (!password && !touched.password) return;
              setTouched((prev) => ({ ...prev, password: true }));
              setErrors((prev) => ({
                ...prev,
                password: validateField("password", password, mode),
              }));
            }}
            className="min-h-12 w-full rounded-xl border border-white/20 bg-black/70 px-3.5 py-2.5 text-base text-white placeholder:text-zinc-500 transition-colors focus:border-white/70 focus:outline-none"
            placeholder="••••••••"
          />

          {mode === "signup" && (
            <p id={passwordHintId} className="text-xs text-zinc-400">
              At least 8 characters.
            </p>
          )}
          {errors.password && (
            <p
              id={passwordErrorId}
              role="alert"
              className="text-xs font-medium text-rose-300"
            >
              {errors.password}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="mt-2 inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-white px-6 py-3 font-display text-base font-black italic tracking-tight text-black shadow-[0_0_26px_rgba(255,255,255,0.45)] transition-transform hover:scale-[1.01] active:scale-[0.99]"
        >
          <span>{mode === "signin" ? "Sign in" : "Create account"}</span>
          <ArrowRight className="size-4" aria-hidden="true" />
        </button>
      </form>

      {statusMessage && (
        <p
          role="status"
          aria-live="polite"
          className="mt-4 rounded-xl border border-white/15 bg-white/[0.06] px-3.5 py-2.5 text-xs leading-relaxed text-zinc-200"
        >
          {statusMessage}
        </p>
      )}
    </section>
  );
}
