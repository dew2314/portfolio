import { portfolio } from '@/data/portfolio';
import { Section, SectionHeader } from '@/components/ui/SectionHeader';
import { SkillTag } from '@/components/ui/SkillTag';
import { tagClass } from '@/components/ui/Tag';

export function Skills() {
  return (
    <Section id="skills" className="mt-16 sm:mt-20">
      <SectionHeader id="skills" detail="기술 스택" />
      <p className="mt-3 text-sm text-muted">
        기술을 누르거나 마우스를 올리면 어디서 어떻게 썼는지 볼 수 있습니다.
      </p>
      <dl className="mt-1">
        {portfolio.skills.map(({ category, items }) => (
          <div
            key={category}
            className="grid gap-2 border-b border-rule py-3.5 sm:grid-cols-[9.25rem_1fr] sm:items-center"
          >
            <dt className="text-sm font-semibold">{category}</dt>
            <dd>
              <ul className="flex flex-wrap gap-1.5">
                {items.map(({ name, note }) => (
                  <li key={name} className="flex">
                    {note ? (
                      <SkillTag name={name} note={note} />
                    ) : (
                      <span className={tagClass}>{name}</span>
                    )}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
