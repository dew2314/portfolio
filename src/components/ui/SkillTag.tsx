'use client';

import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { tagClass } from './Tag';

/** 툴팁이 화면 가장자리에 붙지 않게 남겨 둘 여백(px) */
const EDGE_GAP = 12;

/**
 * 기술 태그 + 활용 경험 툴팁.
 * - 마우스를 올리거나, 키보드로 포커스하거나, 누르면(터치) 열린다.
 * - 툴팁 위로 마우스를 옮겨도 닫히지 않고, Esc로 닫을 수 있다 (WCAG 1.4.13).
 * - 스크린 리더는 aria-describedby로 태그 이름 뒤에 설명을 읽는다.
 * - 오른쪽 끝 태그는 툴팁이 화면 밖으로 나가지 않도록 왼쪽으로 밀어 준다.
 */
export function SkillTag({ name, note }: { name: string; note: string }) {
  const [open, setOpen] = useState(false);
  const [shift, setShift] = useState(0);
  const tooltipRef = useRef<HTMLSpanElement>(null);
  const tooltipId = useId();

  useLayoutEffect(() => {
    if (!open || !tooltipRef.current) return;
    const { right } = tooltipRef.current.getBoundingClientRect();
    const overflow = right - shift - (document.documentElement.clientWidth - EDGE_GAP);
    setShift(overflow > 0 ? overflow : 0);
    // shift는 계산 결과라서 의존성에서 뺀다 (열릴 때마다 한 번만 잰다)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [open]);

  return (
    <span
      className="relative inline-flex"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        aria-describedby={tooltipId}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onClick={() => setOpen(true)}
        className={`${tagClass} cursor-help transition-colors hover:border-rule-strong hover:bg-white hover:text-ink`}
      >
        {name}
      </button>
      {/* pt-2: 태그와 툴팁 사이를 지나갈 때도 마우스가 영역 안에 있도록 */}
      <span
        ref={tooltipRef}
        id={tooltipId}
        role="tooltip"
        hidden={!open}
        style={shift ? { transform: `translateX(-${shift}px)` } : undefined}
        className="absolute top-full left-0 z-30 pt-2"
      >
        <span className="block w-max max-w-[min(20rem,calc(100vw-2.5rem))] rounded-md bg-ink px-3 py-2 text-sm leading-snug text-white shadow-lg">
          {note}
        </span>
      </span>
    </span>
  );
}
