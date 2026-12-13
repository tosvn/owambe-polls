import Link from "next/link";

export default function Home() {
  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden bg-[#241044] px-5 py-6 text-white sm:px-10 sm:py-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-24 h-72 w-72 rounded-full bg-[#ff4f87]/25 blur-3xl sm:h-96 sm:w-96"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-[#18d9c5]/20 blur-3xl sm:h-[30rem] sm:w-[30rem]"
      />

      <header className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-sm font-black tracking-wide sm:text-base"
        >
          <span
            aria-hidden="true"
            className="grid size-9 place-items-center rounded-xl bg-[#ff4f87] text-lg text-[#241044] shadow-[0_4px_0_#be275b]"
          >
            O
          </span>
          OWAMBE POLLS
        </Link>
        <span className="rounded-full border border-white/20 px-3 py-1.5 text-[0.65rem] font-bold tracking-[0.18em] text-white/75 sm:px-4 sm:text-xs">
          THE PARTY STARTS HERE
        </span>
      </header>

      <section className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col items-center justify-center py-16 text-center sm:py-24">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#18d9c5] px-4 py-2 text-xs font-black tracking-[0.12em] text-[#17213b] shadow-[0_4px_0_#119b90] sm:mb-7 sm:text-sm">
          <span aria-hidden="true" className="text-base leading-none">
            ✦
          </span>
          LET THE GUESTS DECIDE
        </div>

        <h1 className="text-[clamp(4rem,16vw,10rem)] font-black leading-[0.82] tracking-[-0.075em]">
          <span className="block">Owambe</span>
          <span className="mt-2 block text-[#ffd84d] sm:mt-4">Polls</span>
        </h1>

        <p className="mt-8 max-w-2xl text-lg font-medium leading-relaxed text-white/80 sm:mt-10 sm:text-2xl">
          Make a poll. Show the QR code. Watch the votes roll in.
        </p>

        <Link
          href="/dashboard"
          className="mt-9 inline-flex min-h-16 w-full max-w-xs items-center justify-center gap-3 rounded-2xl bg-[#ff4f87] px-8 py-4 text-xl font-black text-[#241044] shadow-[0_7px_0_#be275b] transition-transform hover:-translate-y-1 hover:shadow-[0_10px_0_#be275b] focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#ffd84d] active:translate-y-1 active:shadow-[0_3px_0_#be275b] sm:mt-11 sm:min-h-[4.5rem] sm:max-w-sm sm:text-2xl"
        >
          Start a poll
          <span aria-hidden="true" className="text-2xl">
            →
          </span>
        </Link>
      </section>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-[8%] hidden -rotate-6 rounded-2xl border border-white/15 bg-white/10 px-5 py-3 text-xs font-black tracking-[0.18em] text-[#ffd84d] backdrop-blur-sm lg:block"
      >
        JOLLOF WARS
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[8%] top-1/3 hidden rotate-6 rounded-2xl border border-white/15 bg-white/10 px-5 py-3 text-xs font-black tracking-[0.18em] text-[#18d9c5] backdrop-blur-sm lg:block"
      >
        DJ&apos;S CHOICE
      </div>

      <footer className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-center gap-3 text-[0.65rem] font-bold tracking-[0.2em] text-white/45 sm:text-xs">
        <span aria-hidden="true" className="size-1.5 rounded-full bg-[#ff4f87]" />
        BIG QUESTIONS. BIGGER VIBES.
        <span aria-hidden="true" className="size-1.5 rounded-full bg-[#ffd84d]" />
      </footer>
    </main>
  );
}
