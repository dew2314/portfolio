import { portfolio } from '@/data/portfolio';
import { ProfilePhoto } from '@/components/ui/ProfilePhoto';
import { MobileMenu } from './MobileMenu';
import { ProfileActions } from './ProfileActions';
import { TableOfContents, TableOfContentsLabel } from './TableOfContents';

/** 모바일(<1024px) 상단 고정 헤더 + 전체 화면 목차 */
export function MobileHeader() {
  const { name } = portfolio.profile;
  return (
    <header className="fixed inset-x-0 top-0 z-20 flex h-header items-center justify-between border-b border-sidebar-line bg-sidebar px-5 text-white [--focus-ring:var(--color-white)] lg:hidden">
      <a
        href="#about"
        className="flex min-h-11 items-center gap-2 text-lg font-bold tracking-tight"
      >
        <ProfilePhoto size="sm" decorative />
        {name}
      </a>
      <MobileMenu name={name}>
        <TableOfContentsLabel />
        <TableOfContents />
        <div className="mt-auto pt-10">
          <ProfileActions />
        </div>
      </MobileMenu>
    </header>
  );
}
