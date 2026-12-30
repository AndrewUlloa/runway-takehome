import { Menu } from "@base-ui/react/menu";
import type { VariantProps } from "class-variance-authority";
import { Check } from "lucide-react";
import { useText } from "../../content/text";
import { watchFade } from "../../lib/scroll-fade";
import {
  COLLISION_PADDING,
  itemVariants,
  layer,
  popup,
  popupList,
} from "./menu-styles";

export const DropdownMenu = (props: Menu.Root.Props) => (
  <Menu.Root modal={false} {...props} />
);
export const DropdownMenuTrigger = Menu.Trigger;

export function DropdownMenuContent({
  align = "end",
  side,
  container,
  children,
}: Pick<Menu.Positioner.Props, "align" | "side" | "children"> & {
  /** Where to put the menu, when that can't be the page itself. */
  container?: Menu.Portal.Props["container"];
}) {
  const { textLang } = useText();
  return (
    <Menu.Portal container={container}>
      <Menu.Positioner
        align={align}
        className={layer}
        collisionPadding={COLLISION_PADDING}
        side={side}
        sideOffset={6}
      >
        <Menu.Popup
          className={popup.join(" ")}
          data-slot="dropdown-menu"
          lang={textLang}
        >
          <div className={popupList} ref={watchFade}>
            {children}
          </div>
        </Menu.Popup>
      </Menu.Positioner>
    </Menu.Portal>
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
