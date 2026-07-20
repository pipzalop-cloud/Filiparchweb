interface MetadataItem {
  label: string;
  value: string;
}

interface MetadataProps {
  items: MetadataItem[];
  className?: string;
}

/** Componente "Metadata" da Secção 20 — usado em Project Header, Notes, CV. */
export function Metadata({ items, className = "" }: MetadataProps) {
  return (
    <dl className={`flex flex-wrap gap-x-6 gap-y-2 text-meta text-stone ${className}`}>
      {items.map((item) => (
        <div key={item.label} className="flex gap-x-2">
          <dt className="uppercase tracking-wide">{item.label}</dt>
          <dd>{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
