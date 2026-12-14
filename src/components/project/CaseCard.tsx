import { formatIndex } from '@/components/layout/sections';
import { ExternalLink } from '@/components/ui/ExternalLink';
import type { ProblemCase } from '@/types/portfolio';

const fields = [
  { key: 'problem', label: '문제' },
  { key: 'cause', label: '원인' },
  { key: 'solution', label: '해결' },
  { key: 'result', label: '결과' },
] as const satisfies readonly { key: keyof ProblemCase; label: string }[];

/** 문제 해결 케이스: [문제] [원인] [해결] [결과] + 관련 PR */
export function CaseCard({ number, study }: { number: number; study: ProblemCase }) {
  return (
    <article className="rounded-lg border border-rule bg-surface px-4 py-3.5">
      <h5 className="text-sm font-semibold">
        <span className="mr-1 font-mono text-xs font-medium text-accent">
          {formatIndex(number)}
        </span>{' '}
        {study.title}
      </h5>
      <dl className="mt-3 grid gap-x-3 gap-y-2 sm:grid-cols-2">
        {fields.map(({ key, label }) => (
          <div key={key} className="flex gap-2 text-sm text-muted">
            <dt className="shrink-0 font-semibold text-ink">[{label}]</dt>
            <dd className="min-w-0">{study[key]}</dd>
          </div>
        ))}
      </dl>
      {study.prUrl && (
        <ExternalLink
          href={study.prUrl}
          className="mt-1 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-accent hover:underline"
        >
          관련 PR 보기<span className="sr-only">: {study.title}</span>
        </ExternalLink>
      )}
    </article>
  );
}
