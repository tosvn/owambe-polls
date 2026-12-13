import Link from "next/link";

const sampleOptions = [
  { number: "01", label: "Afrobeats", tone: "bg-brand-soft" },
  { number: "02", label: "Amapiano", tone: "bg-accent-soft" },
  { number: "03", label: "Old-school classics", tone: "bg-sun-soft" },
];

export default function Home() {
  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden bg-background px-5 py-6 text-foreground sm:px-10 sm:py-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-28 size-[28rem] rounded-full bg-brand-soft/80 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-36 bottom-0 size-96 rounded-full bg-accent-soft/70 blur-3xl"
      />

      <header className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between">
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
        <Link
          href="/dashboard"
          prefetch={false}
          className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/80 px-3.5 py-2 text-xs font-semibold text-foreground shadow-sm transition hover:border-brand/30 hover:text-brand sm:px-4 sm:text-sm"
        >
          Host dashboard
          <span aria-hidden="true" className="text-brand">
            →
          </span>
        </Link>
      </header>

      <section className="relative z-10 mx-auto grid w-full max-w-7xl flex-1 items-center gap-10 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-20">
        <div className="mx-auto w-full max-w-2xl lg:mx-0">
          <p className="mb-5 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-brand sm:mb-7 sm:text-sm">
            <span aria-hidden="true" className="h-px w-8 bg-brand/50" />
            MADE FOR THE MOMENTS YOU SHARE
          </p>

          <h1 className="text-[clamp(4rem,11vw,7.5rem)] font-semibold leading-[0.88] tracking-[-0.075em]">
            <span className="block">Owambe</span>
            <span className="mt-2 block text-brand sm:mt-4">Polls</span>
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted sm:mt-9 sm:text-2xl">
            Make a poll. Show the QR code. Watch the votes roll in.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:mt-10 sm:flex-row sm:items-center">
            <Link
              href="/login"
              className="inline-flex min-h-14 w-full max-w-xs items-center justify-center gap-3 rounded-xl bg-brand-dark px-7 py-4 text-lg font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-brand-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand active:translate-y-0 sm:min-h-16 sm:text-xl"
            >
              Start a poll
              <span aria-hidden="true" className="text-xl">
                →
              </span>
            </Link>
            <p className="max-w-48 text-sm leading-relaxed text-muted">
              Guests join in with a quick scan. No account needed.
            </p>
          </div>

          <div className="mt-11 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-5 text-sm font-medium text-muted sm:mt-14">
            <span>Jollof debates</span>
            <span aria-hidden="true" className="text-sun">
              ·
            </span>
            <span>DJ requests</span>
            <span aria-hidden="true" className="text-sun">
              ·
            </span>
            <span>Dress codes</span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-xl px-2 py-8 sm:px-8 sm:py-12">
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 aspect-square w-[88%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-brand/10"
          />
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 aspect-square w-[68%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-accent/25"
          />

          <div className="relative z-10 rounded-[1.75rem] border border-line bg-surface p-5 shadow-[0_24px_70px_rgba(24,50,68,0.12)] sm:rounded-[2rem] sm:p-8">
            <div className="mb-7 flex items-center justify-between gap-4">
              <div>
                <p className="text-[0.65rem] font-bold tracking-[0.16em] text-brand">
                  A SAMPLE POLL
                </p>
                <p className="mt-1 text-xs text-muted">The DJ&apos;s first track</p>
              </div>
              <div
                aria-hidden="true"
                className="grid size-12 place-items-center rounded-2xl bg-sun-soft text-xl text-sun"
              >
                ♪
              </div>
            </div>

            <h2 className="max-w-sm text-2xl font-semibold leading-snug tracking-tight sm:text-3xl">
              What gets everyone to the dance floor?
            </h2>

            <ul className="mt-6 space-y-3">
              {sampleOptions.map((option) => (
                <li
                  key={option.number}
                  className={`flex items-center gap-3 rounded-xl border border-line/80 px-4 py-3.5 ${option.tone}`}
                >
                  <span className="text-xs font-semibold tabular-nums text-muted">
                    {option.number}
                  </span>
                  <span className="font-medium text-foreground">
                    {option.label}
                  </span>
                  <span
                    aria-hidden="true"
                    className="ml-auto size-4 rounded-full border border-brand/25 bg-surface/70"
                  />
                </li>
              ))}
            </ul>

            <div className="mt-7 flex items-center justify-between border-t border-line pt-5">
              <span className="text-sm font-medium text-muted">
                Everyone gets a say
              </span>
              <div aria-hidden="true" className="flex -space-x-2">
                <span className="size-7 rounded-full border-2 border-surface bg-brand/20" />
                <span className="size-7 rounded-full border-2 border-surface bg-accent/25" />
                <span className="size-7 rounded-full border-2 border-surface bg-sun/25" />
              </div>
            </div>
          </div>

          <div className="absolute -left-1 top-4 z-20 hidden -rotate-3 rounded-xl border border-line bg-surface px-4 py-3 shadow-md sm:block">
            <p className="text-[0.6rem] font-bold tracking-[0.14em] text-muted">
              SCAN
            </p>
            <p className="mt-0.5 text-sm font-semibold text-brand">
              Vote together
            </p>
          </div>
          <div className="absolute -bottom-1 right-0 z-20 hidden rotate-2 rounded-xl border border-line bg-surface px-4 py-3 shadow-md sm:block">
            <p className="text-[0.6rem] font-bold tracking-[0.14em] text-muted">
              NO REFRESH
            </p>
            <p className="mt-0.5 text-sm font-semibold text-foreground">
              Results move live
            </p>
          </div>
        </div>
      </section>

      <footer className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between gap-4 border-t border-line/80 pt-5 text-xs font-medium text-muted">
        <span>Big questions, shared moments.</span>
        <span className="hidden sm:inline">Made for the whole room.</span>
      </footer>
    </main>
  );
}
