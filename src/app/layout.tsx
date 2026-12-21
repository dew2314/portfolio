import type { Metadata, Viewport } from 'next';
import { pretendard } from './fonts/pretendard';
import './globals.css';

const title = '강이슬 | Frontend Developer';
const description = '화면 너머의 예외까지 살피는 프론트엔드 개발자 강이슬의 포트폴리오입니다.';

/**
 * 공유 미리보기(OG 이미지 등)에 쓰는 절대 주소의 기준.
 * Vercel은 빌드 때 운영 도메인을 VERCEL_PROJECT_PRODUCTION_URL로 넣어 준다.
 * 로컬 빌드에서는 localhost를 쓴다.
 */
const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : 'http://localhost:3000';

// OG 이미지는 같은 폴더의 opengraph-image.png(+ .alt.txt)를 Next.js가 자동으로 연결한다.
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'ko_KR',
    url: '/',
    siteName: '강이슬 포트폴리오',
    title,
    description,
  },
  twitter: { card: 'summary_large_image', title, description },
};

export const viewport: Viewport = {
  themeColor: '#121212',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="ko" className={`${pretendard.variable} antialiased`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
