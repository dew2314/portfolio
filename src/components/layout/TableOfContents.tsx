import { formatIndex, SECTIONS } from './sections';

/**
 * 목차. 현재 섹션 표시는 aria-current="true" 하나로 스타일까지 결정한다.
 * (스크롤 스파이는 7단계에서 연결)
 */
export function TableOfContents() {
  return (
    <nav aria-label="목차">
      <ul className="space-y-1">
        {SECTIONS.map(({ id, label }, index) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className="group relative flex min-h-12 items-center gap-3.5 rounded-md px-3.5 text-nav font-medium text-sidebar-fg-muted transition-colors hover:bg-sidebar-hover hover:text-white aria-[current=true]:bg-sidebar-hover aria-[current=true]:text-white aria-[current=true]:before:absolute aria-[current=true]:before:inset-y-2.5 aria-[current=true]:before:left-0 aria-[current=true]:before:w-[3px] aria-[current=true]:before:rounded-full aria-[current=true]:before:bg-accent"
            >
              <span className="font-mono text-xs text-sidebar-fg-subtle tabular-nums group-aria-[current=true]:text-white">
                {formatIndex(index + 1)}
              </span>
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** 목차 위 "ON THIS PAGE" 라벨 */
export function TableOfContentsLabel() {
  return (
    <p
      aria-hidden="true"
      className="mb-2 px-3.5 font-mono text-xs font-medium tracking-label text-sidebar-fg-muted"
    >
      ON THIS PAGE
    </p>
  );
}
