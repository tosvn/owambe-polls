"use client";

import { useEffect, useState } from "react";
import { createClient } from "../lib/supabase/client";

export type LiveResult = {
  option_id: number;
  label: string;
  position: number;
  votes: number;
};

export function LiveResults({
  pollId,
  startingResults,
}: {
  pollId: number;
  startingResults: LiveResult[];
}) {
  const [results, setResults] = useState(startingResults);
  const [refreshError, setRefreshError] = useState<string | null>(null);
  const [connectionStatus, setConnectionStatus] = useState<
    "connecting" | "live" | "backup"
  >("connecting");

  useEffect(() => {
    const supabase = createClient();
    let active = true;
    let refreshInProgress = false;

    async function refreshResults() {
      if (refreshInProgress) {
        return;
      }

      refreshInProgress = true;
      try {
        const { data, error } = await supabase
          .from("poll_results")
          .select("option_id, label, position, votes")
          .eq("poll_id", pollId)
          .order("position", { ascending: true });

        if (error) {
          if (active) {
            setRefreshError(`Could not refresh results: ${error.message}`);
          }
          return;
        }

        if (active) {
          setResults(data);
          setRefreshError(null);
        }
      } catch (error) {
        if (active) {
          setRefreshError(
            error instanceof Error
              ? `Could not refresh results: ${error.message}`
              : "Could not refresh results.",
          );
        }
      } finally {
        refreshInProgress = false;
      }
    }

    const channel = supabase
      .channel(`poll-votes-${pollId}`)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "votes",
          filter: `poll_id=eq.${pollId}`,
        },
        () => {
          void refreshResults();
        },
      )
      .subscribe((status) => {
        if (!active) {
          return;
        }

        if (status === "SUBSCRIBED") {
          setConnectionStatus("live");
        } else if (
          status === "CHANNEL_ERROR" ||
          status === "TIMED_OUT" ||
          status === "CLOSED"
        ) {
          setConnectionStatus("backup");
        }
      });

    const timer = window.setInterval(() => {
      void refreshResults();
    }, 5000);

    void refreshResults();

    return () => {
      active = false;
      window.clearInterval(timer);
      void supabase.removeChannel(channel);
    };
  }, [pollId]);

  const totalVotes = results.reduce((total, result) => total + result.votes, 0);

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <p
          aria-live="polite"
          className="flex items-center gap-2 text-sm font-medium text-muted"
        >
          <span
            aria-hidden="true"
            className={`size-2.5 rounded-full ${
              connectionStatus === "live"
                ? "bg-success"
                : connectionStatus === "backup"
                  ? "bg-accent"
                  : "animate-pulse bg-brand"
            }`}
          />
          {connectionStatus === "live"
            ? "Live results"
            : connectionStatus === "backup"
              ? "Reconnecting · checking every 5 seconds"
              : "Connecting to live results..."}
        </p>
        <p
          aria-live="polite"
          className="rounded-full bg-brand-dark px-4 py-2 text-lg font-semibold text-white tabular-nums sm:text-2xl"
        >
          {totalVotes} {totalVotes === 1 ? "vote" : "votes"}
        </p>
      </div>

      {refreshError && (
        <p
          role="alert"
          className="mb-4 rounded-xl bg-danger-soft px-4 py-3 text-sm font-semibold text-danger"
        >
          {refreshError}
        </p>
      )}

      <ul className="space-y-4">
        {results.map((result, index) => {
          const percentage =
            totalVotes === 0 ? 0 : Math.round((result.votes / totalVotes) * 100);

          return (
            <li key={result.option_id}>
              <div className="mb-2 flex items-center justify-between gap-3 text-sm font-semibold text-foreground sm:text-base">
                <span className="min-w-0 break-words">{result.label}</span>
                <span className="shrink-0 tabular-nums">
                  {result.votes} · {percentage}%
                </span>
              </div>
              <div
                role="progressbar"
                aria-label={`${result.label}: ${percentage}%`}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={percentage}
                className="h-3 overflow-hidden rounded-full bg-line sm:h-3.5"
              >
                <div
                  className={`h-full rounded-full transition-[width] duration-700 ease-out motion-reduce:transition-none ${
                    index % 3 === 0
                      ? "bg-brand"
                      : index % 3 === 1
                        ? "bg-brand/70"
                        : "bg-accent/70"
                  }`}
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
