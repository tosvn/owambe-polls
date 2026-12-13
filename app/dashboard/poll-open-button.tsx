"use client";

import { useActionState } from "react";
import { setPollOpen, type PollActionState } from "./actions";

const initialState: PollActionState = { message: "", isError: false };

export function PollOpenButton({
  pollId,
  isOpen,
}: {
  pollId: number;
  isOpen: boolean;
}) {
  const action = setPollOpen.bind(null, pollId, !isOpen);
  const [state, formAction, isPending] = useActionState(action, initialState);

  return (
    <div>
      <form action={formAction}>
        <button
          type="submit"
          disabled={isPending}
          className={`inline-flex min-h-11 w-full items-center justify-center rounded-xl px-5 py-2.5 font-semibold transition disabled:cursor-wait disabled:opacity-60 sm:w-auto ${
            isOpen
              ? "border border-line bg-surface text-foreground hover:bg-background"
              : "bg-brand-soft text-brand hover:bg-brand-soft/70"
          }`}
        >
          {isPending ? "Saving..." : isOpen ? "Close voting" : "Reopen"}
        </button>
      </form>

      {state.message && (
        <p
          role={state.isError ? "alert" : "status"}
          aria-live="polite"
          className={`mt-2 text-sm font-semibold ${
            state.isError ? "text-danger" : "text-success"
          }`}
        >
          {state.message}
        </p>
      )}
    </div>
  );
}
