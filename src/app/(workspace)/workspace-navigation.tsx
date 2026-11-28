"use client";

import { cva } from "class-variance-authority";
import Link from "next/link";
import { type RefObject, useEffect, useRef, useState } from "react";
import { WorkspaceIcon } from "../../components/icons/workspace-icon";
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "../../components/ui/popover";
import { RadioGroup, RadioGroupItem } from "../../components/ui/radio-group";
import { cn } from "../../lib/cn";
import {
  agentCutHref,
  creativeDestinations,
  projectDestinations,
} from "./destinations";
import { TopScrollFade } from "./top-scroll-fade";
import { useWorkspaceScroll } from "./use-workspace-scroll";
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
  ...projectDestinations,
  ...creativeDestinations.filter(isUtility),
];

export const sidebarControlVariants = cva(
  "inline-flex size-[var(--workspace-control-size,2rem)] shrink-0 items-center justify-center rounded-[var(--workspace-nav-radius,0.375rem)] text-muted transition-colors duration-120 hover:bg-hover hover:text-ink focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-[var(--workspace-focus-offset,2px)] disabled:pointer-events-none disabled:opacity-50 motion-reduce:transition-none [&_svg]:size-[var(--workspace-icon-size,1rem)] [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        outline: "border border-line bg-panel",
        subtle: "bg-transparent",
      },
    },
    defaultVariants: {
      variant: "subtle",
    },
  },
);

const startActionsVariants = cva(
  "workspace-start-actions grid shrink-0 rounded-[var(--workspace-nav-radius)]",
  {
    variants: {
      presentation: {
        rail: "bg-transparent",
        split: "bg-panel ring-1 ring-line ring-inset",
      },
    },
  },
);

export const navigationItemVariants = cva(
  "workspace-nav-item flex h-[var(--workspace-nav-row-height,2rem)] min-w-0 items-center gap-(--workspace-nav-icon-gap) whitespace-nowrap rounded-[var(--workspace-nav-radius,0.375rem)] px-2 text-sm leading-(--workspace-nav-line-height) transition-colors duration-200 ease-out hover:bg-hover hover:text-ink focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-[var(--workspace-focus-offset,2px)] motion-reduce:transition-none",
  {
    variants: {
      active: {
        true: "bg-active text-ink",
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
      <WorkspaceIcon name={name} />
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
        <h2 className="text-sm leading-5 text-muted">Recents</h2>
        <div className="flex gap-1">
          <button
            aria-label="Start a new chat"
            className={recentAction}
            onClick={onNewChat}
            title="New Chat"
            type="button"
          >
            <WorkspaceIcon name="plus" />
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
              <WorkspaceIcon name="filter" />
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
        <p className="workspace-recent-result px-2 py-2 text-xs text-muted">
          No recent chats
        </p>
      ) : (
        <Link
          className={cn(
            navigationItemVariants(),
            "workspace-recent-result workspace-recent-first text-xs",
          )}
          href={agentCutHref}
          onClick={onNavigate}
        >
          <WorkspaceIcon name="timeline" />
          <span className="min-w-0 truncate">Sample sequence</span>
        </Link>
      )}
      <Link
        className="workspace-recent-result workspace-recent-next inline-flex min-h-8 items-center rounded-control px-2 text-xs text-accent hover:underline"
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

  useEffect(() => {
    if (collapsed) setOpen(false);
  }, [collapsed]);

  function navigate() {
    setOpen(false);
    onNavigate?.();
  }

  return (
    <div
      className={startActionsVariants({
        presentation: collapsed ? "rail" : "split",
      })}
    >
      <button
        aria-label="New Chat"
        className={cn(
          navigationItemVariants(),
          "workspace-start-primary h-(--workspace-control-size) ps-1.5 text-left text-ink",
        )}
        onClick={onNewChat}
        title="New Chat"
        type="button"
      >
        <span className="inline-flex size-5 shrink-0 items-center justify-center rounded-control bg-new-chat-tile text-new-chat-tile-foreground">
          <WorkspaceIcon name="plus" />
        </span>
        <NavigationLabel>New Chat</NavigationLabel>
      </button>
      <div className="workspace-start-secondary min-w-0" inert={collapsed}>
        <Popover onOpenChange={setOpen} open={open && !collapsed}>
          <PopoverTrigger
            aria-label="More start actions"
            className="flex h-full w-full shrink-0 items-center justify-center rounded-e-[var(--workspace-nav-radius)] border-line border-s text-muted transition-colors hover:bg-hover hover:text-ink focus-visible:outline-2 focus-visible:outline-accent focus-visible:-outline-offset-2 data-popup-open:bg-active data-popup-open:text-ink motion-reduce:transition-none"
            title="More start actions"
          >
            <WorkspaceIcon name="chevronDown" />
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
              href={agentCutHref}
              onClick={navigate}
            >
              <WorkspaceIcon name="timeline" />
              Open sample timeline
            </Link>
            <Link
              className={navigationItemVariants()}
              href="/media"
              onClick={navigate}
            >
              <WorkspaceIcon name="media" />
              Browse assets
            </Link>
          </PopoverContent>
        </Popover>
      </div>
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
  const navigation = useRef<HTMLElement>(null);
  useWorkspaceScroll(navigation);

  return (
    <nav
      aria-label="Workspace"
      className="workspace-navigation flex min-w-0 flex-1 flex-col overscroll-contain scroll-pt-6 px-(--workspace-nav-padding) pb-(--workspace-nav-padding)"
      data-presentation={presentation}
      id={id}
      ref={navigation}
    >
      <TopScrollFade surface="sidebar" />
      <div
        className="workspace-sidebar-fold workspace-product-fold"
        inert={collapsed}
      >
        <div className="workspace-sidebar-fold-content">
          <WorkspaceProductSwitcher
            onNavigate={onNavigate}
            pathname={pathname}
          />
        </div>
      </div>
      <WorkspaceStartActions
        collapsed={collapsed}
        container={container}
        onNavigate={onNavigate}
        onNewChat={onNewChat}
      />
      <hr className="mx-2 mt-1 mb-[9px] shrink-0 border-line" />
      <NavigationGroup
        items={primaryDestinations}
        onNavigate={onNavigate}
        pathname={pathname}
        title="Creative"
      />
      <hr className="mx-2 my-1 shrink-0 border-line" />
      <NavigationGroup
        items={workspaceDestinations}
        onNavigate={onNavigate}
        pathname={pathname}
        title="Projects and tools"
      />
      <div
        className="workspace-sidebar-fold workspace-recents-fold"
        inert={collapsed}
      >
        <div className="workspace-sidebar-fold-content">
          <WorkspaceRecents
            container={container}
            onNavigate={onNavigate}
            onNewChat={onNewChat}
          />
        </div>
      </div>
    </nav>
  );
}
