import Link from "next/link";
import { headers } from "next/headers";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { QRCodeSVG } from "qrcode.react";
import { Suspense } from "react";
import { LiveResults } from "../../../../components/LiveResults";
import { createClient } from "../../../../lib/supabase/server";

type PresentPageProps = {
  params: Promise<{ code: string }>;
};

export default function PresentPage(props: PresentPageProps) {
  return (
    <Suspense fallback={<PresentFallback />}>
      <PresentContent {...props} />
    </Suspense>
  );
}

async function PresentContent({ params }: PresentPageProps) {
  await connection();

  const { code } = await params;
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

  const { data: results, error: resultsError } = await supabase
    .from("poll_results")
    .select("option_id, label, position, votes")
    .eq("poll_id", poll.id)
    .order("position", { ascending: true });

  if (resultsError) {
    throw new Error(`Could not load poll results: ${resultsError.message}`);
  }

  const requestHeaders = await headers();
  const host = requestHeaders.get("host");
  if (!host) {
    throw new Error("Could not build the poll link because the host is missing.");
  }

  const forwardedProtocol = requestHeaders
    .get("x-forwarded-proto")
    ?.split(",")[0]
    .trim();
  const protocol =
    forwardedProtocol === "https" || forwardedProtocol === "http"
      ? forwardedProtocol
      : process.env.NODE_ENV === "production"
        ? "https"
        : "http";
  const voteUrl = `${protocol}://${host}/p/${poll.code}`;

  return (
    <main className="min-h-screen bg-background px-4 py-4 text-foreground sm:px-7 sm:py-6">
      <div className="mx-auto w-full max-w-[1600px]">
        <header className="mb-5 flex items-center justify-between gap-4 border-b border-line pb-4 sm:mb-7 sm:pb-5">
          <Link
            href="/"
            className="flex items-center gap-3 text-sm font-semibold tracking-wide sm:text-base"
          >
            <span className="grid size-9 place-items-center rounded-xl bg-brand-dark text-white">
              O
            </span>
            OWAMBE POLLS
          </Link>
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-xs font-semibold text-muted sm:px-4">
            <span aria-hidden="true" className="size-2 rounded-full bg-success" />
            LIVE RESULTS
          </span>
        </header>

        {!poll.is_open && (
          <div className="mb-5 rounded-2xl border border-accent/20 bg-accent-soft px-5 py-4 text-center text-xl font-semibold text-foreground sm:mb-7 sm:text-2xl">
            Voting closed
          </div>
        )}

        <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.55fr)_minmax(340px,0.8fr)] lg:gap-7">
          <div className="space-y-5">
            <section className="rounded-3xl border border-line bg-surface p-6 shadow-sm sm:p-9 lg:p-10">
              <p className="mb-4 text-xs font-bold tracking-[0.18em] text-brand sm:text-sm">
                THE QUESTION
              </p>
              <h1 className="text-4xl font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
                {poll.question}
              </h1>
              <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
                Invite everyone to vote. The results update as the room weighs in.
              </p>
            </section>

            <section className="rounded-3xl border border-line bg-surface p-5 shadow-sm sm:p-7">
              <div className="mb-5">
                <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
                  Results so far
                </h2>
                <p className="mt-1 text-sm text-muted">
                  Vote counts and percentages update live.
                </p>
              </div>
              <LiveResults pollId={poll.id} startingResults={results} />
            </section>
          </div>

          <aside className="rounded-3xl border border-line bg-surface p-5 shadow-sm sm:p-7 lg:sticky lg:top-6">
            <div className="mb-5">
              <p className="text-xs font-bold tracking-[0.18em] text-brand">
                JOIN THE POLL
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight">
                Scan to vote
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                Point your phone camera at the code to cast your vote.
              </p>
            </div>

            <div className="mx-auto grid w-fit place-items-center rounded-2xl border border-line bg-white p-3 sm:p-4">
              <QRCodeSVG
                value={voteUrl}
                size={280}
                level="H"
                marginSize={2}
                title={`Vote in the poll: ${poll.question}`}
                className="h-auto w-[min(68vw,280px)]"
              />
            </div>

            <a
              href={voteUrl}
              className="mt-5 block break-all rounded-xl bg-background px-4 py-3 text-center text-sm font-medium leading-relaxed text-brand underline-offset-4 hover:underline"
            >
              {voteUrl}
            </a>
          </aside>
        </div>
      </div>
    </main>
  );
}

function PresentFallback() {
  return (
    <main className="grid min-h-screen place-items-center bg-background px-4">
      <p className="animate-pulse text-lg font-medium text-muted">
        Getting the presentation ready...
      </p>
    </main>
  );
}
