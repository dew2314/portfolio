import type { Metadata } from 'next';
import { pretendard } from './fonts/pretendard';
import './globals.css';

export const metadata: Metadata = {
  title: '강이슬 | Frontend Developer',
  description: '화면 너머의 예외까지 살피는 프론트엔드 개발자 강이슬의 포트폴리오입니다.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="ko" className={`${pretendard.variable} antialiased`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
