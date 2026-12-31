import type { VariantProps } from "class-variance-authority";
import { LoaderCircle } from "lucide-react";
import { type ComponentProps, useContext } from "react";
import {
  DIALOG_OFFLINE_ID,
  OFFLINE_ID,
  OfflineDialog,
  useOnline,
} from "../../lib/use-online";
import { cn } from "../../lib/utils";
import { buttonVariants } from "./button-variants";
import { LabelSizes } from "./label-sizes";

/** Says why a button is off while there's no connection. */
function useReason(blocked: boolean | undefined, own?: string) {
  const online = useOnline();
  const inDialog = useContext(OfflineDialog);
  if (online || !blocked) return own;
  return [own, inDialog ? DIALOG_OFFLINE_ID : OFFLINE_ID]
    .filter(Boolean)
    .join(" ");
}

interface Props
  extends ComponentProps<"button">,
    VariantProps<typeof buttonVariants> {
  /** Keeps focus and the button's place while its work runs. */
  busy?: boolean;
  /** Replaces the label while the work runs. The button is always as wide as the
   * wider of the two, so a press doesn't move it. */
  busyLabel?: string;
  /** Looks and acts disabled, but keyboard users can still reach it. */
  blocked?: boolean;
}

export function Button({
  variant,
  size,
  className,
  busy,
  busyLabel,
  blocked,
  onClick,
  children,
  ...props
}: Props) {
  const off = blocked || busy;
  const reason = useReason(blocked, props["aria-describedby"]);
  const spinner = busy && (
    <LoaderCircle
      aria-hidden
      className="flex-none animate-spin motion-reduce:animate-none"
      size={16}
      strokeWidth={1.5}
    />
  );
  return (
    <button
      aria-disabled={off || undefined}
      className={cn(buttonVariants({ variant, size }), className)}
      data-slot="button"
      onClick={(event) => {
        if (off) event.preventDefault();
        else onClick?.(event);
      }}
      type="button"
      {...props}
      aria-describedby={reason}
    >
      {busyLabel ? (
        <LabelSizes labels={[{ icon: true, text: busyLabel }]}>
          {spinner}
          {busy ? busyLabel : children}
        </LabelSizes>
      ) : (
        <>
          {spinner}
          {children}
        </>
      )}
    </button>
  );
}

export function ButtonLink({
  variant,
  size,
  className,
  blocked,
  href,
  ...props
}: ComponentProps<"a"> &
  VariantProps<typeof buttonVariants> & {
    /** Looks and acts disabled, but keyboard users can still reach it. */
    blocked?: boolean;
  }) {
  const reason = useReason(blocked, props["aria-describedby"]);
  // Without an address it isn't a link, so it needs the role and a tab stop.
  const target = blocked
    ? ({ "aria-disabled": true, role: "link", tabIndex: 0 } as const)
    : { href };
  return (
    <a
      className={cn(buttonVariants({ variant, size }), className)}
      data-slot="button"
      {...props}
      {...target}
      aria-describedby={reason}
    />
  );
}
