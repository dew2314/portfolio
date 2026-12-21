import type { ReactNode } from 'react';
import { formatIndex, SECTIONS, type SectionId } from '@/components/layout/sections';

function sectionInfo(id: SectionId) {
  const index = SECTIONS.findIndex((section) => section.id === id);
  return { number: formatIndex(index + 1), label: SECTIONS[index].label };
}

interface EyebrowProps {
  id: SectionId;
  /** 오른쪽에 붙는 보조 표시 */
  aside?: ReactNode;
  bordered?: boolean;
  /** 스크린 리더에 읽힐 때 붙일 id (About처럼 이 줄이 섹션 이름일 때) */
  labelId?: string;
}

/** "01 / ABOUT" 형식의 섹션 상단 줄 */
export function SectionEyebrow({ id, aside, bordered = false, labelId }: EyebrowProps) {
  const { number, label } = sectionInfo(id);
  return (
    <div
      className={`flex items-center justify-between gap-3 font-mono text-caption font-medium tracking-eyebrow uppercase ${bordered ? 'border-b border-rule pb-3.5' : ''}`}
    >
      <p id={labelId} className="flex items-center gap-2.5">
        <span className="text-accent">{number}</span>{' '}
        <span aria-hidden="true" className="text-muted">
          /
        </span>{' '}
        {label}
      </p>
      {aside}
    </div>
  );
}

/**
 * 섹션 헤더: "0N / NAME" 줄 + 큰 제목(h2) + 오른쪽 설명.
 * 위 줄은 제목과 내용이 겹치므로 스크린 리더에서는 숨기고 h2만 읽힌다.
 */
export function SectionHeader({ id, detail }: { id: SectionId; detail?: string }) {
  const { label } = sectionInfo(id);
  return (
    <div>
      <div aria-hidden="true">
        <SectionEyebrow id={id} />
      </div>
      <div className="mt-3 flex flex-wrap items-end justify-between gap-x-4 gap-y-2 border-b border-rule pb-4">
        <h2
          id={`${id}-title`}
          className="text-heading font-bold tracking-heading sm:text-heading-lg"
        >
          {label}
        </h2>
        {detail && <p className="text-sm leading-6 text-muted">{detail}</p>}
      </div>
    </div>
  );
}

/** 섹션 공통 래퍼: id, 제목 연결, 스크롤 여백(모바일은 html의 scroll-padding-top이 고정 헤더 높이를 더한다) */
export function Section({
  id,
  labelledBy = `${id}-title`,
  className = '',
  children,
}: {
  id: SectionId;
  labelledBy?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`scroll-mt-8 lg:scroll-mt-16 ${className}`}
    >
      {children}
    </section>
  );
}
