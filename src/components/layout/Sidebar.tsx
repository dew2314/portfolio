import { portfolio } from '@/data/portfolio';
import { ProfilePhoto } from '@/components/ui/ProfilePhoto';
import { ProfileActions } from './ProfileActions';
import { TableOfContents, TableOfContentsLabel } from './TableOfContents';

/** 데스크톱(≥1024px) 왼쪽 고정 사이드바 */
export function Sidebar() {
  const { name, role, tagline } = portfolio.profile;
  return (
    <header className="fixed inset-y-0 left-0 z-20 hidden w-sidebar overflow-y-auto bg-sidebar text-white [--focus-ring:var(--color-white)] lg:block">
      <div className="flex min-h-full flex-col px-7 pt-9 pb-7">
        <ProfilePhoto size="lg" />
        <div className="mt-5">
          <p className="text-name font-bold tracking-name">{name}</p>
          <p className="mt-2.5 text-nav font-semibold text-sidebar-fg">{role}</p>
          <p className="mt-4 text-sm leading-6 text-sidebar-fg-muted">{tagline}</p>
        </div>
        <div className="mt-9 border-t border-sidebar-line pt-5">
          <TableOfContentsLabel />
          <TableOfContents />
        </div>
        <div className="mt-auto pt-10">
          <ProfileActions />
        </div>
      </div>
    </header>
  );
}
