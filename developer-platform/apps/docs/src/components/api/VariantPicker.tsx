import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@repo/shared/ui/select";
import { useEffect } from "react";
import { setVariant, useVariant } from "../../api/variant";

interface Props {
  /** "model" or "mode", which is also its name in the address. */
  on: string;
  label: string;
  first: string;
  tags: readonly string[];
}

/** Every model's fields are in the HTML, so this only picks what shows. */
export function VariantPicker({ on, label, first, tags }: Props) {
  const current = useVariant(first);

  // A link can open the page at one model, such as ?model=veo3.1.
  useEffect(() => {
    const asked = new URLSearchParams(location.search).get(on);
    if (asked && tags.includes(asked)) setVariant(asked);
  }, [on, tags]);

  useEffect(() => {
    for (const part of document.querySelectorAll<HTMLElement>("[data-variant]"))
      part.hidden = part.dataset.variant !== current;
  }, [current]);

  const choose = (value: string | null) => {
    if (!value) return;
    setVariant(value);
    const url = new URL(location.href);
    url.searchParams.set(on, value);
    history.replaceState(history.state, "", url);
  };

  return (
    <Select onValueChange={choose} value={current}>
      <SelectTrigger aria-label={`${label}: ${current}`} variant="field">
        <span className="variant-value">
          <span>{label}</span>
          <code>
            <SelectValue />
          </code>
        </span>
      </SelectTrigger>
      <SelectContent>
        {tags.map((tag) => (
          <SelectItem key={tag} value={tag}>
            <code>{tag}</code>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
