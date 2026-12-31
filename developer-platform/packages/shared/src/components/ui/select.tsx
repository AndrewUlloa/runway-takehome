import { Select as Base } from "@base-ui/react/select";
import { cva, type VariantProps } from "class-variance-authority";
import { Check, ChevronDown } from "lucide-react";
import { useText } from "../../content/text";
import { watchFade } from "../../lib/scroll-fade";
import { cn } from "../../lib/utils";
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
          "relative min-h-8 rounded-md border border-border-strong bg-action-secondary px-3 text-secondary font-medium hover:bg-control-bg-hover max-lg:text-primary max-lg:min-h-10 max-lg:rounded-xl max-lg:px-4 pointer-coarse:after:absolute pointer-coarse:after:inset-x-0 pointer-coarse:after:-inset-y-0.5",
        /** Matches an outline button, for the filters of a docs page. */
        outline:
          "relative min-h-8 rounded-md border border-control-border-accessible px-3 text-secondary font-medium hover:bg-control-bg-hover max-lg:text-primary max-lg:min-h-10 max-lg:rounded-xl max-lg:px-4 pointer-coarse:after:absolute pointer-coarse:after:inset-x-0 pointer-coarse:after:-inset-y-0.5",
        /** Sits in the page header, 40 high and 44 on tablets. */
        header:
          "relative min-h-10 rounded-lg border border-control-border-accessible bg-control-bg ps-3 pe-2.5 hover:bg-control-bg-hover max-lg:min-h-11",
        /** Matches Input. */
        field:
          "min-h-10 w-full rounded-lg border border-control-border-accessible bg-control-bg px-3 py-2 hover:bg-control-bg-hover aria-invalid:border-text-danger max-lg:min-h-11 max-lg:text-title pointer-coarse:min-h-11 pointer-coarse:text-title",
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
      <Base.Icon
        className={
          variant && ["filter", "outline", "header"].includes(variant)
            ? "flex-none"
            : "flex-none text-text-secondary"
        }
      >
        <ChevronDown aria-hidden size={16} strokeWidth={1.5} />
      </Base.Icon>
    </Base.Trigger>
  );
}

/** Opens next to the trigger, and flips or shifts to stay on screen. */
export function SelectContent({
  align = "start",
  wide,
  children,
}: Pick<Base.Positioner.Props, "align" | "children"> & {
  /** Keeps short choices from making a narrow list. */
  wide?: boolean;
}) {
  const { textLang } = useText();
  return (
    <Base.Portal>
      <Base.Positioner
        align={align}
        alignItemWithTrigger={false}
        className={layer}
        collisionPadding={COLLISION_PADDING}
        sideOffset={6}
      >
        <Base.Popup
          className={cn(
            ...popup,
            wide && "min-w-[max(var(--anchor-width),200px)]",
          )}
          data-slot="select-content"
          lang={textLang}
        >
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
