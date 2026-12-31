import { Menu } from "@base-ui/react/menu";
import type { VariantProps } from "class-variance-authority";
import { Check, X } from "lucide-react";
import type { ReactNode } from "react";
import { useText } from "../../content/text";
import { watchFade } from "../../lib/scroll-fade";
import { useMedia } from "../../lib/use-media";
import { cn } from "../../lib/utils";
import { buttonVariants } from "./button-variants";
import {
  COLLISION_PADDING,
  itemVariants,
  layer,
  popup,
  popupList,
  sheetBackdrop,
  sheetLayer,
  sheetPopup,
} from "./menu-styles";

export const DropdownMenu = (props: Menu.Root.Props) => (
  <Menu.Root modal={false} {...props} />
);
export const DropdownMenuTrigger = Menu.Trigger;

export function DropdownMenuContent({
  align = "end",
  side,
  anchor,
  container,
  sheet,
  closeLabel,
  wide,
  children,
}: Pick<Menu.Positioner.Props, "align" | "anchor" | "side" | "children"> & {
  /** Where to put the menu, when that can't be the page itself. */
  container?: Menu.Portal.Props["container"];
  /** Makes the menu a sheet on phones, with this title. */
  sheet?: string;
  /** Names the sheet's close button. */
  closeLabel?: string;
  /** Gives the actions of a small button room beside their icons. */
  wide?: boolean;
}) {
  const { textLang } = useText();
  const phone = useMedia("(width < 640px)");
  return (
    <Menu.Portal container={container}>
      {sheet && <Menu.Backdrop className={sheetBackdrop} />}
      <Menu.Positioner
        align={align}
        anchor={anchor}
        className={cn(layer, sheet && sheetLayer)}
        collisionPadding={COLLISION_PADDING}
        side={side}
        sideOffset={6}
      >
        <Menu.Popup
          className={cn(
            ...popup,
            wide && "min-w-60",
            sheet && ["max-sm:px-2!", sheetPopup],
          )}
          data-slot="dropdown-menu"
          lang={textLang}
        >
          <div className={popupList} ref={watchFade}>
            {sheet ? (
              <Menu.Group>
                <Menu.GroupLabel className="flex min-h-11 items-center px-2 font-medium text-heading-5 sm:hidden">
                  {sheet}
                </Menu.GroupLabel>
                {children}
              </Menu.Group>
            ) : (
              children
            )}
          </div>
          {sheet && phone && (
            <Menu.Item
              aria-label={closeLabel}
              className={cn(
                buttonVariants({ size: "icon" }),
                "absolute! top-3 inset-e-2",
              )}
              data-slot="button"
            >
              <X aria-hidden size={16} strokeWidth={1.5} />
            </Menu.Item>
          )}
        </Menu.Popup>
      </Menu.Positioner>
    </Menu.Portal>
  );
}

/** An icon in a menu that opens a menu of its own. */
export function DropdownSubmenu({
  label,
  trigger,
  children,
}: {
  label: string;
  trigger: ReactNode;
  children: ReactNode;
}) {
  const { textLang } = useText();
  return (
    <Menu.SubmenuRoot>
      <Menu.SubmenuTrigger
        aria-label={label}
        className={cn(
          buttonVariants({ size: "icon" }),
          "flex-none data-highlighted:bg-bg-selected",
        )}
        data-slot="button"
        openOnHover={false}
      >
        {trigger}
      </Menu.SubmenuTrigger>
      <Menu.Portal>
        <Menu.Positioner
          className={layer}
          collisionPadding={COLLISION_PADDING}
          sideOffset={6}
        >
          <Menu.Popup
            className={cn(...popup)}
            data-slot="dropdown-menu"
            lang={textLang}
          >
            <div className={popupList} ref={watchFade}>
              {children}
            </div>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.SubmenuRoot>
  );
}

/** Pass `render` to make the item a link. */
export const DropdownMenuItem = ({
  variant,
  ...props
}: Omit<Menu.Item.Props, "className"> & VariantProps<typeof itemVariants>) => (
  <Menu.Item
    className={itemVariants({ variant })}
    data-slot="dropdown-menu-item"
    {...props}
  />
);

/** An icon in a row of a menu. `render` is the icon's button or link. */
export const DropdownMenuIconItem = (
  props: Omit<Menu.Item.Props, "className">,
) => <Menu.Item className="data-highlighted:bg-bg-selected" {...props} />;

export const DropdownMenuSeparator = () => (
  <Menu.Separator className="my-1.5 border-border-default border-t" />
);

interface RadioGroupProps<Value extends string> {
  label: string;
  options: readonly { value: Value; label: string; lang?: string }[];
  value: Value;
  onChange: (value: Value) => void;
  /** Closes the menu after a choice. */
  closes?: boolean;
}

/** A named set of choices, with a tick on the current one. */
export const DropdownMenuRadioGroup = <Value extends string>({
  label,
  options,
  value,
  onChange,
  closes = false,
}: RadioGroupProps<Value>) => (
  <Menu.Group>
    <Menu.GroupLabel className="px-2 py-1 text-secondary text-text-secondary">
      {label}
    </Menu.GroupLabel>
    <Menu.RadioGroup onValueChange={onChange} value={value}>
      {options.map((option) => (
        <Menu.RadioItem
          className={itemVariants()}
          closeOnClick={closes}
          data-slot="dropdown-menu-item"
          key={option.value}
          lang={option.lang}
          value={option.value}
        >
          <span className="flex-1">{option.label}</span>
          <Menu.RadioItemIndicator className="flex">
            <Check aria-hidden size={16} strokeWidth={1.5} />
          </Menu.RadioItemIndicator>
        </Menu.RadioItem>
      ))}
    </Menu.RadioGroup>
  </Menu.Group>
);
