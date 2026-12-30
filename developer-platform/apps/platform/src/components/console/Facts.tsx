/** Terms and their values, in a dialog or on a page. */
export const Facts = ({
  rows,
}: {
  rows: readonly (readonly [string, string])[];
}) => (
  <dl className="facts">
    {rows.map(([term, value]) => (
      <div key={term}>
        <dt>{term}</dt>
        <dd>{value}</dd>
      </div>
    ))}
  </dl>
);
