"use client";

import { useActionState } from "react";
import { createPoll, type PollActionState } from "./actions";

const initialState: PollActionState = { message: "", isError: false };

export function PollForm() {
  const [state, formAction, isPending] = useActionState(
    createPoll,
    initialState,
  );

  return (
    <form action={formAction} className="space-y-5">
      <div>
        <label
          htmlFor="question"
          className="mb-2 block text-sm font-semibold text-foreground"
        >
          What should the guests decide?
        </label>
        <input
          id="question"
          name="question"
          type="text"
          required
          placeholder="Whose jollof wins?"
          className="min-h-12 w-full rounded-xl border border-line bg-background px-4 py-3 text-base text-foreground outline-none transition placeholder:text-muted/70 focus:border-brand focus:ring-4 focus:ring-brand/10"
        />
      </div>

      <fieldset>
        <legend className="mb-2 text-sm font-semibold text-foreground">
          Poll options{" "}
          <span className="font-medium text-muted">(2–6)</span>
        </legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {Array.from({ length: 6 }, (_, index) => (
            <div key={index}>
              <label
                htmlFor={`option-${index + 1}`}
                className="sr-only"
              >
                Option {index + 1}
              </label>
              <input
                id={`option-${index + 1}`}
                name="options"
                type="text"
                placeholder={`Option ${index + 1}${index < 2 ? " (needed)" : " (optional)"}`}
                className="min-h-12 w-full rounded-xl border border-line bg-background px-4 py-3 text-base text-foreground outline-none transition placeholder:text-muted/70 focus:border-brand focus:ring-4 focus:ring-brand/10"
              />
            </div>
          ))}
        </div>
      </fieldset>

      <button
        type="submit"
        disabled={isPending}
        className="inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-brand-dark px-6 py-3 font-semibold text-white transition hover:bg-brand-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-wait disabled:opacity-65 sm:w-auto"
      >
        {isPending ? "Creating poll..." : "Create poll"}
      </button>

      {state.message && (
        <p
          role="status"
          aria-live="polite"
          className={`rounded-xl px-4 py-3 text-sm font-bold ${
            state.isError
              ? "bg-danger-soft text-danger"
              : "bg-brand-soft text-brand"
          }`}
        >
          {state.message}
        </p>
      )}
    </form>
  );
}
