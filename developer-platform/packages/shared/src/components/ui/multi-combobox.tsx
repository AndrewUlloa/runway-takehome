import { Combobox as Base } from "@base-ui/react/combobox";
import { Check, ChevronDown, Search, X } from "lucide-react";
import { useRef, useState } from "react";
import { useText } from "../../content/text";
import { watchFade } from "../../lib/scroll-fade";
import { cn } from "../../lib/utils";
import { Button } from "./button";
import { buttonVariants } from "./button-variants";
import type { ComboboxOption } from "./combobox";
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
import { triggerVariants } from "./select";

interface Props {
  id: string;
  /** On the closed control. */
  label: string;
  /** The visible label, when `label` only says what is chosen. */
  name?: string;
  options: readonly ComboboxOption[];
  values: readonly string[];
  onChange: (values: string[]) => void;
  /** The title on phones, and the list's name. */
  heading: string;
  placeholder: string;
  empty: (query: string) => string;
  /** Says how many are chosen, such as "3 chosen". */
  chosen: string;
  /** The label says what is chosen, and isn't a prompt. */
  filled?: boolean;
  /** The ID of its error. */
  describedBy?: string;
  invalid?: boolean;
  disabled?: boolean;
}

/** A list with a search field that takes several choices, so it stays open
 * until it's closed. A sheet on phones. */
export function MultiCombobox({
  id,
  label,
  name,
  options,
  values,
  onChange,
  heading,
  placeholder,
  empty,
  chosen,
  filled,
  describedBy,
  invalid,
  disabled,
}: Props) {
  const { t, textLang } = useText();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const input = useRef<HTMLInputElement>(null);
  return (
    <Base.Root
      autoHighlight
      disabled={disabled}
      inputValue={query}
      isItemEqualToValue={(a, b) => a.value === b.value}
      items={options}
      multiple
      onInputValueChange={(next, { reason }) => {
        // A choice leaves what was typed, so the list stays where it is.
        if (reason !== "item-press") setQuery(next);
      }}
      onOpenChange={(next) => {
        setOpen(next);
        if (next) setQuery("");
      }}
      onValueChange={(next) => onChange(next.map(({ value }) => value))}
      open={open}
      value={options.filter(({ value }) => values.includes(value))}
    >
      <Base.Trigger
        aria-describedby={describedBy}
        aria-invalid={invalid || undefined}
        aria-label={name ? `${name}, ${label}` : label}
        className={triggerVariants({ variant: "field" })}
        data-slot="select-trigger"
        id={id}
      >
        <span className={filled ? "truncate" : "text-text-placeholder"}>
          {label}
        </span>
        <ChevronDown
          aria-hidden
          className="flex-none text-text-secondary"
          size={16}
          strokeWidth={1.5}
        />
      </Base.Trigger>
      <Base.Portal>
        <Base.Backdrop className={sheetBackdrop} />
        <Base.Positioner
          align="start"
          className={cn(layer, sheetLayer)}
          collisionPadding={COLLISION_PADDING}
          sideOffset={6}
        >
          <Base.Popup
            aria-label={heading}
            className={cn(
              ...popup,
              "w-(--anchor-width) gap-2 p-2! max-sm:px-4!",
              sheetPopup,
            )}
            data-slot="combobox"
            lang={textLang}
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
                className="min-h-10 w-full rounded-lg border border-control-border-accessible bg-control-bg ps-9 pe-3 text-text-primary placeholder:text-text-placeholder placeholder:opacity-100 max-lg:min-h-11 max-lg:text-title pointer-coarse:min-h-11 pointer-coarse:text-title"
                placeholder={placeholder}
                ref={input}
              />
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
                    <span className="flex-none font-normal text-secondary text-text-secondary">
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
            <p
              className="px-2 pb-1 text-secondary text-text-secondary"
              role="status"
            >
              {chosen}
            </p>
            <Button
              className="w-full sm:hidden"
              onClick={() => setOpen(false)}
              size="page"
              variant="primary"
            >
              {t("Done")}
            </Button>
          </Base.Popup>
        </Base.Positioner>
      </Base.Portal>
    </Base.Root>
  );
}
