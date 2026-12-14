/** 기술 태그 목록 */
export function TagList({ items, label }: { items: string[]; label?: string }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <li
          key={item}
          className="inline-flex items-center rounded-md border border-rule bg-surface-sunken px-2.5 py-0.5 text-sm leading-6 font-medium text-ink-soft"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
