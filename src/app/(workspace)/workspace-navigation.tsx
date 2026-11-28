"use client";

import { cva } from "class-variance-authority";
import Link from "next/link";
import { type RefObject, useState } from "react";
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "../../components/ui/popover";
import { RadioGroup, RadioGroupItem } from "../../components/ui/radio-group";
import { cn } from "../../lib/cn";
import { creativeDestinations, projectDestinations } from "./destinations";
import { SidebarIcon } from "./sidebar-icon";
import { TopScrollFade } from "./top-scroll-fade";
import { WorkspaceProductSwitcher } from "./workspace-product-switcher";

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
  collapsed?: boolean;
  container?: RefObject<HTMLDialogElement | null>;
};

function isUtility(destination: Destination) {
  return destination.href === "/brand-kits" || destination.href === "/more";
}

const primaryDestinations = creativeDestinations.filter(
  (destination) => !isUtility(destination),
);
const workspaceDestinations = [
  ...projectDestinations.filter(({ href }) => href !== "/timeline"),
  ...creativeDestinations.filter(isUtility),
];
const editorDestinations = projectDestinations.filter(
  ({ href }) => href === "/timeline",
);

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

export const navigationItemVariants = cva(
  "workspace-nav-item flex h-[var(--workspace-nav-row-height,2rem)] min-w-0 items-center gap-(--workspace-nav-icon-gap) whitespace-nowrap rounded-[var(--workspace-nav-radius,0.375rem)] px-2 text-sm transition-colors duration-200 ease-out hover:bg-hover hover:text-ink focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-[var(--workspace-focus-offset,2px)] motion-reduce:transition-none",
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
    <section aria-label={title} className="min-w-0 shrink-0">
      <ul className="flex min-w-0 flex-col gap-(--workspace-nav-row-gap)">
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

function WorkspaceRecents({
  container,
  onNavigate,
  onNewChat,
}: {
  container?: RefObject<HTMLDialogElement | null>;
  onNavigate?: () => void;
  onNewChat: () => void;
}) {
  const [filter, setFilter] = useState("all");
  const recentAction = cn(
    sidebarControlVariants({ variant: "subtle" }),
    "size-7",
  );

  return (
    <section
      aria-label="Recents"
      className="mt-2 shrink-0 border-line border-t pt-2"
    >
      <div className="flex items-center justify-between gap-2 px-2">
        <h2 className="text-xs font-medium text-muted">Recents</h2>
        <div className="flex gap-1">
          <button
            aria-label="Start a new chat"
            className={recentAction}
            onClick={onNewChat}
            title="New Chat"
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
              <path d="M10 4v12M4 10h12" />
            </svg>
          </button>
          <Popover>
            <PopoverTrigger
              aria-label="Filter recents"
              className={cn(
                recentAction,
                filter === "chats" && "bg-active text-accent",
              )}
              title="Filter recents"
            >
              <svg
                aria-hidden="true"
                className="workspace-icon"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                viewBox="0 0 20 20"
              >
                <path d="M3 5h14M6 10h8m-6 5h4" />
              </svg>
            </PopoverTrigger>
            <PopoverContent align="end" container={container}>
              <PopoverTitle className="mb-2 px-2 font-medium">
                Filter recents
              </PopoverTitle>
              <RadioGroup
                aria-label="Recent item type"
                onValueChange={setFilter}
                value={filter}
              >
                <RadioGroupItem value="all">All items</RadioGroupItem>
                <RadioGroupItem value="chats">Chats only</RadioGroupItem>
              </RadioGroup>
            </PopoverContent>
          </Popover>
        </div>
      </div>
      {filter === "chats" ? (
        <p className="px-2 py-2 text-xs text-muted">No recent chats</p>
      ) : (
        <Link
          className={cn(navigationItemVariants(), "text-xs")}
          href="/timeline"
          onClick={onNavigate}
        >
          <NavigationIcon name="timeline" />
          <span className="min-w-0 truncate">Sample sequence</span>
        </Link>
      )}
      <Link
        className="inline-flex min-h-8 items-center rounded-control px-2 text-xs text-accent hover:underline"
        href="/projects"
        onClick={onNavigate}
      >
        View all
      </Link>
    </section>
  );
}

function WorkspaceStartActions({
  collapsed,
  container,
  onNavigate,
  onNewChat,
}: Pick<WorkspaceNavigationProps, "container" | "onNavigate" | "onNewChat"> & {
  collapsed: boolean;
}) {
  const [open, setOpen] = useState(false);

  function navigate() {
    setOpen(false);
    onNavigate?.();
  }

  return (
    <div className="mt-1 mb-4 flex shrink-0 rounded-[var(--workspace-nav-radius)] bg-panel ring-1 ring-line ring-inset">
      <button
        aria-label="New Chat"
        className={cn(
          navigationItemVariants(),
          "flex-1 ps-1.5 text-left font-medium text-ink",
          !collapsed && "rounded-e-none",
        )}
        onClick={onNewChat}
        title="New Chat"
        type="button"
      >
        <span className="inline-flex size-5 shrink-0 items-center justify-center rounded-control bg-primary text-primary-foreground">
          <svg
            aria-hidden="true"
            className="workspace-icon"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            viewBox="0 0 20 20"
          >
            <path d="M10 4v12M4 10h12" />
          </svg>
        </span>
        <NavigationLabel>New Chat</NavigationLabel>
      </button>
      {!collapsed && (
        <Popover onOpenChange={setOpen} open={open}>
          <PopoverTrigger
            aria-label="More start actions"
            className="flex w-8 shrink-0 items-center justify-center rounded-e-[var(--workspace-nav-radius)] border-line border-s text-muted transition-colors hover:bg-hover hover:text-ink focus-visible:outline-2 focus-visible:outline-accent focus-visible:-outline-offset-2 data-popup-open:bg-active data-popup-open:text-ink motion-reduce:transition-none"
            title="More start actions"
          >
            <svg
              aria-hidden="true"
              className="workspace-icon"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              viewBox="0 0 20 20"
            >
              <path d="m6 8 4 4 4-4" />
            </svg>
          </PopoverTrigger>
          <PopoverContent
            align="end"
            className="w-48 p-1.5"
            container={container}
          >
            <PopoverTitle className="px-2 py-1 text-xs font-medium text-muted">
              Start actions
            </PopoverTitle>
            <Link
              className={navigationItemVariants()}
              href="/timeline"
              onClick={navigate}
            >
              <SidebarIcon name="timeline" />
              Open sample timeline
            </Link>
            <Link
              className={navigationItemVariants()}
              href="/media"
              onClick={navigate}
            >
              <SidebarIcon name="media" />
              Browse assets
            </Link>
          </PopoverContent>
        </Popover>
      )}
    </div>
  );
}

export function WorkspaceNavigation({
  collapsed = false,
  container,
  id,
  pathname,
  presentation = "sidebar",
  onNavigate,
  onNewChat,
}: WorkspaceNavigationProps) {
  return (
    <nav
      aria-label="Workspace"
      className="workspace-navigation flex min-w-0 flex-1 flex-col overscroll-contain scroll-pt-6 px-(--workspace-nav-padding) pb-(--workspace-nav-padding)"
      data-presentation={presentation}
      id={id}
    >
      <TopScrollFade surface="sidebar" />
      {!collapsed && (
        <WorkspaceProductSwitcher onNavigate={onNavigate} pathname={pathname} />
      )}
      <WorkspaceStartActions
        collapsed={collapsed}
        container={container}
        onNavigate={onNavigate}
        onNewChat={onNewChat}
      />
      <NavigationGroup
        items={primaryDestinations}
        onNavigate={onNavigate}
        pathname={pathname}
        title="Creative"
      />
      <hr className="mx-2 my-2 shrink-0 border-line" />
      <NavigationGroup
        items={workspaceDestinations}
        onNavigate={onNavigate}
        pathname={pathname}
        title="Projects and tools"
      />
      <hr className="mx-2 my-2 shrink-0 border-line" />
      <NavigationGroup
        items={editorDestinations}
        onNavigate={onNavigate}
        pathname={pathname}
        title="Editor"
      />
      {!collapsed && (
        <WorkspaceRecents
          container={container}
          onNavigate={onNavigate}
          onNewChat={onNewChat}
        />
      )}
    </nav>
  );
}
