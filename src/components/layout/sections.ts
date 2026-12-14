/** 목차와 섹션 id. 순서가 곧 목차 순서이자 섹션 번호(01~05)다. */
export const SECTIONS = [
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education & Award' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
] as const;

export type SectionId = (typeof SECTIONS)[number]['id'];

/** 1 → "01" */
export function formatIndex(value: number): string {
  return String(value).padStart(2, '0');
}
