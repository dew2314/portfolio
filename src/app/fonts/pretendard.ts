import localFont from 'next/font/local';

// Pretendard KS X 1001 서브셋(한글 2,350자 + 라틴). 라이선스: ./Pretendard-LICENSE.txt (SIL OFL 1.1)
export const pretendard = localFont({
  src: [
    { path: './Pretendard-Regular.subset.woff2', weight: '400', style: 'normal' },
    { path: './Pretendard-Medium.subset.woff2', weight: '500', style: 'normal' },
    { path: './Pretendard-SemiBold.subset.woff2', weight: '600', style: 'normal' },
    { path: './Pretendard-Bold.subset.woff2', weight: '700', style: 'normal' },
    { path: './Pretendard-ExtraBold.subset.woff2', weight: '800', style: 'normal' },
  ],
  variable: '--font-pretendard',
  display: 'swap',
  fallback: [
    '-apple-system',
    'BlinkMacSystemFont',
    'system-ui',
    'Apple SD Gothic Neo',
    'Noto Sans KR',
    'Malgun Gothic',
    'sans-serif',
  ],
});
