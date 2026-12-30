import { Drawer } from "@base-ui/react/drawer";
import { cva } from "class-variance-authority";
import type { ComponentProps, ReactNode } from "react";

// A panel over the page: a card at the side on tablets, the whole screen on
// phones. A swipe toward its edge closes it. The motion is in ask.css.

const sheetVariants = cva(
  "sheet flex min-h-0 min-w-0 flex-col overflow-hidden bg-bg-primary text-text-primary outline-none",
  {
    variants: {
      side: {
        end: "h-full w-[min(var(--container-dialog),100vw-32px)] rounded-3xl border border-border-default [box-shadow:var(--shadow-lg)]",
        full: "size-full",
      },
    },
    defaultVariants: { side: "end" },
  },
);

interface Props
  extends Pick<
    ComponentProps<typeof Drawer.Popup>,
    "initialFocus" | "finalFocus"
  > {
  open: boolean;
  side: "end" | "full";
  onClose: () => void;
  /** Runs once the sheet has left the screen. */
  onClosed?: () => void;
  /** Has to include a Drawer.Title. */
  children: ReactNode;
}

export function Sheet({
  open,
  side,
  onClose,
  onClosed,
  children,
  ...focus
}: Props) {
  return (
    <Drawer.Root
      onOpenChange={(next) => {
        if (!next) onClose();
      }}
      onOpenChangeComplete={(next) => {
        if (!next) onClosed?.();
      }}
      open={open}
      swipeDirection={side === "end" ? "right" : "down"}
    >
      <Drawer.VirtualKeyboardProvider>
        <Drawer.Portal>
          <Drawer.Backdrop className="sheet-backdrop fixed inset-0 z-40 bg-bg-scrim" />
          <Drawer.Viewport
            className="sheet-viewport fixed inset-0 z-40 flex justify-end"
            data-side={side}
          >
            <Drawer.Popup
              className={sheetVariants({ side })}
              data-side={side}
              data-slot="sheet"
              {...focus}
            >
              {/* Text in here can be selected without starting a swipe. */}
              <Drawer.Content className="flex min-h-0 flex-1 flex-col">
                {children}
              </Drawer.Content>
            </Drawer.Popup>
          </Drawer.Viewport>
        </Drawer.Portal>
      </Drawer.VirtualKeyboardProvider>
    </Drawer.Root>
  );
}
