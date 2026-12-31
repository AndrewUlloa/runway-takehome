import { Dialog as Base } from "@base-ui/react/dialog";
import { cva, type VariantProps } from "class-variance-authority";
import { X } from "lucide-react";
import { type ReactNode, useCallback, useLayoutEffect, useRef } from "react";
import { useText } from "../../content/text";
import { watchFade } from "../../lib/scroll-fade";
import { DIALOG_OFFLINE_ID, OfflineDialog } from "../../lib/use-online";
import { cn } from "../../lib/utils";
import { Alert } from "./alert";
import { buttonVariants } from "./button-variants";

const dialogVariants = cva(
  [
    "fixed inset-0 z-40 m-auto flex h-fit max-h-[calc(100dvh-32px)] flex-col gap-5 rounded-modal border border-border-strong bg-bg-elevated p-5 [box-shadow:var(--shadow-lg)]",
    "transition-[opacity,translate] duration-(--duration-base) ease-standard data-starting-style:translate-y-2 data-starting-style:opacity-0",
    // A sheet from the bottom edge on phones.
    "max-sm:top-auto max-sm:m-0 max-sm:max-h-[calc(100dvh-48px)] max-sm:w-full max-sm:rounded-b-none max-sm:border-x-0 max-sm:border-b-0 max-sm:p-4 max-sm:pb-[max(16px,env(safe-area-inset-bottom))]",
    // On a short window, such as a phone on its side or 400% zoom, everything
    // scrolls together.
    "[@media(height<480px)]:overflow-y-auto [@media(height<480px)]:*:flex-none",
  ],
  {
    variants: {
      size: {
        default: "sm:w-[min(var(--container-modal),100%-32px)]",
        /** Comes in from the side, from tablets up. */
        drawer:
          "sm:me-2 sm:h-[calc(100dvh-16px)] sm:max-h-none sm:w-[min(var(--container-drawer),100%-32px)] sm:data-starting-style:translate-x-2 sm:data-starting-style:translate-y-0",
        /** For a yes or no question. */
        small:
          "sm:w-[min(var(--container-dialog),100%-32px)] sm:rounded-2xl sm:p-6",
      },
    },
    defaultVariants: { size: "default" },
  },
);

/** One screen of a dialog. A flow swaps these inside a single open dialog. */
export interface DialogStep extends VariantProps<typeof dialogVariants> {
  title: string;
  /** Above the title and part of its name, such as "Step 1 of 3". */
  step?: string;
  description?: ReactNode;
  actions: ReactNode;
  children?: ReactNode;
  /** Read out when it changes, such as "Saving…". The page behind an open
   * dialog can't be heard. */
  status?: string;
  /** On phones, keeps the title and buttons in view while a long form
   * scrolls between them. */
  pinned?: boolean;
  /** What a person agrees to by pressing the main button. It stays right above
   * the buttons. Point the button at `DIALOG_TERMS`. */
  terms?: string;
  /** Says right above the buttons what they need, or what went wrong. It stays
   * in view while a pinned form scrolls. */
  note?: ReactNode;
  /** Its own words say why the main button is off without a connection. */
  saysOffline?: boolean;
  /** Keeps the dialog open while a payment goes through. */
  locked?: boolean;
}

export const DIALOG_TERMS = "dialog-terms";

interface Props extends DialogStep {
  open: boolean;
  /** The close button, Escape and, unless `keepOpenOutside` is set, a press
   * outside call this. */
  onClose: () => void;
  /** Use where an accidental press would lose something, such as a new key. */
  keepOpenOutside?: boolean;
  /** Finds the control that gets focus on close, for when the one that opened
   * the dialog may be gone. */
  returnTo?: () => HTMLElement | null;
  /** Says why its main button is off while there's no connection. */
  offline?: boolean;
}

/** Focus moves in, stays in, and returns to where it was on close. Mark a
 * control with `data-autofocus` to start there instead of on the title. */
