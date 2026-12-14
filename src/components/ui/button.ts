const base =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border px-3.5 py-2 text-sm font-semibold transition-colors';

const variants = {
  /** 흰 배경 위 외곽선 버튼 */
  outline: 'border-rule-strong bg-white text-ink hover:border-ink hover:bg-surface',
  /** 어두운 면(사이드바) 위 외곽선 버튼 */
  outlineDark: 'border-sidebar-button-line text-white hover:border-white hover:bg-sidebar-hover',
  /** 강조 버튼 */
  primary: 'border-accent bg-accent text-white hover:border-accent-strong hover:bg-accent-strong',
} as const;

export type ButtonVariant = keyof typeof variants;

/** <a>와 <button>에 같이 쓰는 버튼 클래스 */
export function buttonClass(variant: ButtonVariant, extra = ''): string {
  return `${base} ${variants[variant]} ${extra}`.trim();
}
