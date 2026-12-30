import { cva } from "class-variance-authority";

// Select and DropdownMenu share one look, so a list is a list everywhere.

/** Above dialogs, which sit at 40. */
export const layer = "z-50 outline-none";

export const popup = [
  "flex max-h-(--available-height) max-w-(--available-width) min-w-(--anchor-width) flex-col rounded-2xl border border-border-strong bg-bg-elevated p-1.5 text-text-primary [box-shadow:var(--shadow-lg)] outline-none",
  "origin-(--transform-origin) transition-[opacity,scale] duration-(--duration-fast) ease-standard data-ending-style:scale-97 data-ending-style:opacity-0 data-starting-style:scale-97 data-starting-style:opacity-0",
];

/** The list scrolls inside the popup, so its fade leaves the border alone. */
export const popupList =
  "scroll-fade min-h-0 overflow-y-auto overscroll-contain outline-none";

/** The pointer gets a fill. The arrow keys get a ring as well. */
export const itemVariants = cva(
  "flex min-h-9 cursor-pointer items-center gap-2 rounded-md px-2 text-primary no-underline outline-none select-none data-disabled:cursor-not-allowed data-disabled:text-text-tertiary data-highlighted:bg-bg-hover data-selected:font-medium focus-visible:[box-shadow:inset_0_0_0_2px_var(--color-focus-solid)] pointer-coarse:min-h-11 pointer-coarse:text-title forced-colors:data-highlighted:outline-2",
  {
    variants: {
      variant: {
        default: "text-text-primary",
        destructive: "text-text-danger",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

/** Keeps a list off the screen edges. */
export const COLLISION_PADDING = 12;
