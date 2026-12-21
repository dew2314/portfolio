import { portfolio } from '@/data/portfolio';
import { Section, SectionEyebrow } from '@/components/ui/SectionHeader';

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

      <ul className="mt-7 flex flex-col gap-1.5 border-t border-rule pt-5 font-semibold sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-3 sm:gap-y-1">
        {highlights.map((item, index) => (
          <li key={item} className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className={`size-1 shrink-0 rounded-full bg-accent ${index === 0 ? 'sm:hidden' : ''}`}
            />
            {item}
          </li>
        ))}
      </ul>
    </Section>
  );
}
