import { cva } from "class-variance-authority";

/** Links use these classes too, so this file loads without React. */
export const buttonVariants = cva(
  [
    "relative inline-flex cursor-pointer items-center justify-center gap-1.5 border",
    "font-medium no-underline",
    "transition-shadow duration-(--duration-fast) ease-standard",
    "active:not-aria-disabled:shadow-[inset_0_0_0_100vmax_var(--color-action-overlay-pressed)]",
    "aria-disabled:cursor-not-allowed aria-disabled:border-border-strong aria-disabled:bg-action-disabled aria-disabled:text-text-tertiary",
    // A finger gets 44 px even when the control looks smaller.
    "pointer-coarse:after:absolute pointer-coarse:after:top-1/2 pointer-coarse:after:left-1/2 pointer-coarse:after:size-full pointer-coarse:after:min-h-11 pointer-coarse:after:min-w-11 pointer-coarse:after:-translate-1/2",
  ],
  {
    variants: {
      variant: {
        ghost:
          "border-transparent text-text-primary data-popup-open:bg-bg-selected aria-pressed:bg-bg-selected forced-colors:aria-pressed:bg-[Highlight] forced-colors:aria-pressed:text-[HighlightText] forced-colors:aria-pressed:forced-color-adjust-none hover:not-aria-disabled:shadow-[inset_0_0_0_100vmax_var(--color-bg-hover)]",
        primary:
          "border-transparent bg-action-primary text-text-on-accent hover:not-aria-disabled:shadow-[inset_0_0_0_100vmax_var(--color-action-overlay-hover)]",
        secondary:
          "border-border-strong bg-action-secondary text-text-primary data-popup-open:bg-bg-selected aria-pressed:bg-bg-selected forced-colors:aria-pressed:bg-[Highlight] forced-colors:aria-pressed:text-[HighlightText] forced-colors:aria-pressed:forced-color-adjust-none hover:not-aria-disabled:shadow-[inset_0_0_0_100vmax_var(--color-bg-hover)]",
        outline:
          "border-control-border-accessible text-text-primary data-popup-open:bg-bg-selected aria-pressed:bg-bg-selected aria-pressed:border-text-primary forced-colors:aria-pressed:bg-[Highlight] forced-colors:aria-pressed:text-[HighlightText] forced-colors:aria-pressed:forced-color-adjust-none hover:not-aria-disabled:shadow-[inset_0_0_0_100vmax_var(--color-bg-hover)]",
        /** Sits against a bordered box, as part of it. */
        attached:
          "border-border-default bg-bg-secondary text-text-primary hover:not-aria-disabled:bg-bg-elevated",
        danger:
          "border-transparent bg-action-danger text-text-on-accent hover:not-aria-disabled:shadow-[inset_0_0_0_100vmax_var(--color-action-danger-overlay-hover)]",
      },
      size: {
        /** 13 px text at 32 high, and 14 px at 40. */
        md: "text-secondary min-h-8 rounded-md px-3",
        lg: "text-primary min-h-10 rounded-xl px-4",
        /** For actions on a page. Larger on tablets and phones. */
        page: "text-secondary min-h-8 rounded-md px-3 max-lg:text-primary max-lg:min-h-10 max-lg:rounded-xl max-lg:px-4",
        icon: "size-8 rounded-md p-0",
        /** An icon among a page's actions. */
        "page-icon":
          "size-8 flex-none rounded-md p-0 max-lg:size-10 max-lg:rounded-xl",
        round: "size-8 flex-none rounded-full p-0",
        pill: "text-secondary min-h-8 rounded-full ps-2.5 pe-3",
        /** For a whole question, which can take two lines. */
        wrap: "text-primary min-h-8 justify-start rounded-xl px-3 py-1.5 text-start",
        /** As tall as the header's other links, and an icon among its icons
         * where they have no labels either. */
        header:
          "text-primary min-h-10 rounded-md px-3 max-lg:size-8 max-lg:min-h-8 max-lg:px-0",
        // Ends the "On this page" bar.
        attached:
          "-ms-px min-h-[calc(var(--size-touch-target)+2px)] w-11 rounded-e-lg border-control-border-accessible bg-transparent",
        // The two halves of a split button.
        "split-start": "text-primary min-h-10 rounded-s-xl px-3",
        "split-end": "text-primary -ms-px min-h-10 rounded-e-xl px-3",
      },
    },
    defaultVariants: { variant: "ghost", size: "md" },
  },
);
