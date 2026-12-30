import { Switch as Base } from "@base-ui/react/switch";
import type { ComponentProps } from "react";

export const Switch = (
  props: Omit<ComponentProps<typeof Base.Root>, "className" | "children">,
) => (
  <Base.Root
    className="relative mt-[3px] flex h-4 w-7 flex-none cursor-pointer items-center rounded-full border border-transparent bg-[color-mix(in_srgb,var(--color-control-border-accessible),black_8%)] p-px transition-colors duration-(--duration-fast) after:absolute after:-inset-x-2 after:-inset-y-3.5 data-checked:bg-action-primary data-readonly:cursor-not-allowed forced-colors:data-checked:bg-[Highlight]"
    data-slot="switch"
    {...props}
  >
    <Base.Thumb className="size-3 rounded-full bg-text-on-accent transition-[translate] duration-(--duration-fast) ease-standard data-checked:translate-x-3 motion-reduce:transition-none forced-colors:bg-[ButtonText]" />
  </Base.Root>
);
