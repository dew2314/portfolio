import localFont from 'next/font/local';

// Pretendard Variable(굵기 45~920을 파일 하나로). 사이트에서 쓰는 글자만 남긴 서브셋이다(scripts/subset-fonts.mjs가 생성, prebuild에서 자동 실행).
// 원본(가변 폰트 전체)은 assets/fonts에 있다. 라이선스: ./Pretendard-LICENSE.txt (SIL OFL 1.1)
export const pretendard = localFont({
  src: './PretendardVariable.woff2',
  weight: '45 920',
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
