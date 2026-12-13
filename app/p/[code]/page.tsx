import Link from "next/link";
import { connection } from "next/server";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { LiveResults } from "../../../components/LiveResults";
import { createClient } from "../../../lib/supabase/server";
import { vote } from "./actions";

const voterCookieName = "voter_id";
const uuidPattern =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

type PollPageProps = {
  params: Promise<{ code: string }>;
  searchParams: Promise<{
    [key: string]: string | string[] | undefined;
  }>;
};

export default function PollPage(props: PollPageProps) {
  return (
    <Suspense fallback={<PollFallback />}>
      <PollContent {...props} />
    </Suspense>
  );
}

async function PollContent({ params, searchParams }: PollPageProps) {
  await connection();

  const [{ code }, query] = await Promise.all([params, searchParams]);
  const supabase = await createClient();
  const { data: poll, error: pollError } = await supabase
    .from("polls")
    .select("id, code, question, is_open")
    .eq("code", code)
    .maybeSingle();

  if (pollError) {
    throw new Error(`Could not load this poll: ${pollError.message}`);
  }

  if (!poll) {
    notFound();
  }

  const { data: options, error: optionsError } = await supabase
    .from("options")
    .select("id, label, position")
    .eq("poll_id", poll.id)
    .order("position", { ascending: true });

  if (optionsError) {
    throw new Error(`Could not load poll options: ${optionsError.message}`);
  }

  const cookieStore = await cookies();
  const voterId = cookieStore.get(voterCookieName)?.value;
  let hasVoted = false;

  if (voterId && uuidPattern.test(voterId)) {
    const { data: existingVote, error: voteLookupError } = await supabase
      .from("votes")
      .select("id")
      .eq("poll_id", poll.id)
      .eq("voter_id", voterId)
      .maybeSingle();

    if (voteLookupError) {
      throw new Error(`Could not check your vote: ${voteLookupError.message}`);
    }

    hasVoted = existingVote !== null;
  }

  const isResultsView = hasVoted || !poll.is_open;
  const notice =
    query.notice === "already-voted"
      ? "You've already voted on this poll."
      : query.notice === "closed"
        ? "This poll is closed."
        : query.notice === "invalid-option"
          ? "Choose one of the poll options."
          : null;

  return (
    <main className="relative min-h-screen overflow-hidden bg-background px-4 py-8 text-foreground sm:px-8 sm:py-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-36 top-24 size-80 rounded-full bg-brand-soft/70 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-36 bottom-0 size-96 rounded-full bg-accent-soft/60 blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-2xl">
        <Link
          href="/"
          className="inline-flex items-center gap-3 text-sm font-semibold tracking-wide text-muted transition hover:text-foreground"
        >
          <span
            aria-hidden="true"
            className="grid size-9 place-items-center rounded-xl bg-brand-dark text-white"
          >
            O
          </span>
          OWAMBE POLLS
        </Link>

        <section className="mt-8 rounded-3xl border border-line bg-surface p-5 shadow-sm sm:mt-10 sm:p-9">
          <p className="mb-3 text-xs font-bold tracking-[0.18em] text-brand">
            {isResultsView ? "THE CROWD HAS SPOKEN" : "CAST YOUR VOTE"}
          </p>
          <h1 className="text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">
            {poll.question}
          </h1>

          {notice && (
            <p
              role="status"
              aria-live="polite"
              className="mt-5 rounded-xl bg-accent-soft px-4 py-3 text-sm font-semibold text-foreground"
            >
              {notice}
            </p>
          )}

          {isResultsView ? (
            <PollResults
              pollId={poll.id}
              isOpen={poll.is_open}
              justVoted={query.voted === "1" && hasVoted}
            />
          ) : (
            <form action={vote.bind(null, poll.code)} className="mt-7 space-y-3">
              <p className="mb-4 text-base font-medium text-muted sm:text-lg">
                Choose the option that feels right.
              </p>
              {options.map((option, index) => (
                <button
                  key={option.id}
                  type="submit"
                  name="option_id"
                  value={option.id}
                  className="group flex min-h-16 w-full items-center justify-between gap-4 rounded-2xl border border-line bg-surface px-4 py-4 text-left text-lg font-semibold text-foreground shadow-sm transition hover:-translate-y-0.5 hover:border-brand/35 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand active:translate-y-0 active:bg-brand-soft/50 sm:min-h-20 sm:px-5 sm:text-xl"
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <span
                      aria-hidden="true"
                      className={`grid size-10 shrink-0 place-items-center rounded-xl text-xs font-semibold tabular-nums ${
                        index % 3 === 0
                          ? "bg-brand-soft text-brand"
                          : index % 3 === 1
                            ? "bg-accent-soft text-accent"
                            : "bg-sun-soft text-sun"
                      }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0 break-words">{option.label}</span>
                  </span>
                  <span aria-hidden="true" className="text-brand/70">→</span>
                </button>
              ))}
            </form>
          )}
        </section>

        <p className="mt-6 text-center text-xs font-medium tracking-[0.12em] text-muted">
          A VOTE FOR EVERY VOICE
        </p>
      </div>
    </main>
  );
}

async function PollResults({
  pollId,
  isOpen,
  justVoted,
}: {
  pollId: number;
  isOpen: boolean;
  justVoted: boolean;
}) {
  const supabase = await createClient();
  const { data: results, error } = await supabase
    .from("poll_results")
    .select("option_id, label, position, votes")
    .eq("poll_id", pollId)
    .order("position", { ascending: true });

  if (error) {
    throw new Error(`Could not load poll results: ${error.message}`);
  }

  return (
    <div className="mt-7">
      {justVoted && (
        <div className="mb-6 rounded-xl bg-brand-soft px-4 py-3 text-center font-semibold text-brand">
          Your vote is in. Thanks for weighing in.
        </div>
      )}

      {!isOpen && (
        <p className="mb-5 rounded-xl bg-accent-soft px-4 py-3 text-center font-semibold text-foreground">
          Voting is closed
        </p>
      )}
      <LiveResults pollId={pollId} startingResults={results} />
    </div>
  );
}

function PollFallback() {
  return (
    <main className="grid min-h-screen place-items-center bg-background px-4">
      <p className="animate-pulse text-lg font-medium text-muted">
        Getting the party started...
      </p>
    </main>
  );
}
