import { Popover as Base } from "@base-ui/react/popover";
import { X } from "lucide-react";
import type { ReactNode } from "react";
import { useText } from "../../content/text";
import { cn } from "../../lib/utils";
import { buttonVariants } from "./button-variants";
import {
  COLLISION_PADDING,
  layer,
  popup,
  sheetBackdrop,
  sheetLayer,
  sheetPopup,
} from "./menu-styles";

interface Props extends Pick<Base.Popup.Props, "initialFocus" | "finalFocus"> {
  open: boolean;
  onClose: () => void;
  /** The control it opens next to. */
  anchor: Base.Positioner.Props["anchor"];
  title: string;
  actions: ReactNode;
  children: ReactNode;
}

/** A small form next to the control that opened it, or a sheet on phones. The
 * title and buttons stay in view while the middle scrolls. */
export function Popover({
  open,
  onClose,
  anchor,
  title,
  actions,
  children,
  ...focus
}: Props) {
  const { t, textLang } = useText();
  return (
    <Base.Root
      modal
      onOpenChange={(next) => {
        if (!next) onClose();
      }}
      open={open}
    >
      <Base.Portal>
        <Base.Backdrop className={sheetBackdrop} />
        <Base.Positioner
          align="start"
          anchor={anchor}
          className={cn(layer, sheetLayer)}
          collisionPadding={COLLISION_PADDING}
          sideOffset={6}
        >
          <Base.Popup
            lang={textLang}
            className={cn(...popup, "w-80 gap-4 p-4!", sheetPopup)}
            data-slot="popover"
            {...focus}
          >
            <div className="flex items-center justify-between gap-3">
              <Base.Title className="font-medium">{title}</Base.Title>
              <Base.Close
                aria-label={t("Close")}
                className={cn(buttonVariants({ size: "icon" }), "sm:hidden")}
                data-slot="button"
              >
                <X aria-hidden size={16} strokeWidth={1.5} />
              </Base.Close>
            </div>
            <div className="-m-1 grid min-h-0 flex-1 gap-4 overflow-y-auto p-1">
              {children}
            </div>
            <div className="flex justify-end gap-2 max-sm:flex-col-reverse">
              {actions}
            </div>
          </Base.Popup>
        </Base.Positioner>
      </Base.Portal>
    </Base.Root>
  );
}
