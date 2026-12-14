import { Download } from 'lucide-react';
import { portfolio } from '@/data/portfolio';
import { buttonClass, type ButtonVariant } from './button';
import { ICON_STROKE } from './icon';

interface ResumeLinkProps {
  variant: Extract<ButtonVariant, 'outline' | 'outlineDark'>;
  className?: string;
}

export function ResumeLink({ variant, className }: ResumeLinkProps) {
  const { name, resumePdf } = portfolio.profile;
  return (
    <a href={resumePdf} download={`${name}-이력서.pdf`} className={buttonClass(variant, className)}>
      <Download aria-hidden="true" size={17} strokeWidth={ICON_STROKE} />
      PDF 이력서 다운로드
    </a>
  );
}
