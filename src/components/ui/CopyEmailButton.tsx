'use client';

import { Check, Copy, Mail } from 'lucide-react';
import { useCopyToClipboard } from '@/hooks/useCopyToClipboard';
import { ICON_STROKE } from './icon';

/**
 * 이메일 주소를 클립보드에 복사하는 버튼.
 * mailto 링크는 기본 메일 앱이 없으면 아무 반응이 없어서, 주소 자체는 복사로 제공한다.
 * 결과는 버튼 안 배지로 보여 주고 스크린 리더에는 aria-live로 알린다.
 */
export function CopyEmailButton({ email, className }: { email: string; className?: string }) {
  const { status, copy } = useCopyToClipboard();
  const copied = status === 'copied';

  return (
    <>
      <button type="button" onClick={() => copy(email)} className={`group ${className ?? ''}`}>
        <Mail aria-hidden="true" size={17} strokeWidth={ICON_STROKE} />
        <span className="group-hover:underline">{email}</span>
        <span className="inline-flex items-center gap-1 rounded-md border border-rule bg-white px-1.5 py-0.5 text-caption font-medium text-muted">
          {copied ? (
            <Check aria-hidden="true" size={13} strokeWidth={ICON_STROKE} />
          ) : (
            <Copy aria-hidden="true" size={13} strokeWidth={ICON_STROKE} />
          )}
          {copied ? '복사됨' : status === 'failed' ? '복사 실패' : '복사'}
        </span>
      </button>
      <span className="sr-only" aria-live="polite">
        {copied && '이메일 주소를 복사했습니다'}
        {status === 'failed' && '복사하지 못했습니다. 주소를 직접 선택해 복사해 주세요'}
      </span>
    </>
  );
}
