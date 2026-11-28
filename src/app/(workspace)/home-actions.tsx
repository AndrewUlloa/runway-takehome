"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";

const panels = {
  credits: "Demo credits",
  help: "Help",
  more: "More options",
} as const;

type Panel = keyof typeof panels;

const actionClass =
  "inline-flex h-9 shrink-0 items-center justify-center rounded-control border border-line px-2.5 text-xs font-medium hover:bg-hover";

export function HomeActions({ appearance }: { appearance: ReactNode }) {
  const [panel, setPanel] = useState<Panel | null>(null);
  const actionsRef = useRef<HTMLFieldSetElement>(null);

  useEffect(() => {
    const actions = actionsRef.current;
    if (!panel || !actions) {
      return;
    }

    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !actions.contains(event.target)) {
        setPanel(null);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !event.defaultPrevented) {
        actions
          .querySelector<HTMLButtonElement>('[aria-expanded="true"]')
          ?.focus();
        setPanel(null);
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [panel]);

  return (
    <fieldset
      aria-label="Workspace actions"
      className="relative ml-auto flex shrink-0 items-center gap-1.5"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setPanel(null);
        }
      }}
      ref={actionsRef}
    >
      <button
        aria-controls="home-credits"
        aria-expanded={panel === "credits"}
        className={actionClass}
        onClick={() => setPanel(panel === "credits" ? null : "credits")}
        type="button"
      >
        500 credits
      </button>
      <a
        className={`${actionClass} bg-active text-accent`}
        href="https://runway.com/pricing"
      >
        Upgrade
      </a>
      <button
        aria-controls="home-help"
        aria-expanded={panel === "help"}
        aria-label="Help"
        className={`${actionClass} w-9 px-0`}
        onClick={() => setPanel(panel === "help" ? null : "help")}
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
          <circle cx="10" cy="10" r="7" />
          <path d="M8 7.5a2 2 0 1 1 3.2 1.6c-.8.6-1.2.9-1.2 1.9m0 2h.01" />
        </svg>
      </button>
      <button
        aria-controls="home-more"
        aria-expanded={panel === "more"}
        aria-label="More options"
        className={`${actionClass} w-9 px-0`}
        onClick={() => setPanel(panel === "more" ? null : "more")}
        type="button"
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
      </button>
      {(["credits", "help", "more"] as const).map((item) => (
        <section
          aria-label={panels[item]}
          className="absolute end-0 top-full z-10 mt-2 w-56 rounded-lg border border-shell-edge bg-panel p-3 text-sm shadow-shell"
          hidden={panel !== item}
          id={`home-${item}`}
          key={item}
        >
          {item === "credits" && (
            <p className="text-muted">
              This is a sample balance for the local prototype.
            </p>
          )}
          {item === "help" && (
            <a
              className="text-accent underline"
              href="https://help.runwayml.com/"
            >
              Runway Help Center
            </a>
          )}
          {item === "more" && appearance}
        </section>
      ))}
    </fieldset>
  );
}
