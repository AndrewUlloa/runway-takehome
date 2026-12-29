import { Dialog } from "@base-ui/react/dialog";
import type { ReactNode } from "react";

interface Props {
  title: string;
  open: boolean;
  /** Escape and, unless `keepOpenOutside` is set, a press outside call this. */
  onClose: () => void;
  /** Use where an accidental press would lose something, such as a new key. */
  keepOpenOutside?: boolean;
  actions: ReactNode;
  children: ReactNode;
}

/** Focus moves in, stays in, and returns to where it was on close. */
export function Modal({
  title,
  open,
  onClose,
  keepOpenOutside = false,
  actions,
  children,
}: Props) {
  return (
    <Dialog.Root
      disablePointerDismissal={keepOpenOutside}
      onOpenChange={(next) => {
        if (!next) onClose();
      }}
      open={open}
    >
      <Dialog.Portal>
        <Dialog.Backdrop className="dialog-backdrop" />
        <Dialog.Popup className="dialog">
          <Dialog.Title className="dialog-title">{title}</Dialog.Title>
          <div className="dialog-body">{children}</div>
          <div className="dialog-actions">{actions}</div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
