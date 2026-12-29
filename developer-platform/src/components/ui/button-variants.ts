import { cva } from "class-variance-authority";

/** Links use these classes too, so this file loads without React. */
export const buttonVariants = cva(
  [
    "relative inline-flex cursor-pointer items-center justify-center gap-1.5 border",
    "text-primary font-medium no-underline",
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
          "border-transparent text-text-primary aria-pressed:bg-bg-selected hover:not-aria-disabled:shadow-[inset_0_0_0_100vmax_var(--color-bg-hover)]",
        primary:
          "border-transparent bg-action-primary text-text-on-accent hover:not-aria-disabled:shadow-[inset_0_0_0_100vmax_var(--color-action-overlay-hover)]",
        secondary:
          "border-control-border-accessible bg-action-secondary text-text-primary aria-pressed:bg-bg-selected hover:not-aria-disabled:shadow-[inset_0_0_0_100vmax_var(--color-bg-hover)]",
        /** Sits against a bordered box, as part of it. */
        attached:
          "border-border-default bg-bg-secondary text-text-primary hover:not-aria-disabled:bg-bg-elevated",
        danger:
          "border-transparent bg-action-danger text-text-on-accent hover:not-aria-disabled:shadow-[inset_0_0_0_100vmax_var(--color-action-danger-overlay-hover)]",
      },
      size: {
        md: "min-h-8 rounded-md px-3",
        lg: "min-h-10 rounded-xl px-4",
        icon: "size-8 rounded-md p-0",
        // Ends the "On this page" bar.
        attached:
          "-ms-px min-h-[calc(var(--size-touch-target)+2px)] w-11 rounded-e-lg",
        // The two halves of a split button.
        "split-start": "min-h-10 rounded-s-md px-3",
        "split-end": "-ms-px min-h-10 rounded-e-md px-3",
      },
    },
    defaultVariants: { variant: "ghost", size: "md" },
  },
);
