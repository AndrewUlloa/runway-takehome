import { Checkbox as Base } from "@base-ui/react/checkbox";
import { Check } from "lucide-react";
import type { ComponentProps } from "react";

export const Checkbox = (
  props: Omit<ComponentProps<typeof Base.Root>, "className" | "children">,
) => (
  <Base.Root
    className="relative mt-0.5 flex size-[18px] flex-none cursor-pointer items-center justify-center rounded-xs border border-control-border-accessible bg-control-bg after:absolute after:-inset-[13px] data-checked:border-action-primary data-checked:bg-action-primary data-checked:text-text-on-accent"
    data-slot="checkbox"
    {...props}
  >
    <Base.Indicator className="flex">
      <Check aria-hidden size={14} strokeWidth={2} />
    </Base.Indicator>
  </Base.Root>
);
