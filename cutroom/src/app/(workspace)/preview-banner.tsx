"use client";

import Link from "next/link";
import { useState } from "react";
import { WorkspaceIcon } from "../../components/icons/workspace-icon";
import { agentCutHref } from "./destinations";

export function PreviewBanner() {
  const [visible, setVisible] = useState(true);
  if (!visible) {
    return null;
  }

  return (
    <section
      aria-label="Cyber Week preview"
      className="grid min-h-11 shrink-0 grid-cols-[2rem_minmax(0,1fr)_2rem] items-center gap-x-2 border-b border-shell-edge bg-preview-banner px-3 py-2 sm:px-4 sm:py-1"
    >
      <div className="col-start-2 flex min-w-0 flex-col items-center justify-center gap-x-3 gap-y-1.5 text-center sm:flex-row">
        <p className="text-balance text-xs font-normal sm:text-base">
          Cyber Week preview: Try{" "}
          <span className="whitespace-nowrap">frame-by-frame</span> editing in
          Agent.
        </p>
        <Link
          className="inline-flex min-h-7 shrink-0 items-center whitespace-nowrap rounded-control bg-active px-2.5 py-1 text-xs font-medium text-ink hover:bg-hover sm:min-h-8 sm:text-sm"
          href={agentCutHref}
        >
          Open sample timeline
        </Link>
      </div>
      <button
        aria-label="Dismiss Cyber Week preview"
        className="inline-flex size-8 shrink-0 items-center justify-center rounded-control text-muted hover:bg-hover hover:text-ink"
        onClick={() => setVisible(false)}
        type="button"
      >
        <WorkspaceIcon name="close" />
      </button>
    </section>
  );
}
