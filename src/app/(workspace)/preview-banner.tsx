"use client";

import Link from "next/link";
import { useState } from "react";

export function PreviewBanner() {
  const [visible, setVisible] = useState(true);
  if (!visible) {
    return null;
  }

  return (
    <section
      aria-label="Cyber Week preview"
      className="relative flex min-h-11 shrink-0 items-center justify-between gap-2 border-b border-shell-edge bg-preview-banner px-3 py-1.5 sm:px-4"
    >
      <div className="flex min-w-0 flex-1 flex-wrap items-center justify-center gap-x-3 gap-y-1">
        <p className="text-xs font-semibold sm:text-sm">Cyber Week preview</p>
        <Link
          className="rounded-control px-2 py-1 text-xs font-medium text-accent hover:bg-hover sm:text-sm"
          href="/timeline"
        >
          Open timeline
        </Link>
      </div>
      <button
        aria-label="Dismiss Cyber Week preview"
        className="inline-flex size-8 shrink-0 items-center justify-center rounded-control text-muted hover:bg-hover hover:text-ink"
        onClick={() => setVisible(false)}
        type="button"
      >
        <svg
          aria-hidden="true"
          className="workspace-icon"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          viewBox="0 0 20 20"
        >
          <path d="m5 5 10 10M15 5 5 15" />
        </svg>
      </button>
    </section>
  );
}
