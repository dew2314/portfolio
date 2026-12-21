export interface Profile {
  name: string;
  role: string;
  tagline: string;
  /** public/ 기준 경로. 파일이 없으면 이니셜 플레이스홀더를 보여 준다. */
  photo: string;
  email: string;
  github: string;
  /** public/ 기준 경로 */
}

export type HighlightIcon = 'layers' | 'git-pull-request' | 'award';

export interface Highlight {
  icon: HighlightIcon;
  label: string;
  value: string;
}

export interface About {
  /** 헤드라인을 줄 단위로 나눈 것 */
  headline: string[];
  /** accent 색으로 강조할 headline 줄 번호 (0부터 시작) */
  highlightLine: number;
  intro: string[];
  highlights: Highlight[];
}

/** degree: 학력(학위), education: 교육(부트캠프 등) */
export type EducationType = 'degree' | 'education' | 'award' | 'certificate';

export interface EducationItem {
  period: string;
  title: string;
  type: EducationType;
}

export interface SkillItem {
  name: string;
  /** 어디서 어떻게 써 봤는지 한 줄 (마우스를 올리거나 누르면 보인다) */
  note?: string;
}

export interface SkillGroup {
  category: string;
  items: SkillItem[];
}

export interface ProblemCase {
  title: string;
  problem: string;
  cause: string;
  solution: string;
  result: string;
  /** 없으면 "관련 PR 보기" 링크를 렌더링하지 않는다. */
  prUrl?: string;
}

export interface ProjectImage {
  /** public/ 기준 경로. 파일이 없으면 플레이스홀더. */
  src: string;
  /** 대체 텍스트 (프로젝트명은 화면에서 앞에 붙인다) */
  alt: string;
}

export interface Project {
  id: string;
  name: string;
  /** 프로젝트명 옆 배지 (수상 등) */
  badge?: string;
  summary: string;
  period: string;
  team: string;
  role: string;
  stack: string[];
  github: string;
  /** 썸네일 캐러셀 이미지 */
  images: ProjectImage[];
  contributions: string[];
  cases: ProblemCase[];
}

export interface Contact {
  message: string;
}

export interface Portfolio {
  profile: Profile;
  about: About;
  education: EducationItem[];
  skills: SkillGroup[];
  projects: Project[];
  contact: Contact;
}
