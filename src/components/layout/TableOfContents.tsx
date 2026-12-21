'use client';

import { useScrollSpy } from '@/hooks/useScrollSpy';
import { formatIndex, SECTIONS } from './sections';

const SECTION_IDS = SECTIONS.map(({ id }) => id);

/**
 * 목차. 스크롤 스파이로 지금 보고 있는 섹션에 aria-current="true"를 달고,
 * 스타일도 이 속성 하나로 결정한다.
 * 링크 이동 시 부드러운 스크롤은 globals.css의 scroll-behavior에서 처리한다
 * (동작 줄이기 설정이면 즉시 이동).
 */
export function TableOfContents() {
  const active = useScrollSpy(SECTION_IDS, { endSelector: '[data-scroll-spy-end]' });

  return (
    <nav aria-label="목차">
      <ul className="space-y-1">
        {SECTIONS.map(({ id, label }, index) => (
          <li key={id}>
            <a
              href={`#${id}`}
              aria-current={id === active ? 'true' : undefined}
              className="group relative flex min-h-12 items-center gap-3.5 rounded-md px-3.5 text-nav font-medium text-sidebar-fg-muted transition-colors hover:bg-sidebar-hover hover:text-white aria-[current=true]:bg-sidebar-hover aria-[current=true]:text-white aria-[current=true]:before:absolute aria-[current=true]:before:inset-y-2.5 aria-[current=true]:before:left-0 aria-[current=true]:before:w-[3px] aria-[current=true]:before:rounded-full aria-[current=true]:before:bg-accent"
            >
              <span className="font-mono text-caption text-sidebar-fg-subtle tabular-nums group-aria-[current=true]:text-white">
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
      className="mb-2 px-3.5 font-mono text-caption font-medium tracking-label text-sidebar-fg-muted"
    >
      ON THIS PAGE
    </p>
  );
}
