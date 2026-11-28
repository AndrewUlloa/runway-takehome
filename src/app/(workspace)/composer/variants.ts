import { cva } from "class-variance-authority";

export const composerButton = cva(
  "inline-flex min-h-9 shrink-0 items-center justify-center gap-2 rounded-control border px-3 text-xs font-medium transition-colors duration-120 focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-40 motion-reduce:transition-none",
  {
    variants: {
      intent: {
        quiet: "border-transparent text-muted hover:bg-hover hover:text-ink",
        outline: "border-line bg-panel text-ink hover:bg-hover",
        accent: "border-line bg-active text-accent hover:brightness-95",
      },
      icon: { true: "w-9 px-0" },
    },
    defaultVariants: { intent: "quiet" },
  },
);
