import { Switch as Base } from "@base-ui/react/switch";
import type { ComponentProps } from "react";

export const Switch = (
  props: Omit<ComponentProps<typeof Base.Root>, "className" | "children">,
) => (
  <Base.Root
    className="relative mt-[3px] flex h-4 w-7 flex-none cursor-pointer items-center rounded-full border border-control-border-accessible bg-control-bg p-px transition-colors duration-(--duration-fast) after:absolute after:-inset-x-2 after:-inset-y-3.5 data-checked:border-action-primary data-checked:bg-action-primary data-readonly:cursor-not-allowed forced-colors:data-checked:bg-[Highlight]"
    data-slot="switch"
    {...props}
  >
    <Base.Thumb className="size-3 rounded-full bg-text-secondary transition-[translate] duration-(--duration-fast) ease-standard data-checked:translate-x-3 data-checked:bg-text-on-accent motion-reduce:transition-none forced-colors:bg-[ButtonText]" />
  </Base.Root>
);
