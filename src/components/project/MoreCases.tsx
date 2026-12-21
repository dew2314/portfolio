'use client';

import { ChevronDown } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { ICON_STROKE } from '@/components/ui/icon';

interface MoreCasesProps {
  /** 접히는 영역 id (aria-controls 대상) */
  id: string;
  /** 접힌 케이스 수 */
  count: number;
  projectName: string;
  /** 접히는 케이스 카드들 (서버 컴포넌트로 그려서 넘긴다) */
  children: ReactNode;
}

/**
 * 문제 해결 케이스 "더 보기" 토글.
 * 접힌 케이스도 HTML에는 들어 있고 hidden으로만 숨긴다.
 */
export function MoreCases({ id, count, projectName, children }: MoreCasesProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <>
      <div id={id} hidden={!expanded} className="mt-2 space-y-2">
        {children}
      </div>
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls={id}
        onClick={() => setExpanded((value) => !value)}
        className="mt-2 flex min-h-11 w-full items-center justify-center gap-1.5 rounded-lg border border-rule text-sm font-medium text-ink-soft transition-colors hover:border-rule-strong hover:bg-surface hover:text-ink"
      >
        <span className="sr-only">{projectName} 문제 해결 </span>
        {expanded ? '접기' : `케이스 ${count}개 더 보기`}
        <ChevronDown
          aria-hidden="true"
          size={16}
          strokeWidth={ICON_STROKE}
          className={`transition-transform ${expanded ? 'rotate-180' : ''}`}
        />
      </button>
    </>
  );
}
