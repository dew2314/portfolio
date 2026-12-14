import { portfolio } from '@/data/portfolio';
import type { EducationType } from '@/types/portfolio';
import { Section, SectionHeader } from '@/components/ui/SectionHeader';

const typeLabels: Record<EducationType, string> = {
  degree: '학력',
  education: '교육',
  award: '수상',
  certificate: '자격',
};

export function Education() {
  return (
    <Section id="education" className="mt-14 sm:mt-17">
      <SectionHeader id="education" detail="학력 및 수상" />
      <ol className="mt-5">
        {portfolio.education.map(({ period, title, type }) => (
          <li
            key={title}
            className="grid grid-cols-[minmax(6.5rem,0.36fr)_1fr] gap-x-3 sm:grid-cols-[10rem_1fr] sm:gap-x-4"
          >
            <p className="pt-4 font-mono text-sm leading-6 font-medium tracking-tight text-muted">
              {period}
            </p>
            <div className="relative border-l border-rule py-3.5 pl-4 before:absolute before:top-6 before:-left-1 before:size-[7px] before:rounded-full before:bg-accent sm:pl-6">
              <p className="font-semibold">{title}</p>
              <p className="text-sm text-muted">{typeLabels[type]}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
