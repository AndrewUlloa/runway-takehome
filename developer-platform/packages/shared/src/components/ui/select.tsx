import { Select as Base } from "@base-ui/react/select";
import { cva, type VariantProps } from "class-variance-authority";
import { Check, ChevronDown } from "lucide-react";
import { watchFade } from "../../lib/scroll-fade";
import {
  COLLISION_PADDING,
  itemVariants,
  layer,
  popup,
  popupList,
} from "./menu-styles";

export const triggerVariants = cva(
  "inline-flex cursor-pointer items-center justify-between gap-2 text-start text-text-primary data-disabled:cursor-not-allowed data-disabled:text-text-tertiary",
  {
    variants: {
      variant: {
        /** Sits in a toolbar. */
        ghost:
          "relative min-h-8 rounded-md px-2 hover:bg-bg-hover data-popup-open:bg-bg-selected pointer-coarse:after:absolute pointer-coarse:after:inset-x-0 pointer-coarse:after:-inset-y-1.5",
        /** Matches a secondary button, for a page's filters. */
        filter:
          "relative min-h-8 rounded-md border border-control-border-accessible bg-action-secondary px-3 font-medium hover:bg-control-bg-hover max-lg:min-h-10 max-lg:rounded-xl max-lg:px-4 pointer-coarse:after:absolute pointer-coarse:after:inset-x-0 pointer-coarse:after:-inset-y-0.5",
        /** Matches Input. */
        field:
          "min-h-10 w-full rounded-lg border border-control-border-accessible bg-control-bg px-3 hover:bg-control-bg-hover aria-invalid:border-text-danger max-lg:min-h-11 max-lg:text-title pointer-coarse:min-h-11 pointer-coarse:text-title",
      },
    },
    defaultVariants: { variant: "ghost" },
  },
);

export function Select<Value>(props: Base.Root.Props<Value>) {
  return <Base.Root modal={false} {...props} />;
}

export const SelectValue = Base.Value;

export function SelectTrigger({
  variant,
  children,
  ...props
}: Omit<Base.Trigger.Props, "className"> &
  VariantProps<typeof triggerVariants>) {
  return (
    <Base.Trigger
      className={triggerVariants({ variant })}
      data-slot="select-trigger"
      {...props}
    >
      {children}
      <Base.Icon className="flex-none text-text-secondary">
        <ChevronDown aria-hidden size={16} strokeWidth={1.5} />
      </Base.Icon>
    </Base.Trigger>
  );
}

/** Opens next to the trigger, and flips or shifts to stay on screen. */
export function SelectContent({
  align = "start",
  children,
}: Pick<Base.Positioner.Props, "align" | "children">) {
  return (
    <Base.Portal>
      <Base.Positioner
        align={align}
        alignItemWithTrigger={false}
        className={layer}
        collisionPadding={COLLISION_PADDING}
        sideOffset={6}
      >
        <Base.Popup className={popup.join(" ")} data-slot="select-content">
          <Base.List className={popupList} ref={watchFade}>
            {children}
          </Base.List>
        </Base.Popup>
      </Base.Positioner>
    </Base.Portal>
  );
}

export function SelectItem({
  children,
  ...props
}: Omit<Base.Item.Props, "className">) {
  return (
    <Base.Item className={itemVariants()} data-slot="select-item" {...props}>
      <Base.ItemText className="flex-1">{children}</Base.ItemText>
      <span className="flex size-4 flex-none">
        <Base.ItemIndicator>
          <Check aria-hidden size={16} strokeWidth={1.5} />
        </Base.ItemIndicator>
      </span>
    </Base.Item>
  );
}
