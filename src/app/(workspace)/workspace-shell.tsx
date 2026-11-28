"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { type ReactNode, useEffect, useState } from "react";
import { readTheme, setDocumentTheme, themeKey, themeOptions } from "../theme";

import { creativeDestinations, projectDestinations } from "./destinations";
import { SidebarIcon } from "./sidebar-icon";

const navigationGroups = [
  { title: "Creative", items: creativeDestinations },
  { title: "Project", items: projectDestinations },
];

export function WorkspaceShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [theme, setTheme] = useState<(typeof themeOptions)[number]>("system");
  const [expanded, setExpanded] = useState(true);

  useEffect(() => {
    try {
      setTheme(readTheme(localStorage.getItem(themeKey)));
    } catch {
      return;
    }
  }, []);

  return (
    <div className="min-h-svh lg:flex">
      <aside
        aria-label="Workspace"
        className={`border-b border-line bg-panel lg:sticky lg:top-0 lg:flex lg:h-svh lg:shrink-0 lg:flex-col lg:self-start lg:border-r lg:border-b-0 ${expanded ? "lg:w-48" : "lg:w-24"}`}
      >
        <div
          className={`flex min-h-14 items-center justify-between gap-2 px-4 lg:px-3 ${expanded ? "" : "lg:flex-col lg:items-start lg:justify-center lg:py-3"}`}
        >
          <Link className="text-base font-bold tracking-tight" href="/">
            Cutroom
          </Link>
          <button
            aria-controls="workspace-navigation"
            aria-expanded={expanded}
            className="hidden rounded-control border border-line px-2 py-1 text-xs text-muted hover:bg-hover lg:inline-flex"
            onClick={() => setExpanded(!expanded)}
            type="button"
          >
            {expanded ? "Hide menu" : "Show menu"}
          </button>
        </div>
        <nav
          aria-label="Workspace"
          className={`flex flex-col gap-2 px-3 pb-3 lg:gap-5 ${expanded ? "" : "lg:hidden"}`}
          id="workspace-navigation"
        >
          {navigationGroups.map((group) => (
            <div className="flex min-w-0 flex-col gap-1" key={group.title}>
              <p className="hidden px-3 py-1 text-xs font-medium text-muted lg:block">
                {group.title}
              </p>
              <ul className="flex gap-1 overflow-x-auto lg:flex-col">
                {group.items.map(({ href, title, icon }) => (
                  <li key={href}>
                    <Link
                      aria-current={pathname === href ? "page" : undefined}
                      className="flex items-center gap-2.5 whitespace-nowrap rounded-control px-3 py-2 text-sm text-muted hover:bg-hover hover:text-ink aria-[current=page]:bg-active aria-[current=page]:font-semibold aria-[current=page]:text-ink"
                      href={href}
                    >
                      <SidebarIcon name={icon} />
                      {title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </aside>

      <div className="min-w-0 flex-1">
        <div className="flex min-h-14 items-center justify-between gap-4 border-b border-line px-4 sm:px-6 lg:px-8">
          <span className="truncate text-xs font-medium text-muted">
            Editing workspace
          </span>
          <label className="flex shrink-0 items-center gap-2 text-xs text-muted">
            Appearance
            <select
              className="rounded-control border border-line bg-panel px-2 py-1.5 text-ink"
              onChange={(event) => {
                const next = readTheme(event.currentTarget.value);
                setTheme(next);
                setDocumentTheme(next);
                try {
                  localStorage.setItem(themeKey, next);
                } catch {
                  return;
                }
              }}
              value={theme}
            >
              {themeOptions.map((option) => (
                <option key={option} value={option}>
                  {option[0].toUpperCase() + option.slice(1)}
                </option>
              ))}
            </select>
          </label>
        </div>
        <main id="workspace-content">{children}</main>
      </div>
    </div>
  );
}
