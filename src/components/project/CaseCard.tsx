import { formatIndex } from '@/components/layout/sections';
import { ExternalLink } from '@/components/ui/ExternalLink';
import type { ProblemCase } from '@/types/portfolio';

const fields = [
  { key: 'problem', label: '문제' },
  { key: 'cause', label: '원인' },
  { key: 'solution', label: '해결' },
  { key: 'result', label: '결과' },
] as const satisfies readonly { key: keyof ProblemCase; label: string }[];

/**
 * 문제 해결 케이스: 문제 → 원인 → 해결 → 결과를 위에서 아래로 한 줄씩 + 관련 PR.
 * 포트폴리오에서 가장 오래 읽히는 부분이라 본문 크기(16px)와 진한 색으로 둔다.
 */
export function CaseCard({ number, study }: { number: number; study: ProblemCase }) {
  return (
    <article
      className={`rounded-lg border border-rule bg-surface px-4 pt-4.5 sm:px-5.5 ${study.prUrl ? 'pb-2' : 'pb-4.5'}`}
    >
      {/* PR 링크는 누르기 쉽게 높이 44px라 글자 아래 공간이 생긴다. 그만큼 아래 여백을 줄여 위아래를 맞춘다. */}
      <h5 className="font-bold">
        <span className="mr-1.5 font-mono text-caption font-medium text-accent">
          {formatIndex(number)}
        </span>{' '}
        {study.title}
      </h5>
      <dl className="mt-3.5 space-y-1.5">
        {fields.map(({ key, label }) => (
          <div key={key} className="grid grid-cols-[auto_1fr] gap-x-4 leading-6.5">
            <dt className="font-semibold text-ink">{label}</dt>
            <dd className="min-w-0 text-ink-soft">{study[key]}</dd>
          </div>
        ))}
      </dl>
      {study.prUrl && (
        <ExternalLink
          href={study.prUrl}
          className="mt-1.5 inline-flex min-h-11 items-center gap-1.5 text-meta font-medium text-accent hover:underline"
        >
          관련 PR 보기<span className="sr-only">: {study.title}</span>
        </ExternalLink>
      )}
    </article>
  );
}
