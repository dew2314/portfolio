import { ArrowUpRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { externalLinkProps, NEW_TAB_NOTICE } from './external';
import { ICON_STROKE } from './icon';

interface ExternalLinkProps {
  href: string;
  className?: string;
  children: ReactNode;
  /** 링크 끝의 ↗ 아이콘 크기 */
  iconSize?: number;
}

/**
 * 새 창으로 여는 외부 링크.
 * 화면에는 ↗ 아이콘, 스크린 리더에는 "(새 창에서 열림)"으로 알린다.
 */
export function ExternalLink({ href, className, children, iconSize = 14 }: ExternalLinkProps) {
  return (
    <a href={href} {...externalLinkProps} className={className}>
      {children}
      <ArrowUpRight aria-hidden="true" size={iconSize} strokeWidth={ICON_STROKE} />
      <span className="sr-only"> ({NEW_TAB_NOTICE})</span>
    </a>
  );
}
