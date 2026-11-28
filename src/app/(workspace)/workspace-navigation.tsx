"use client";

import { cva } from "class-variance-authority";
import Link from "next/link";
import { cn } from "../../lib/cn";
import { creativeDestinations, projectDestinations } from "./destinations";
import { SidebarIcon } from "./sidebar-icon";

type Destination =
  | (typeof creativeDestinations)[number]
  | (typeof projectDestinations)[number];

type NavigationPresentation = "sidebar" | "drawer";

type WorkspaceNavigationProps = {
  id?: string;
  pathname: string;
  presentation?: NavigationPresentation;
  onNavigate?: () => void;
  onNewChat: () => void;
};

const navigationGroups = [
  { title: "Creative", items: creativeDestinations },
  { title: "Project", items: projectDestinations },
] as const;

export const sidebarControlVariants = cva(
  "inline-flex size-[var(--workspace-control-size,2rem)] shrink-0 items-center justify-center rounded-[var(--workspace-nav-radius,0.375rem)] border text-muted transition-colors duration-120 hover:bg-hover hover:text-ink focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-[var(--workspace-focus-offset,2px)] disabled:pointer-events-none disabled:opacity-50 motion-reduce:transition-none [&_svg]:size-[var(--workspace-icon-size,1rem)] [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        outline: "border-line bg-panel",
        subtle: "border-transparent bg-transparent",
      },
    },
    defaultVariants: {
      variant: "outline",
    },
  },
);

const navigationItemVariants = cva(
  "workspace-nav-item flex h-[var(--workspace-nav-row-height,2rem)] min-w-0 items-center gap-[var(--workspace-nav-gap,0.625rem)] whitespace-nowrap rounded-[var(--workspace-nav-radius,0.375rem)] px-2 text-sm transition-colors duration-200 ease-out hover:bg-hover hover:text-ink focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-[var(--workspace-focus-offset,2px)] motion-reduce:transition-none",
  {
    variants: {
      active: {
        true: "bg-active font-semibold text-ink",
        false: "text-muted",
      },
    },
    defaultVariants: {
      active: false,
    },
  },
);

function NavigationIcon({ name }: { name: Destination["icon"] }) {
  return (
    <span className="workspace-nav-icon inline-flex size-[var(--workspace-icon-size,1rem)] shrink-0 items-center justify-center [&_svg]:size-full">
      <SidebarIcon name={name} />
    </span>
  );
}

function NavigationLabel({ children }: { children: string }) {
  return (
    <span
      aria-hidden="true"
      className="workspace-nav-label min-w-0 overflow-hidden whitespace-nowrap"
    >
      {children}
    </span>
  );
}

function NavigationRow({
  destination,
  pathname,
  onNavigate,
}: {
  destination: Destination;
  pathname: string;
  onNavigate?: () => void;
}) {
  const active = pathname === destination.href;

  return (
    <li className="min-w-0">
      <Link
        aria-current={active ? "page" : undefined}
        aria-label={destination.title}
        className={cn(navigationItemVariants({ active }))}
        href={destination.href}
        onClick={onNavigate}
        title={destination.title}
      >
        <NavigationIcon name={destination.icon} />
        <NavigationLabel>{destination.title}</NavigationLabel>
      </Link>
    </li>
  );
}

function NavigationGroup({
  title,
  items,
  pathname,
  onNavigate,
}: {
  title: string;
  items: readonly Destination[];
  pathname: string;
  onNavigate?: () => void;
}) {
  return (
    <section aria-label={title} className="flex min-w-0 flex-col gap-1">
      <p
        aria-hidden="true"
        className="workspace-nav-label overflow-hidden whitespace-nowrap px-2 py-1 text-xs font-medium text-muted"
      >
        {title}
      </p>
      <ul className="flex min-w-0 flex-col gap-[var(--workspace-nav-gap,0.25rem)]">
        {items.map((destination) => (
          <NavigationRow
            destination={destination}
            key={destination.href}
            onNavigate={onNavigate}
            pathname={pathname}
          />
        ))}
      </ul>
    </section>
  );
}

export function WorkspaceNavigation({
  id,
  pathname,
  presentation = "sidebar",
  onNavigate,
  onNewChat,
}: WorkspaceNavigationProps) {
  return (
    <nav
      aria-label="Workspace"
      className="workspace-navigation flex min-w-0 flex-col gap-5 px-[var(--workspace-nav-padding,0.5rem)] pb-[var(--workspace-nav-padding,0.5rem)]"
      data-presentation={presentation}
      id={id}
    >
      <button
        aria-label="New Chat"
        className={cn(
          navigationItemVariants(),
          "w-full border border-line bg-panel text-left font-medium text-ink",
        )}
        onClick={onNewChat}
        title="New Chat"
        type="button"
      >
        <svg
          aria-hidden="true"
          className="workspace-icon shrink-0 text-accent"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          viewBox="0 0 20 20"
        >
          <path d="M10 4v12M4 10h12" />
        </svg>
        <span className="workspace-nav-label">New Chat</span>
      </button>
      {navigationGroups.map((group) => (
        <NavigationGroup
          items={group.items}
          key={group.title}
          onNavigate={onNavigate}
          pathname={pathname}
          title={group.title}
        />
      ))}
    </nav>
  );
}
