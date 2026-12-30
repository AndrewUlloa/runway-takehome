"use client";

import { useText } from "@repo/shared/content/text";

interface Props<View extends string> {
  views: readonly { id: View; label: string }[];
  view: View;
  onChange: (view: View) => void;
}

/** Phones show one pane at a time. */
export function ViewTabs<View extends string>({
  views,
  view,
  onChange,
}: Props<View>) {
  const { t } = useText();
  return (
    <fieldset className="sticky top-(--header) z-9 flex border-b border-border-default bg-bg-primary md:hidden">
      <legend className="visually-hidden">{t("View")}</legend>
      {views.map(({ id, label }) => (
        <button
          aria-pressed={view === id}
          className="min-h-12 flex-1 cursor-pointer border-b-2 border-transparent text-text-secondary focus-visible:-outline-offset-2 aria-pressed:border-text-primary aria-pressed:font-medium aria-pressed:text-text-primary"
          data-view={id}
          key={id}
          onClick={() => onChange(id)}
          type="button"
        >
          {t(label)}
        </button>
      ))}
    </fieldset>
  );
}

/** The foot of a pane. It stays in view, except where a phone has little room,
 * such as on its side or with the keyboard open. */
export const PANE_BAR =
  "sticky bottom-0 z-9 grid gap-3 border-t border-border-default bg-bg-primary p-(--space-panel-padding) [@media(height<480px)]:max-md:static [html[data-keyboard]_&]:max-md:static";
