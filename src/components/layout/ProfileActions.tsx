import { Mail } from 'lucide-react';
import { portfolio } from '@/data/portfolio';
import { externalLinkProps, NEW_TAB_NOTICE } from '@/components/ui/external';
import { GithubIcon } from '@/components/ui/GithubIcon';
import { ICON_STROKE } from '@/components/ui/icon';
import { ResumeLink } from '@/components/ui/ResumeLink';

const iconLink =
  'grid size-11 place-items-center rounded-lg text-sidebar-fg transition-colors hover:bg-sidebar-hover hover:text-white';

/** 사이드바·모바일 메뉴 하단: GitHub, 이메일, PDF 이력서 */
export function ProfileActions() {
  const { email, github } = portfolio.profile;
  return (
    <div className="border-t border-sidebar-line pt-4">
      <div className="mb-3 flex items-center gap-1.5">
        <a
          href={github}
          {...externalLinkProps}
          aria-label={`GitHub 프로필 (${NEW_TAB_NOTICE})`}
          title="GitHub 프로필 (새 창)"
          className={iconLink}
        >
          <GithubIcon />
        </a>
        <a href={`mailto:${email}`} aria-label="이메일 보내기" title={email} className={iconLink}>
          <Mail aria-hidden="true" size={20} strokeWidth={ICON_STROKE} />
        </a>
      </div>
      <ResumeLink variant="outlineDark" className="w-full" />
    </div>
  );
}
