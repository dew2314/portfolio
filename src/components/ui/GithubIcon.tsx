import { ICON_STROKE } from './icon';

/** lucide-react에서 브랜드 아이콘이 빠져, lucide와 같은 스타일의 GitHub 아이콘을 직접 둔다. */
export function GithubIcon({ size = 20 }: { size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={ICON_STROKE}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0"
    >
      <path d="M9 19c-4.3 1.3-4.3-2.2-6-2.7m12 5v-3.4a3 3 0 0 0-.8-2.3c2.7-.3 5.5-1.3 5.5-6a4.7 4.7 0 0 0-1.2-3.3 4.3 4.3 0 0 0-.1-3.3s-1-.3-3.4 1.2a13.3 13.3 0 0 0-6 0C6.6 2.7 5.6 3 5.6 3a4.3 4.3 0 0 0-.1 3.3 4.7 4.7 0 0 0-1.2 3.3c0 4.7 2.8 5.7 5.5 6a3 3 0 0 0-.8 2.3v3.4" />
    </svg>
  );
}
