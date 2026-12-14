import { Award, GitPullRequest, Layers, type LucideIcon } from 'lucide-react';
import { portfolio } from '@/data/portfolio';
import type { HighlightIcon } from '@/types/portfolio';
import { ICON_STROKE } from '@/components/ui/icon';
import { Section, SectionEyebrow } from '@/components/ui/SectionHeader';

const highlightIcons: Record<HighlightIcon, LucideIcon> = {
  layers: Layers,
  'git-pull-request': GitPullRequest,
  award: Award,
};

export function About() {
  const { headline, highlightLine, intro, highlights } = portfolio.about;
  return (
    <Section id="about">
      <SectionEyebrow
        id="about"
        bordered
        aside={
          <span className="flex items-center gap-2 text-muted">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
            Frontend Portfolio
          </span>
        }
      />

      <h1
        id="about-title"
        className="mt-7 text-display font-extrabold tracking-display sm:mt-8 sm:text-display-md lg:text-display-lg"
      >
        {headline.map((line, index) => (
          <span key={line} className={`block ${index === highlightLine ? 'text-accent' : ''}`}>
            {/* 줄 끝 공백: 스크린 리더가 다음 줄과 붙여 읽지 않도록 */}
            {line}{' '}
          </span>
        ))}
      </h1>

      <div className="mt-6 space-y-1 text-muted sm:mt-7">
        {intro.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <ul className="mt-7 grid gap-2.5 sm:mt-8 sm:grid-cols-3 sm:gap-3.5">
        {highlights.map(({ icon, label, value }) => {
          const Icon = highlightIcons[icon];
          return (
            <li
              key={label}
              className="flex items-center gap-3.5 rounded-lg border border-rule bg-surface px-4 py-3 sm:min-h-28 sm:flex-col sm:items-start sm:justify-center sm:gap-2 sm:px-4.5"
            >
              <span className="grid size-8 shrink-0 place-items-center rounded-md bg-accent-soft text-accent">
                <Icon aria-hidden="true" size={18} strokeWidth={ICON_STROKE} />
              </span>
              <div>
                <p className="font-mono text-xs leading-5 font-medium tracking-widest text-muted">
                  {label}
                </p>
                <p className="leading-6 font-bold">{value}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
