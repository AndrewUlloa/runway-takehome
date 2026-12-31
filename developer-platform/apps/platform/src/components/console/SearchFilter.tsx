import { useText } from "@repo/shared/content/text";
import { cn } from "@repo/shared/lib/utils";
import { Button } from "@repo/shared/ui/button";
import { buttonVariants } from "@repo/shared/ui/button-variants";
import { Search, X } from "lucide-react";
import { useRef, useState } from "react";

const icon = { "aria-hidden": true, size: 16, strokeWidth: 1.5 } as const;

/** A button among the filters that becomes a search field. */
export function SearchFilter({
  label,
  value,
  onChange,
  blocked,
  id,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  blocked?: boolean;
  id?: string;
}) {
  const { t } = useText();
  const [open, setOpen] = useState(false);
  const field = useRef<HTMLInputElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const close = () => {
    onChange("");
    setOpen(false);
    requestAnimationFrame(() => opener.current?.focus());
  };

  if (!open)
    return (
      <Button
        aria-label={label}
        blocked={blocked}
        className="max-md:px-3!"
        id={id}
        onClick={() => setOpen(true)}
        ref={opener}
        size="page"
        variant="secondary"
      >
        <Search {...icon} />
        <span className="max-md:hidden">{label}</span>
      </Button>
    );
  return (
    <div className="search-field">
      <Search {...icon} />
      <input
        aria-label={label}
        autoComplete="off"
        // biome-ignore lint/a11y/noAutofocus: the button that had focus becomes this field
        autoFocus
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Escape") close();
        }}
        ref={field}
        spellCheck={false}
        value={value}
      />
      <button
        aria-label={value ? t("Clear search") : t("Close search")}
        className={cn(buttonVariants({ size: "icon" }), "absolute!")}
        data-slot="button"
        onClick={() => {
          if (!value) return close();
          onChange("");
          field.current?.focus();
        }}
        type="button"
      >
        <X {...icon} />
      </button>
    </div>
  );
}
