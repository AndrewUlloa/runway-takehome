"use client";

import Link from "next/link";
import type { ReactNode, RefObject } from "react";
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "../../components/ui/popover";
import { cn } from "../../lib/cn";
import { SidebarIcon } from "./sidebar-icon";
import { navigationItemVariants } from "./workspace-navigation";

type FooterPortal = RefObject<HTMLDialogElement | null>;

function WorkspaceAvatar({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex size-(--workspace-icon-size) shrink-0 items-center justify-center rounded-control bg-active text-[0.625rem] font-semibold text-accent",
        className,
      )}
    >
      C
    </span>
  );
}

function FooterDisclosure({
  name,
  icon,
  label,
  detail,
  children,
  collapsed,
  container,
}: {
  name: string;
  icon: ReactNode;
  label: string;
  detail?: string;
  children?: ReactNode;
  collapsed: boolean;
  container?: FooterPortal;
}) {
  return (
    <Popover>
      <PopoverTrigger
        aria-label={name}
        className={cn(
          navigationItemVariants(),
          "w-full text-left text-ink",
          detail
            ? "h-12 hover:bg-hover"
            : "h-11 bg-panel ring-1 ring-line ring-inset",
        )}
        title={name}
        type="button"
      >
        {icon}
        <span aria-hidden="true" className="workspace-nav-label min-w-0 flex-1">
          <span className="block truncate font-medium">{label}</span>
          {detail && (
            <span className="block truncate text-xs text-muted">{detail}</span>
          )}
        </span>
        <span
          aria-hidden="true"
          className={cn(
            "workspace-nav-label inline-flex shrink-0 items-center justify-center text-muted",
            detail ? "size-4" : "size-7",
          )}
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
            <path d="m6 12 4-4 4 4" />
          </svg>
        </span>
      </PopoverTrigger>
      <PopoverContent
        align={collapsed ? "end" : "start"}
        className={collapsed ? "w-60" : "w-(--anchor-width)"}
        container={container}
        side={collapsed ? "right" : "top"}
      >
        <div className="flex items-center gap-2.5">
          {detail && <WorkspaceAvatar className="size-8 text-sm" />}
          <div className="min-w-0">
            <PopoverTitle className="font-semibold">{label}</PopoverTitle>
            <PopoverDescription className="text-xs leading-relaxed text-muted">
              {detail ?? "Referral rewards are simulated in this demo."}
            </PopoverDescription>
          </div>
        </div>
        {children}
        <PopoverClose className="mt-3 min-h-8 rounded-control border border-line px-2 text-xs hover:bg-hover">
          Close
        </PopoverClose>
      </PopoverContent>
    </Popover>
  );
}

export function WorkspaceSidebarFooter({
  appearance,
  collapsed = false,
  container,
  onNavigate,
}: {
  appearance: ReactNode;
  onNavigate?: () => void;
  collapsed?: boolean;
  container?: FooterPortal;
}) {
  return (
    <section
      aria-label="Workspace account"
      className="flex shrink-0 flex-col gap-(--workspace-footer-gap) px-(--workspace-nav-padding) pt-2 pb-(--workspace-nav-padding)"
    >
      <FooterDisclosure
        collapsed={collapsed}
        container={container}
        name="Referral credits"
        label="Referral credits"
        icon={
          <svg
            aria-hidden="true"
            className="workspace-icon shrink-0 text-accent"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            viewBox="0 0 20 20"
          >
            <path d="M3 7h14v4H3z M4.5 11v6h11v-6M10 7v10m0-10H7a2 2 0 1 1 2-2l1 2Zm0 0h3a2 2 0 1 0-2-2l-1 2Z" />
          </svg>
        }
      />
      <FooterDisclosure
        collapsed={collapsed}
        container={container}
        name="Workspace profile"
        label="Cutroom"
        detail="Personal · Demo"
        icon={<WorkspaceAvatar />}
      >
        <div className="mt-3 grid gap-0.5 border-line border-t pt-2">
          {(
            [
              { href: "/projects", icon: "projects", label: "Open projects" },
              { href: "/media", icon: "media", label: "Open assets" },
            ] as const
          ).map(({ href, icon, label }) => (
            <PopoverClose
              key={href}
              nativeButton={false}
              render={
                <Link
                  className="flex min-h-8 items-center gap-2 rounded-control px-2 text-xs text-ink hover:bg-hover"
                  href={href}
                  onClick={onNavigate}
                  role="link"
                />
              }
            >
              <SidebarIcon name={icon} />
              {label}
            </PopoverClose>
          ))}
        </div>
        <div className="mt-2 border-line border-t px-2 pt-2">
          <p className="text-xs font-medium">Demo plan</p>
          <p className="mt-1 text-xs leading-relaxed text-muted">
            Referral credits are simulated.
          </p>
        </div>
        <div className="mt-3 border-line border-t pt-2">
          <p className="mb-1 px-2 text-xs font-medium">Theme</p>
          {appearance}
        </div>
      </FooterDisclosure>
    </section>
  );
}
