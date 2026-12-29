import { Menu } from "@base-ui/react/menu";
import type { VariantProps } from "class-variance-authority";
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
  children,
}: Pick<Menu.Positioner.Props, "align" | "children">) {
  return (
    <Menu.Portal>
      <Menu.Positioner
        align={align}
        className={layer}
        collisionPadding={COLLISION_PADDING}
        sideOffset={6}
      >
        <Menu.Popup className={popup.join(" ")} data-slot="dropdown-menu">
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
