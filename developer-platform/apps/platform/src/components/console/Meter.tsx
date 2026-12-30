import { type ReactNode, useId } from "react";

/** How much of something is used, as a bar with its figures in words. */
export function Meter({
  label,
  text,
  value,
  max,
  tone,
  children,
}: {
  label: string;
  /** The figures, such as "$400 of $2,000". */
  text: string;
  value: number;
  max: number;
  tone?: "warning" | "danger";
  children?: ReactNode;
}) {
  const id = useId();
  return (
    <div className="meter" data-tone={tone}>
      <p>
        <span>{label}</span>
        <span>{text}</span>
      </p>
      {/* biome-ignore lint/a11y/useSemanticElements: browsers draw their own meter, each in its own way */}
      <div
        aria-describedby={children ? id : undefined}
        aria-label={label}
        aria-valuemax={max}
        aria-valuemin={0}
        aria-valuenow={Math.min(value, max)}
        aria-valuetext={text}
        role="meter"
      >
        <span
          style={{
            width: `${max > 0 ? Math.min(1, value / max) * 100 : 100}%`,
          }}
        />
      </div>
      {children && <p id={id}>{children}</p>}
    </div>
  );
}
