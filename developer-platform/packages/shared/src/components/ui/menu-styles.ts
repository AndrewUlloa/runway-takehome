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
  "flex min-h-9 cursor-pointer items-center gap-2 rounded-md px-2 text-primary no-underline outline-none select-none data-disabled:cursor-not-allowed data-disabled:text-text-tertiary data-highlighted:bg-bg-hover data-selected:font-medium focus-visible:[box-shadow:inset_0_0_0_2px_var(--color-focus-solid)] pointer-coarse:min-h-11 pointer-coarse:text-title forced-colors:data-highlighted:outline-2 forced-colors:data-highlighted:outline-solid",
  {
    variants: {
      variant: {
        default: "text-text-primary",
        destructive: "text-text-danger",
      },
      /** The focus ring stays in the search field, so the current item also
       * gets a bar. The fill alone is too faint to see. */
      search: {
        true: "relative before:absolute before:top-1/2 before:inset-s-0 before:h-5 before:w-0.5 before:-translate-y-1/2 before:rounded-full data-highlighted:before:bg-text-primary data-highlighted:before:content-['']",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

/** Keeps a list off the screen edges. */
export const COLLISION_PADDING = 12;

/** On phones a popup becomes a sheet at the bottom of the screen. The library
 * places the popup with inline styles, so these have to win. */
export const sheetLayer =
  "max-sm:fixed! max-sm:inset-x-0! max-sm:top-auto! max-sm:bottom-0! max-sm:w-full! max-sm:transform-none!";
export const sheetPopup =
  "max-sm:max-h-[calc(100dvh-48px)]! max-sm:w-full! max-sm:max-w-none! max-sm:rounded-b-none! max-sm:border-x-0! max-sm:border-b-0! max-sm:pb-[max(16px,env(safe-area-inset-bottom))]!";
export const sheetBackdrop = "fixed inset-0 z-50 bg-bg-scrim sm:hidden";
