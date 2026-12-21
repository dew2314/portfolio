import { Award } from 'lucide-react';
import { buttonClass } from '@/components/ui/button';
import { ExternalLink } from '@/components/ui/ExternalLink';
import { GithubIcon } from '@/components/ui/GithubIcon';
import { ICON_STROKE } from '@/components/ui/icon';
import { TagList } from '@/components/ui/Tag';
import { publicFileExists } from '@/lib/public-file';
import type { Project } from '@/types/portfolio';
import { CaseCard } from './CaseCard';
import { MoreCases } from './MoreCases';
import { ThumbnailCarousel, type Slide } from './ThumbnailCarousel';

/** 처음부터 펼쳐 보여 줄 문제 해결 케이스 수. 나머지는 "더 보기"로 접는다. */
const VISIBLE_CASES = 2;

interface ProjectCardProps {
  project: Project;
  /** 프로젝트 순번 (1부터) */
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const titleId = `project-${project.id}-title`;
  const slides: Slide[] = project.images.map(({ src, alt }) => ({
    src,
    alt: `${project.name} ${alt}`,
    caption: alt,
    exists: publicFileExists(src),
  }));
  const visibleCases = project.cases.slice(0, VISIBLE_CASES);
  const foldedCases = project.cases.slice(VISIBLE_CASES);
  const metadata = [
    { label: '기간', value: project.period },
    { label: '팀 구성', value: project.team },
    { label: '역할', value: project.role, wide: true },
  ];

  return (
    <article
      aria-labelledby={titleId}
      className="overflow-hidden rounded-lg border border-rule bg-white"
    >
      <ThumbnailCarousel projectName={project.name} index={index} slides={slides} />

      <div className="p-5 sm:p-7">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <h3 id={titleId} className="text-project-title font-bold tracking-tight">
            {project.name}
          </h3>
          {project.badge && (
            <p className="inline-flex items-center gap-1.5 rounded-md border border-accent/25 bg-accent-soft px-2.5 py-0.5 text-xs leading-5 font-semibold text-accent-strong">
              <Award aria-hidden="true" size={14} strokeWidth={ICON_STROKE} />
              {project.badge}
            </p>
          )}
        </div>
        <p className="mt-2 text-muted">{project.summary}</p>

        {/* 모바일: 기간·팀 구성은 나란히, 글이 긴 역할은 한 줄 전체. sm 이상: 세 칸 */}
        <dl className="mt-5 grid grid-cols-[3fr_2fr] gap-2 sm:grid-cols-3">
          {metadata.map(({ label, value, wide }) => (
            <div
              key={label}
              className={`rounded-lg border border-rule bg-surface px-4 py-3 text-sm ${wide ? 'col-span-2 sm:col-span-1' : ''}`}
            >
              <dt className="font-semibold">{label}</dt>
              <dd className="mt-0.5 text-muted">{value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-4">
          <TagList items={project.stack} label={`${project.name} 사용 기술`} />
        </div>

        <ExternalLink href={project.github} className={buttonClass('outline', 'mt-4')}>
          <GithubIcon size={17} />
          <span className="sr-only">{project.name} </span>
          GitHub
          <span className="sr-only"> 저장소</span>
        </ExternalLink>

        <div className="mt-6 border-t border-rule pt-5">
          <h4 className="font-bold">주요 기여</h4>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-muted">
            {project.contributions.map((contribution) => (
              <li key={contribution}>{contribution}</li>
            ))}
          </ul>
        </div>

        <div className="mt-6 border-t border-rule pt-5">
          <h4 className="mb-3 font-bold">문제 해결</h4>
          <div className="space-y-2">
            {visibleCases.map((study, position) => (
              <CaseCard key={study.title} number={position + 1} study={study} />
            ))}
          </div>
          {foldedCases.length > 0 && (
            <MoreCases
              id={`project-${project.id}-more-cases`}
              count={foldedCases.length}
              projectName={project.name}
            >
              {foldedCases.map((study, position) => (
                <CaseCard key={study.title} number={VISIBLE_CASES + position + 1} study={study} />
              ))}
            </MoreCases>
          )}
        </div>
      </div>
    </article>
  );
}
