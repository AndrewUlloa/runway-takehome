"use client";

import { cva } from "class-variance-authority";
import type { ReactNode } from "react";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "../../components/ui/popover";

const homeAction = cva(
  "inline-flex h-9 shrink-0 items-center justify-center rounded-control text-xs font-medium transition-colors hover:bg-hover focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2 motion-reduce:transition-none",
  {
    variants: {
      appearance: {
        outline: "border border-line px-2.5",
        filled: "bg-active px-2.5 text-accent",
        icon: "w-9 text-muted hover:text-ink data-popup-open:bg-active",
      },
    },
  },
);

export function HomeActions({ appearance }: { appearance: ReactNode }) {
  return (
    <fieldset
      aria-label="Workspace actions"
      className="ml-auto flex shrink-0 items-center gap-1.5"
    >
      <Popover>
        <PopoverTrigger className={homeAction({ appearance: "outline" })}>
          500 credits
        </PopoverTrigger>
        <PopoverContent align="end">
          <PopoverTitle className="mb-1 font-medium">Demo credits</PopoverTitle>
          <PopoverDescription className="text-muted">
            This is a sample balance for the local prototype.
          </PopoverDescription>
        </PopoverContent>
      </Popover>
      <a
        className={homeAction({ appearance: "filled" })}
        href="https://runway.com/pricing"
      >
        Upgrade
      </a>
      <Popover>
        <PopoverTrigger
          aria-label="Help"
          className={homeAction({ appearance: "icon" })}
        >
          <svg
            aria-hidden="true"
            className="workspace-icon"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            viewBox="0 0 20 20"
          >
            <circle cx="10" cy="10" r="7" />
            <path d="M8 7.5a2 2 0 1 1 3.2 1.6c-.8.6-1.2.9-1.2 1.9m0 2h.01" />
          </svg>
        </PopoverTrigger>
        <PopoverContent align="end">
          <PopoverTitle className="sr-only">Help</PopoverTitle>
          <a
            className="text-accent underline"
            href="https://help.runwayml.com/"
          >
            Runway Help Center
          </a>
        </PopoverContent>
      </Popover>
      <Popover>
        <PopoverTrigger
          aria-label="More options"
          className={homeAction({ appearance: "icon" })}
        >
          <svg
            aria-hidden="true"
            className="workspace-icon"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <circle cx="4" cy="10" r="1.25" />
            <circle cx="10" cy="10" r="1.25" />
            <circle cx="16" cy="10" r="1.25" />
          </svg>
        </PopoverTrigger>
        <PopoverContent align="end">
          <PopoverTitle className="mb-2 px-2 font-medium">
            Appearance
          </PopoverTitle>
          {appearance}
        </PopoverContent>
      </Popover>
    </fieldset>
  );
}
