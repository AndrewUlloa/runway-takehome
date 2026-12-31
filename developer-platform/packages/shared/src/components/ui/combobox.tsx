import { Combobox as Base } from "@base-ui/react/combobox";
import { Check, Search, X } from "lucide-react";
import { type ReactNode, useRef, useState } from "react";
import { useText } from "../../content/text";
import { watchFade } from "../../lib/scroll-fade";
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

export interface ComboboxOption {
  value: string;
  label: string;
  /** A short note at the end of the row. */
  detail?: string;
}

interface Props {
  options: readonly ComboboxOption[];
  value: string;
  onChange: (value: string) => void;
  /** Names the list, and is the title on phones. */
  heading: string;
  placeholder: string;
  /** What to say when nothing matches what was typed. */
  empty: (query: string) => string;
  /** One button below the list. */
  action?: { label: string; icon: ReactNode; onClick: () => void };
  /** The button that opens the list, without its own size or color. */
  trigger: Omit<Base.Trigger.Props, "className"> & {
    className: string;
    id?: string;
  };
  disabled?: boolean;
}

/** A list with a search field at the top, or a sheet on phones. */
export function Combobox({
  options,
  value,
  onChange,
  heading,
  placeholder,
  empty,
  action,
  trigger,
  disabled,
}: Props) {
  const { t, textLang } = useText();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const selected = options.find((option) => option.value === value) ?? null;
  return (
    <Base.Root
      autoHighlight
      disabled={disabled}
      inputValue={query}
      isItemEqualToValue={(a, b) => a.value === b.value}
      items={options}
      onInputValueChange={setQuery}
      onOpenChange={(next) => {
        setOpen(next);
        if (next) setQuery("");
      }}
      onValueChange={(next) => next && onChange(next.value)}
      open={open}
      value={selected}
    >
      <Base.Trigger data-slot="button" {...trigger} />
      <Base.Portal>
        <Base.Backdrop className={sheetBackdrop} />
        <Base.Positioner
          align="start"
          className={cn(layer, sheetLayer)}
          collisionPadding={COLLISION_PADDING}
          sideOffset={6}
        >
          <Base.Popup
            lang={textLang}
            aria-label={heading}
            className={cn(...popup, "w-80 gap-2 p-2! max-sm:px-4!", sheetPopup)}
            data-slot="combobox"
            // Focus in the field would open a phone's keyboard over the list.
            initialFocus={(type) => (type === "touch" ? true : input.current)}
          >
            <div className="flex min-h-11 items-center justify-between sm:hidden">
              <p className="font-medium text-title">{heading}</p>
              <button
                aria-label={t("Close")}
                className={buttonVariants({ size: "icon" })}
                data-slot="button"
                onClick={() => setOpen(false)}
                type="button"
              >
                <X aria-hidden size={16} strokeWidth={1.5} />
              </button>
            </div>
            <div className="relative">
              <Search
                aria-hidden
                className="pointer-events-none absolute top-1/2 inset-s-3 -translate-y-1/2 text-text-secondary"
                size={16}
                strokeWidth={1.5}
              />
              <Base.Input
                aria-label={placeholder}
                className="min-h-10 w-full rounded-lg border border-control-border-accessible bg-control-bg ps-9 pe-10 text-text-primary placeholder:text-text-placeholder placeholder:opacity-100 max-lg:min-h-11 max-lg:text-title pointer-coarse:min-h-11 pointer-coarse:text-title"
                placeholder={placeholder}
                ref={input}
              />
              {query && (
                <button
                  aria-label={t("Clear search")}
                  className={cn(
                    buttonVariants({ size: "icon" }),
                    "absolute! top-1/2 inset-e-1 -translate-y-1/2",
                  )}
                  data-slot="button"
                  onClick={() => {
                    setQuery("");
                    input.current?.focus();
                  }}
                  type="button"
                >
                  <X aria-hidden size={16} strokeWidth={1.5} />
                </button>
              )}
            </div>
            <Base.Empty className="empty:hidden">
              <p className="p-2 text-text-secondary">{empty(query.trim())}</p>
            </Base.Empty>
            <Base.List
              className={cn(popupList, "max-h-78 empty:hidden")}
              ref={watchFade}
            >
              {(option: ComboboxOption) => (
                <Base.Item
                  className={itemVariants({ search: true })}
                  data-slot="combobox-item"
                  key={option.value}
                  value={option}
                >
                  <span className="min-w-0 flex-1 truncate">
                    {option.label}
                  </span>
                  {option.detail && (
                    <span className="flex-none font-normal text-secondary text-text-secondary tabular-nums">
                      {option.detail}
                    </span>
                  )}
                  <span className="flex size-4 flex-none">
                    <Base.ItemIndicator>
                      <Check aria-hidden size={16} strokeWidth={1.5} />
                    </Base.ItemIndicator>
                  </span>
                </Base.Item>
              )}
            </Base.List>
            {action && (
              <div className="border-border-default border-t pt-2">
                <button
                  className={cn(
                    buttonVariants({ size: "page", variant: "secondary" }),
                    "w-full",
                  )}
                  data-slot="button"
                  onClick={() => {
                    setOpen(false);
                    action.onClick();
                  }}
                  type="button"
                >
                  {action.icon}
                  {action.label}
                </button>
              </div>
            )}
          </Base.Popup>
        </Base.Positioner>
      </Base.Portal>
    </Base.Root>
  );
}
