import type { ReactNode } from "react";

/** Keeps a control as wide as the widest label that it can show, so it doesn't
 * change size, or move what is beside it, when the label changes. */
export function LabelSizes({
  labels,
  children,
}: {
  /** The other labels it can show. */
  labels: readonly { text: string; icon?: boolean }[];
  /** What it shows now. */
  children: ReactNode;
}) {
  return (
    <span className="label-sizes">
      {labels.map(({ text, icon }) => (
        <span
          aria-hidden
          className="label-size"
          data-icon={icon || undefined}
          data-label={text}
          key={text}
        />
      ))}
      <span className="label-shown">{children}</span>
    </span>
  );
}
