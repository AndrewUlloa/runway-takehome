import { OptionSelect } from "@repo/shared/OptionSelect";
import {
  CircleAlert,
  CircleCheck,
  Info,
  type LucideIcon,
  TriangleAlert,
} from "lucide-react";
import { type ReactNode, useState } from "react";

const icon = { "aria-hidden": true, size: 16, strokeWidth: 1.5 } as const;
export const number = (value: number) => value.toLocaleString("en-US");
export const percent = (part: number, whole: number) =>
  whole ? `${Math.round((part / whole) * 100)}%` : "0%";

export type Tone = "danger" | "info" | "success" | "warning";
const ICONS: Record<Tone, LucideIcon> = {
  danger: CircleAlert,
  info: Info,
  success: CircleCheck,
  warning: TriangleAlert,
};

/** A few words with an icon, so that color is never the only sign. */
export function Status({
  tone,
  Icon = ICONS[tone],
  children,
}: {
  tone: Tone;
  Icon?: LucideIcon;
  children: string;
}) {
  return (
    <span className="analytics-status" data-tone={tone}>
      <Icon {...icon} />
      {children}
    </span>
  );
}

export function Callout({
  tone,
  title,
  text,
  children,
}: {
  tone: Tone;
  title: string;
  text: string;
  children?: ReactNode;
}) {
  const Icon = ICONS[tone];
  return (
    <div className="callout" data-tone={tone} role="status">
      <Icon {...icon} />
      <div>
        <p>
          <strong>{title}</strong>
        </p>
        <p>{text}</p>
      </div>
      {children}
    </div>
  );
}

export function Filter<Value extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly { value: Value; label: string }[];
  value: Value;
  onChange: (value: Value) => void;
}) {
  return (
    <div>
      <OptionSelect
        aria-label={label}
        onChange={onChange}
        options={options}
        value={value}
        variant="outline"
      />
    </div>
  );
}

export interface Tile {
  label: string;
  value: string;
  note: string;
  tone?: Tone;
}

export const Tiles = ({ items }: { items: readonly Tile[] }) => (
  <dl className="tiles">
    {items.map(({ label, value, note, tone }) => (
      <div key={label}>
        <dt>{label}</dt>
        <dd>
          <strong>{value}</strong>
          <span data-tone={tone}>{note}</span>
        </dd>
      </div>
    ))}
  </dl>
);

export function Section({
  title,
  text,
  children,
}: {
  title: string;
  text?: string;
  children: ReactNode;
}) {
  return (
    <section>
      <h2>{title}</h2>
      {text && <p className="analytics-hint">{text}</p>}
      {children}
    </section>
  );
}

export interface Row {
  id: string;
  name: ReactNode;
  /** A second line under the name. */
  detail?: string;
  cells: readonly ReactNode[];
}

/** The roles keep it a table when phones and tablets stack the rows. */
export function Table({
  columns,
  rows,
  first = 8,
  label,
  plain,
}: {
  /** The first one names the row. "text" columns start at the left. */
  columns: readonly { label: string; text?: boolean }[];
  rows: readonly Row[];
  /** How many rows to show before the button. */
  first?: number;
  label: string;
  /** Keeps the rows on one line everywhere, with the header for screen readers. */
  plain?: boolean;
}) {
  const [all, setAll] = useState(false);
  const more = rows.length - first;
  return (
    <>
      {/* biome-ignore-start lint/a11y/noRedundantRoles: see above */}
      <table
        aria-label={label}
        className="analytics-table"
        data-plain={plain}
        role="table"
      >
        <thead role="rowgroup">
          <tr role="row">
            {columns.map(({ label, text }) => (
              <th data-text={text} key={label} role="columnheader" scope="col">
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup">
          {rows
            .slice(0, all ? undefined : first)
            .map(({ id, name, detail, cells }) => (
              <tr key={id} role="row">
                <th role="rowheader" scope="row">
                  {name}
                  {detail && <span>{detail}</span>}
                </th>
                {cells.map((cell, index) => {
                  const { label, text } = columns[index + 1];
                  return (
                    <td
                      data-label={label}
                      data-text={text}
                      key={label}
                      role="cell"
                    >
                      {cell}
                    </td>
                  );
                })}
              </tr>
            ))}
        </tbody>
      </table>
      {/* biome-ignore-end lint/a11y/noRedundantRoles: see above */}
      {more > 0 && (
        <button
          aria-expanded={all}
          className="analytics-more"
          onClick={() => setAll(!all)}
          type="button"
        >
          {all ? "Show fewer" : `Show ${more} more`}
        </button>
      )}
    </>
  );
}

/** Bars of one color, each with its name and number. */
export function Bars({
  items,
}: {
  items: readonly { name: string; value: number }[];
}) {
  const most = Math.max(...items.map(({ value }) => value), 1);
  return (
    <dl className="bars">
      {items.map(({ name, value }) => (
        <div key={name}>
          <dt>{name}</dt>
          <dd>{number(value)}</dd>
          {value > 0 && (
            <span aria-hidden style={{ width: `${(value / most) * 100}%` }} />
          )}
        </div>
      ))}
    </dl>
  );
}
