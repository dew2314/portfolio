import { ArrowUp } from 'lucide-react';
import { portfolio } from '@/data/portfolio';
import { ICON_STROKE } from '@/components/ui/icon';

export function Footer() {
  const { name, role } = portfolio.profile;
  return (
    <footer
      data-scroll-spy-end
      className="mx-auto mt-12 flex max-w-content items-center justify-between gap-3 border-t border-rule pt-4 pb-12 text-sm text-muted"
    >
      <p>
        {name} · {role}
      </p>
      <a
        href="#about"
        aria-label="맨 위로"
        className="grid size-11 shrink-0 place-items-center rounded-lg border border-rule text-ink transition-colors hover:border-ink hover:bg-surface"
      >
        <ArrowUp aria-hidden="true" size={17} strokeWidth={ICON_STROKE} />
      </a>
    </footer>
  );
}
