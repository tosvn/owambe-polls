"use client";

import Link from "next/link";
import { useActionState } from "react";
import { logIn, signUp, type AuthActionState } from "./actions";

const initialState: AuthActionState = { message: "", isError: false };

export default function LoginPage() {
  const [loginState, loginAction, isLoggingIn] = useActionState(
    logIn,
    initialState,
  );
  const [signUpState, signUpAction, isSigningUp] = useActionState(
    signUp,
    initialState,
  );

  return (
    <main className="relative isolate flex min-h-screen overflow-hidden bg-background px-4 py-5 text-foreground sm:px-8 sm:py-7">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-20 size-[30rem] rounded-full bg-brand-soft/80 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-36 bottom-0 size-96 rounded-full bg-accent-soft/70 blur-3xl"
      />
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col">
        <header className="flex items-center justify-between gap-4">
          <Link
            href="/"
            className="flex items-center gap-3 text-sm font-bold tracking-wide sm:text-base"
          >
            <span
              aria-hidden="true"
              className="grid size-10 place-items-center rounded-xl bg-brand-dark text-lg text-white"
            >
              O
            </span>
            OWAMBE POLLS
          </Link>
          <span className="rounded-full border border-line bg-surface/75 px-3 py-1.5 text-[0.6rem] font-semibold tracking-[0.14em] text-muted sm:px-4 sm:text-xs">
            HOST DASHBOARD
          </span>
        </header>

        <div className="grid flex-1 items-center gap-9 py-9 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-12">
          <section className="mx-auto w-full max-w-xl lg:mx-0">
            <p className="mb-5 text-xs font-bold tracking-[0.2em] text-brand sm:mb-7 sm:text-sm">
              MAKE ROOM FOR EVERY VOICE
            </p>
            <h1 className="max-w-2xl text-5xl font-semibold leading-[0.98] tracking-[-0.06em] sm:text-6xl xl:text-7xl">
              Your party.
              <span className="mt-1 block text-brand">Your questions.</span>
              <span className="mt-1 block">Everyone gets a say.</span>
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-muted sm:mt-7 sm:text-lg">
              Set up a poll, share the QR code, and let the room decide. Guests
              can vote straight from their phones.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-2.5 sm:mt-10 sm:gap-3">
              {[
                ["01", "Ask a question"],
                ["02", "Share a QR code"],
                ["03", "See the results"],
              ].map(([number, label]) => (
                <div
                  key={number}
                  className="rounded-2xl border border-line bg-surface/75 p-3 sm:p-4"
                >
                  <span className="mb-3 grid size-8 place-items-center rounded-lg bg-brand-soft text-xs font-bold text-brand sm:size-9">
                    {number}
                  </span>
                  <p className="text-xs font-semibold leading-snug text-foreground sm:text-sm">
                    {label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {["Jollof debates", "DJ requests", "Dress codes"].map((topic) => (
                <span
                  key={topic}
                  className="rounded-full border border-line bg-surface/50 px-3 py-1.5 text-xs font-medium text-muted"
                >
                  {topic}
                </span>
              ))}
            </div>
          </section>

          <section className="mx-auto w-full max-w-lg rounded-3xl border border-line bg-surface p-5 shadow-[0_20px_60px_rgba(24,50,68,0.08)] sm:p-8 lg:p-9">
            <div className="mb-7">
              <p className="mb-2 text-xs font-bold tracking-[0.18em] text-brand">
                YOUR HOST ACCOUNT
              </p>
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Welcome back
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                Log in or create an account to open your host dashboard and
                start a poll.
              </p>
            </div>

            <form className="flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <label
                  className="text-sm font-semibold text-foreground"
                  htmlFor="email"
                >
                  Email address
                </label>
                <input
                  className="min-h-12 rounded-xl border border-line bg-background px-4 py-3 text-base text-foreground outline-none transition placeholder:text-muted/70 focus:border-brand focus:ring-4 focus:ring-brand/10"
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  required
                />
              </div>

              <div className="flex flex-col gap-2">
                <label
                  className="text-sm font-semibold text-foreground"
                  htmlFor="password"
                >
                  Password
                </label>
                <input
                  className="min-h-12 rounded-xl border border-line bg-background px-4 py-3 text-base text-foreground outline-none transition placeholder:text-muted/70 focus:border-brand focus:ring-4 focus:ring-brand/10"
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  minLength={8}
                  placeholder="At least 8 characters"
                  required
                />
              </div>

              <div className="flex flex-col gap-3 pt-1 sm:flex-row">
                <button
                  className="min-h-12 flex-1 rounded-xl bg-brand-dark px-4 py-3 font-semibold text-white transition hover:bg-brand-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-60"
                  type="submit"
                  formAction={loginAction}
                  disabled={isLoggingIn || isSigningUp}
                >
                  {isLoggingIn ? "Logging in..." : "Log in"}
                </button>
                <button
                  className="min-h-12 flex-1 rounded-xl border border-line bg-surface px-4 py-3 font-semibold text-foreground transition hover:bg-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-60"
                  type="submit"
                  formAction={signUpAction}
                  disabled={isLoggingIn || isSigningUp}
                >
                  {isSigningUp ? "Signing up..." : "Sign up"}
                </button>
              </div>
            </form>

            {(loginState.message || signUpState.message) && (
              <div className="mt-5 flex flex-col gap-2" aria-live="polite">
                {loginState.message && (
                  <p
                    className={`rounded-xl px-4 py-3 text-sm font-semibold ${
                      loginState.isError
                        ? "bg-danger-soft text-danger"
                        : "bg-brand-soft text-brand"
                    }`}
                  >
                    {loginState.message}
                  </p>
                )}
                {signUpState.message && (
                  <p
                    className={`rounded-xl px-4 py-3 text-sm font-semibold ${
                      signUpState.isError
                        ? "bg-danger-soft text-danger"
                        : "bg-brand-soft text-brand"
                    }`}
                  >
                    {signUpState.message}
                  </p>
                )}
              </div>
            )}

            <p className="mt-6 text-center text-xs font-medium text-muted">
              Guests can vote without creating an account.
            </p>
          </section>
        </div>

        <footer className="flex items-center justify-center gap-3 border-t border-line/80 py-4 text-xs font-medium text-muted">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-brand/60" />
          BIG QUESTIONS, SHARED MOMENTS
          <span aria-hidden="true" className="size-1.5 rounded-full bg-accent/60" />
        </footer>
      </div>
    </main>
  );
}
