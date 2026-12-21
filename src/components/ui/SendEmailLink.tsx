'use client';

import { Check, Mail } from 'lucide-react';
import { useCopyToClipboard } from '@/hooks/useCopyToClipboard';
import { ICON_STROKE } from './icon';

/** 안내를 읽을 시간이 필요해 복사 배지보다 오래 보여 준다. */
const NOTICE_MS = 6000;

/**
 * 사이드바·모바일 메뉴의 "이메일 보내기" 아이콘 (mailto).
 * 메일 앱이 없으면 mailto는 아무 반응이 없고, 페이지에서 이를 알아낼 방법도 없다.
 * 그래서 누를 때 주소도 함께 복사하고, 복사되면 잠깐 체크 아이콘으로 바꾼다.
 */
export function SendEmailIconLink({ email, className }: { email: string; className?: string }) {
  const { status, copy } = useCopyToClipboard(NOTICE_MS);
  const copied = status === 'copied';

  return (
    <>
      <a
        href={`mailto:${email}`}
        onClick={() => copy(email)}
        aria-label="이메일 보내기"
        title={copied ? `주소 복사됨: ${email}` : `${email} (주소도 복사됩니다)`}
        className={className}
      >
        {copied ? (
          <Check aria-hidden="true" size={20} strokeWidth={ICON_STROKE} />
        ) : (
          <Mail aria-hidden="true" size={20} strokeWidth={ICON_STROKE} />
        )}
      </a>
      <span className="sr-only" aria-live="polite">
        {copied && '이메일 주소를 복사했습니다. 메일 앱이 열리지 않으면 붙여넣어 보내 주세요.'}
      </span>
    </>
  );
}
