export const Totals = ({
  rows,
}: {
  rows: readonly (readonly [string, string])[];
}) => (
  <dl className="amounts">
    {rows.map(([label, value]) => (
      <div key={label}>
        <dt>{label}</dt>
        <dd>{value}</dd>
      </div>
    ))}
  </dl>
);
