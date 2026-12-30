import { CopyButton } from "@repo/shared/CopyButton";

/** Values to paste somewhere else, each with its own button. */
export const CopyLines = ({
  lines,
}: {
  lines: readonly { name: string; value: string; label: string }[];
}) => (
  <dl className="copy-lines">
    {lines.map(({ name, value, label }) => (
      <div key={name}>
        <dt>{name}</dt>
        <dd>{value}</dd>
        <dd>
          <CopyButton label={label} text={value} variant="secondary" />
        </dd>
      </div>
    ))}
  </dl>
);
