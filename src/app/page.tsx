// 임시 페이지: 디자인 토큰 확인용. 5단계(레이아웃)에서 교체한다.
const swatches = [
  'bg-accent',
  'bg-accent-strong',
  'bg-accent-soft',
  'bg-ink',
  'bg-ink-soft',
  'bg-muted',
  'bg-subtle',
  'bg-rule',
  'bg-rule-strong',
  'bg-surface',
  'bg-surface-sunken',
  'bg-sidebar',
  'bg-sidebar-hover',
  'bg-sidebar-line',
  'bg-sidebar-avatar',
  'bg-sidebar-button-line',
  'bg-sidebar-fg',
  'bg-sidebar-fg-muted',
  'bg-sidebar-fg-subtle',
];

export default function Home() {
  return (
    <main className="mx-auto max-w-content p-8">
      <h1 className="text-display font-extrabold tracking-display sm:text-display-md lg:text-display-lg">
        데이터가 바뀌는 순간과 <span className="text-accent">프론트엔드 개발자</span>
      </h1>
      <p className="mt-4 text-heading font-bold tracking-heading sm:text-heading-lg">
        Section heading
      </p>
      <p className="text-project-title font-bold">Project title</p>
      <p className="text-name font-bold tracking-name">강이슬</p>
      <p className="text-nav font-medium">Navigation 15px</p>
      <p className="font-mono text-xs tracking-eyebrow text-muted uppercase">01 / About</p>
      <p className="font-mono text-xs tracking-label text-muted">ON THIS PAGE</p>
      <ul className="mt-6 grid grid-cols-4 gap-2 sm:grid-cols-6">
        {swatches.map((swatch) => (
          <li key={swatch} className="text-xs text-muted">
            <span className={`block h-10 rounded-md border border-rule ${swatch}`} />
            {swatch.replace('bg-', '')}
          </li>
        ))}
      </ul>
      <div className="mt-6 flex gap-4 bg-sidebar p-4 [--focus-ring:var(--color-white)]">
        <span className="size-avatar rounded-full bg-sidebar-avatar" />
        <button
          type="button"
          className="rounded-lg border border-sidebar-button-line px-3 text-white"
        >
          포커스 링(흰색)
        </button>
      </div>
      <button type="button" className="mt-4 rounded-lg border border-rule-strong px-3">
        포커스 링(accent)
      </button>
      <div className="mt-4 h-header w-sidebar bg-surface-sunken" />
    </main>
  );
}
