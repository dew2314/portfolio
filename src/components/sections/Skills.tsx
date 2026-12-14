import { portfolio } from '@/data/portfolio';
import { Section, SectionHeader } from '@/components/ui/SectionHeader';
import { TagList } from '@/components/ui/Tag';

export function Skills() {
  return (
    <Section id="skills" className="mt-16 sm:mt-20">
      <SectionHeader id="skills" detail="기술 스택" />
      <dl className="mt-3">
        {portfolio.skills.map(({ category, items }) => (
          <div
            key={category}
            className="grid gap-2 border-b border-rule py-3.5 sm:grid-cols-[9.25rem_1fr] sm:items-center"
          >
            <dt className="text-sm font-semibold">{category}</dt>
            <dd>
              <TagList items={items} />
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
