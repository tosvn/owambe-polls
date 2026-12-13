"use client";

import { useState } from "react";

export function CopyButton({ path }: { path: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(
        new URL(path, window.location.origin).toString(),
      );
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <button
      type="button"
      onClick={copyLink}
      className="shrink-0 rounded-lg border border-line bg-surface px-3 py-2 text-sm font-semibold text-foreground transition hover:bg-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
    >
      {status === "copied"
        ? "Copied!"
        : status === "failed"
          ? "Copy failed"
          : "Copy"}
    </button>
  );
}
