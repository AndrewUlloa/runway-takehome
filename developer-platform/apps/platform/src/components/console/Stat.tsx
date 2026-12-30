import type { ReactNode } from "react";

/** One figure with its label above and a line of detail below. */
export const Stat = ({
  label,
  value,
  note,
  large,
  tone,
}: {
  label: string;
  value: ReactNode;
  note?: ReactNode;
  large?: boolean;
  /** Marks the detail as something to look into. */
  tone?: "warning";
}) => (
  <div className="stat" data-large={large || undefined}>
    <p className="stat-label">{label}</p>
    <p className="stat-value">{value}</p>
    {note && (
      <p className="stat-note" data-tone={tone}>
        {note}
      </p>
    )}
  </div>
);