export function Dialog({
  title,
  step,
  description,
  size,
  pinned,
  open,
  onClose,
  keepOpenOutside = false,
  returnTo,
  actions,
  children,
  terms,
  note,
  locked = false,
  status = "",
  offline = false,
  saysOffline = false,
}: Props) {
  const { t, textLang } = useText();
  const reason = t("You can do this when you're connected again.");
  const popup = useRef<HTMLDivElement>(null);
  const shown = useRef<string>(undefined);

  const start = useCallback(() => {
    // Focus in a text field would open a phone's keyboard over the form.
    const touch = matchMedia("(pointer: coarse)").matches;
    return (
      popup.current?.querySelector<HTMLElement>(
        touch ? "button[data-autofocus]" : "[data-autofocus]",
      ) ||
      popup.current?.querySelector<HTMLElement>("h2") ||
      true
    );
  }, []);

  // A new step replaces the control that had focus. The dialog itself isn't
  // announced again, so the new button is described by the step's words.
  useLayoutEffect(() => {
    if (open && shown.current && shown.current !== title) {
      const target = start();
      if (target instanceof HTMLButtonElement) {
        const words = popup.current?.querySelectorAll(
          "h2, [data-slot=dialog-description]",
        );
        target.setAttribute(
          "aria-describedby",
          Array.from(words ?? [], ({ id }) => id).join(" "),
        );
      }
      if (target !== true) target.focus();
    }
    shown.current = open ? title : undefined;
  }, [open, start, title]);

  return (
    <Base.Root
      disablePointerDismissal={keepOpenOutside}
      onOpenChange={(next) => {
        if (!(next || locked)) onClose();
      }}
      open={open}
    >
      <Base.Portal>
        <Base.Backdrop className="fixed inset-0 z-40 bg-bg-scrim" />
        <Base.Popup
          className={cn(dialogVariants({ size }), pinned && "max-sm:gap-0")}
          data-slot="dialog"
          finalFocus={
            returnTo &&
            (() => {
              const target = returnTo();
              if (target?.tabIndex !== -1) return target;
              // Base UI would skip a message, and focus the button in it.
              target.focus();
              return false;
            })
          }
          initialFocus={start}
          lang={textLang}
          ref={popup}
        >
          <div
            className={cn(
              "grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 gap-y-1",
              size === "small" && "sm:grid-cols-1",
              pinned &&
                "max-sm:-mx-4 max-sm:border-border-default max-sm:border-b max-sm:px-4 max-sm:pb-4",
            )}
          >
            <Base.Title
              className={cn(
                "text-balance font-medium text-heading-5 tracking-heading outline-none",
                size === "small" && "sm:text-title sm:tracking-normal",
              )}
              tabIndex={-1}
            >
              {step && (
                <span className="mb-1 block font-normal text-secondary text-text-secondary tracking-normal">
                  {step}
                </span>
              )}
              {title}
            </Base.Title>
            <Base.Close
              aria-label={t("Close")}
              className={cn(
                buttonVariants({ size: "icon" }),
                "-mt-0.5 -me-1.5",
                // Its buttons already say both answers.
                size === "small" && "sm:hidden",
              )}
              data-slot="button"
              disabled={locked}
            >
              <X aria-hidden size={16} strokeWidth={1.5} />
            </Base.Close>
            {description && (
              <Base.Description
                className="col-span-full text-text-secondary"
                data-slot="dialog-description"
              >
                {description}
              </Base.Description>
            )}
          </div>
          {offline && (
            <Alert
              id={DIALOG_OFFLINE_ID}
              title={t("You're offline")}
              tone="warning"
            >
              {reason}
            </Alert>
          )}
          <OfflineDialog value={offline || saysOffline}>
            {/* A step's controls must be new elements. Otherwise a press on one
              step's button could submit the next step's form. */}
            {children && (
              // The negative margin leaves room for focus rings.
              <div
                className={cn(
                  "scroll-fade -m-1 grid min-h-0 flex-1 grid-cols-[minmax(0,1fr)] content-start gap-4 overflow-y-auto p-1",
                  pinned && "max-sm:-mx-4 max-sm:my-0 max-sm:p-4",
                )}
                key={`${title} content`}
                ref={watchFade}
              >
                {children}
              </div>
            )}
            {terms && (
              <p
                className={cn(
                  "text-secondary text-text-secondary",
                  pinned &&
                    "max-sm:-mx-4 max-sm:border-border-default max-sm:border-t max-sm:px-4 max-sm:pt-4 max-sm:pb-3",
                )}
                id={DIALOG_TERMS}
              >
                {terms}
              </p>
            )}
            <div
              className={cn(
                pinned &&
                  !terms &&
                  "max-sm:-mx-4 max-sm:border-border-default max-sm:border-t max-sm:px-4 max-sm:pt-4",
              )}
            >
              {note && <div className="*:not-empty:mb-3">{note}</div>}
              <div
                className={cn(
                  "flex flex-wrap justify-end gap-2",
                  pinned && !terms
                    ? "max-sm:*:flex-1 max-sm:*:whitespace-nowrap"
                    : "max-sm:flex-col-reverse max-sm:flex-nowrap",
                )}
                key={`${title} actions`}
              >
                {actions}
              </div>
            </div>
          </OfflineDialog>
          {/* Out of the flow, so it adds no gap. */}
          <p className="visually-hidden" role="status">
            {offline ? `${t("You're offline")}. ${reason}` : status}
          </p>
        </Base.Popup>
      </Base.Portal>
    </Base.Root>
  );
}
