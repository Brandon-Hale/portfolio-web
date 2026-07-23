interface SpecRow {
  key: string;
  value: string;
}

interface SpecTableProps {
  heading: string;
  rows: SpecRow[];
}

/** Mono key/value rows under a cyan header bar. The hero's engineer spec. */
export function SpecTable({ heading, rows }: SpecTableProps) {
  return (
    <div className="panel spec">
      <p className="spec__heading mono">{heading}</p>
      <dl className="spec__rows">
        {rows.map((row) => (
          <div key={row.key} className="spec__row">
            <dt className="spec__key mono">{row.key}</dt>
            <dd className="spec__value mono">{row.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
