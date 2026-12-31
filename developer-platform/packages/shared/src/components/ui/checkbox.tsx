import { Checkbox as Base } from "@base-ui/react/checkbox";
import { Check } from "lucide-react";
import type { ComponentProps } from "react";

export const Checkbox = (
  props: Omit<ComponentProps<typeof Base.Root>, "className" | "children">,
) => (
  <Base.Root
    className="relative mt-0.5 flex size-4.5 flex-none cursor-pointer items-center justify-center rounded-xs border border-control-border-accessible bg-control-bg after:absolute after:-inset-3.25 data-checked:border-action-primary data-checked:bg-action-primary data-checked:text-text-on-accent"
    data-slot="checkbox"
    {...props}
  >
    <Base.Indicator className="flex">
      <Check absoluteStrokeWidth aria-hidden size={14} strokeWidth={1} />
    </Base.Indicator>
  </Base.Root>
);
