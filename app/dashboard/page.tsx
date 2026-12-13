import Link from "next/link";
import { Suspense } from "react";
import { logOut } from "../actions";
import { createClient } from "../../lib/supabase/server";
import { CopyButton } from "./copy-button";
import { PollOpenButton } from "./poll-open-button";
import { PollForm } from "./poll-form";

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-background px-4 py-6 text-foreground sm:px-8 sm:py-10">
      <div className="mx-auto max-w-5xl">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-surface px-5 py-4 shadow-sm sm:px-7">
          <Link
            href="/"
            className="flex items-center gap-3 text-lg font-semibold tracking-tight sm:text-xl"
          >
            <span className="grid size-9 place-items-center rounded-xl bg-brand-dark text-base text-white">
              O
            </span>
            Owambe <span className="text-brand">Polls</span>
          </Link>
          <Suspense
            fallback={
              <span className="text-sm text-muted">Loading account...</span>
            }
          >
            <AccountHeader />
          </Suspense>
        </header>

        <div className="grid items-stretch gap-5 lg:grid-cols-[minmax(230px,0.82fr)_minmax(0,1.4fr)] lg:gap-6">
          <section className="relative isolate overflow-hidden rounded-3xl bg-brand-dark p-6 text-white shadow-sm sm:p-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-14 -top-14 size-48 rounded-full border border-white/10"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-5 -top-5 size-28 rounded-full border border-sun/40"
            />
            <div className="relative">
              <p className="mb-5 text-xs font-semibold tracking-[0.18em] text-white/65">
                THE HOST TABLE
              </p>
              <h1 className="max-w-sm text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                Settle it with a poll.
              </h1>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/70 sm:text-base">
                Turn the best party debates into a question everyone can answer.
              </p>

              <ol className="mt-8 space-y-4">
                {[
                  ["01", "Write your question"],
                  ["02", "Share the poll link"],
                  ["03", "Watch the room decide"],
                ].map(([number, label]) => (
                  <li key={number} className="flex items-center gap-3">
                    <span className="grid size-8 shrink-0 place-items-center rounded-full border border-white/20 bg-white/10 text-xs font-semibold text-sun-soft">
                      {number}
                    </span>
                    <span className="text-sm font-medium text-white/85">
                      {label}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section
            id="new-poll"
            className="rounded-3xl border border-line bg-surface p-5 shadow-sm sm:p-8"
          >
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <p className="mb-2 text-xs font-bold tracking-[0.18em] text-brand">
                  START HERE
                </p>
                <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                  New poll
                </h2>
              </div>
              <span
                aria-hidden="true"
                className="grid size-11 shrink-0 place-items-center rounded-2xl bg-sun-soft text-xl text-sun"
              >
                ?
              </span>
            </div>
            <PollForm />
          </section>
        </div>

        <section className="mt-10">
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <p className="mb-1 text-xs font-bold tracking-[0.18em] text-brand">
                YOUR PARTY ARCHIVE
              </p>
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Your polls
              </h2>
              <p className="mt-1 text-sm text-muted">
                Share a poll, preview the guest experience, or manage voting.
              </p>
            </div>
          </div>
          <Suspense fallback={<PollListFallback />}>
            <PollList />
          </Suspense>
        </section>
      </div>
    </main>
  );
}

async function AccountHeader() {
  const supabase = await createClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error) {
    throw new Error(`Could not load your account: ${error.message}`);
  }

  if (!user) {
    return null;
  }

  return (
    <div className="flex items-center gap-3">
      <p className="max-w-48 truncate text-sm text-muted sm:max-w-none">
        Logged in as <span className="font-semibold text-foreground">{user.email}</span>
      </p>
      <form action={logOut}>
        <button
          type="submit"
          className="rounded-lg border border-line px-3 py-2 text-sm font-semibold text-foreground transition hover:bg-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          Log out
        </button>
      </form>
    </div>
  );
}

async function PollList() {
  const supabase = await createClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError) {
    throw new Error(`Could not verify your login: ${authError.message}`);
  }

  if (!user) {
    return (
      <p className="rounded-2xl border border-line bg-surface p-6 text-muted">
        Log in to see your polls.
      </p>
    );
  }

  const { data: polls, error } = await supabase
    .from("polls")
    .select("id, code, question, is_open, created_at")
    .eq("owner_id", user.id)
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(`Could not load your polls: ${error.message}`);
  }

  if (polls.length === 0) {
    return (
      <p className="rounded-2xl border border-dashed border-line bg-surface p-6 text-muted">
        No polls yet. Create your first one above!
      </p>
    );
  }

  return (
    <ul className="grid gap-4">
      {polls.map((poll) => {
        const sharePath = `/p/${poll.code}`;

        return (
          <li
            key={poll.id}
            className="rounded-2xl border border-line bg-surface p-5 shadow-sm sm:p-6"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <h3 className="min-w-0 flex-1 text-lg font-semibold leading-snug sm:text-xl">
                {poll.question}
              </h3>
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  poll.is_open
                    ? "bg-brand-soft text-brand"
                    : "bg-background text-muted"
                }`}
              >
                {poll.is_open ? "Open" : "Closed"}
              </span>
            </div>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="flex min-w-0 flex-1 items-center gap-2 rounded-xl border border-line bg-background px-3 py-2">
                <Link
                  href={sharePath}
                  className="min-w-0 flex-1 truncate text-sm font-medium text-brand underline-offset-4 hover:underline"
                >
                  {sharePath}
                </Link>
                <CopyButton path={sharePath} />
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <PollOpenButton pollId={poll.id} isOpen={poll.is_open} />
                <Link
                  href={sharePath}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-brand-dark px-5 py-2.5 font-semibold text-white transition hover:bg-brand-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  Preview poll
                  <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

function PollListFallback() {
  return (
    <div
      aria-label="Loading polls"
      className="h-28 animate-pulse rounded-2xl bg-line/70"
    />
  );
}
