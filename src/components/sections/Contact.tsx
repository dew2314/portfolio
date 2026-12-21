import { portfolio } from '@/data/portfolio';
import { CopyEmailButton } from '@/components/ui/CopyEmailButton';
import { ExternalLink } from '@/components/ui/ExternalLink';
import { GithubIcon } from '@/components/ui/GithubIcon';
import { ResumeLink } from '@/components/ui/ResumeLink';
import { Section, SectionHeader } from '@/components/ui/SectionHeader';

const textLink =
  'inline-flex min-h-11 items-center gap-2 text-sm font-medium text-accent hover:underline';

export function Contact() {
  const { email, github } = portfolio.profile;
  return (
    <Section id="contact" className="mt-16 sm:mt-20">
      <SectionHeader id="contact" detail="연락처" />
      <div className="mt-5 rounded-lg border border-rule bg-surface p-5 sm:p-8">
        <p className="text-2xl leading-tight font-bold tracking-heading sm:text-heading-lg">
          {portfolio.contact.message}
        </p>
        <div className="mt-3 flex flex-wrap gap-x-6">
          <CopyEmailButton
            email={email}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 text-sm font-medium text-accent"
          />
          <ExternalLink href={github} className={textLink}>
            <GithubIcon size={17} />
            {github.replace('https://', '')}
          </ExternalLink>
        </div>
        <ResumeLink variant="outline" className="mt-4" />
      </div>
    </Section>
  );
}
