"use client";

import { Menu } from "@base-ui/react/menu";
import { cva } from "class-variance-authority";
import { WorkspaceIcon } from "../../components/icons/workspace-icon";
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

const resourceRows = [
  {
    label: "Changelog",
    href: "https://runway.com/changelog",
    icon: "announcement",
  },
  {
    label: "System Status",
    href: "https://status.runwayml.com/",
    icon: "status",
  },
] as const;

export function HomeActions() {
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
          <WorkspaceIcon name="help" />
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
      <Menu.Root modal={false}>
        <Menu.Trigger
          aria-label="More options"
          className={homeAction({ appearance: "icon" })}
        >
          <WorkspaceIcon name="more" />
        </Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner align="end" className="z-50" sideOffset={8}>
            <Menu.Popup
              aria-label="More options"
              className="min-w-44 max-w-(--available-width) origin-(--transform-origin) rounded-lg border border-shell-edge bg-panel p-1 text-ink shadow-shell outline-none transition-[opacity,scale] duration-150 ease-editor data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0 motion-reduce:transition-none"
            >
              {resourceRows.map(({ label, href, icon }) => (
                <Menu.LinkItem
                  className="flex min-h-9 cursor-pointer items-center gap-2 rounded-control px-2 text-sm outline-none data-highlighted:bg-hover"
                  href={href}
                  key={href}
                >
                  <WorkspaceIcon className="text-muted" name={icon} />
                  {label}
                </Menu.LinkItem>
              ))}
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    </fieldset>
  );
}
