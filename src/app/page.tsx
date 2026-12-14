import { MobileHeader } from '@/components/layout/MobileHeader';
import { formatIndex, SECTIONS } from '@/components/layout/sections';
import { Sidebar } from '@/components/layout/Sidebar';

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-ink"
      >
        본문 바로가기
      </a>
      <Sidebar />
      <MobileHeader />

      <div className="px-5 sm:px-9 lg:ml-sidebar">
        <main
          id="main"
          tabIndex={-1}
          className="mx-auto max-w-content pt-25 pb-12 outline-none lg:pt-17.5"
        >
          {/* 임시 섹션: 레이아웃·목차 이동 확인용. 6단계에서 실제 섹션으로 교체한다. */}
          {SECTIONS.map(({ id, label }, index) => (
            <section
              key={id}
              id={id}
              aria-labelledby={`${id}-title`}
              className="min-h-[80vh] scroll-mt-24 border-b border-rule py-8 lg:scroll-mt-16"
            >
              <h2 id={`${id}-title`} className="text-heading font-bold tracking-heading">
                <span className="mr-3 font-mono text-sm text-accent">{formatIndex(index + 1)}</span>
                {label}
              </h2>
            </section>
          ))}
        </main>
      </div>
    </>
  );
}
