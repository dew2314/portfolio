import { Mail } from 'lucide-react';
import { portfolio } from '@/data/portfolio';
import { buttonClass } from '@/components/ui/button';
import { ExternalLink } from '@/components/ui/ExternalLink';
import { GithubIcon } from '@/components/ui/GithubIcon';
import { ICON_STROKE } from '@/components/ui/icon';
import { ResumeLink } from '@/components/ui/ResumeLink';
import { Section, SectionHeader } from '@/components/ui/SectionHeader';

const textLink =
  'inline-flex min-h-11 items-center gap-2 text-sm font-medium text-accent hover:underline';

export function Contact() {
  const { email, github } = portfolio.profile;
  const mailto = `mailto:${email}`;
  return (
    <Section id="contact" className="mt-16 sm:mt-20">
      <SectionHeader id="contact" detail="연락처" />
      <div className="mt-5 rounded-lg border border-rule bg-surface p-5 sm:p-8">
        <p className="text-2xl leading-tight font-bold tracking-heading sm:text-heading-lg">
          {portfolio.contact.message}
        </p>
        <div className="mt-3 flex flex-wrap gap-x-6">
          <a href={mailto} className={textLink}>
            <Mail aria-hidden="true" size={17} strokeWidth={ICON_STROKE} />
            {email}
          </a>
          <ExternalLink href={github} className={textLink}>
            <GithubIcon size={17} />
            {github.replace('https://', '')}
          </ExternalLink>
        </div>
        <div className="mt-4 flex flex-wrap gap-2.5">
          <a href={mailto} className={buttonClass('primary')}>
            <Mail aria-hidden="true" size={17} strokeWidth={ICON_STROKE} />
            이메일 보내기
          </a>
          <ResumeLink variant="outline" />
        </div>
      </div>
    </Section>
  );
}
