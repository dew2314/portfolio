import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'

const email = 'dltmf2314@naver.com'
const github = 'https://github.com/dew2314'
const resume = `${import.meta.env.BASE_URL}resume.pdf`
const profilePhoto = `${import.meta.env.BASE_URL}profile-kang-iseul.jpg`

const sections = [
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education & Award' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
] as const
type SectionId = (typeof sections)[number]['id']
type IconName = 'github' | 'mail' | 'download' | 'external' | 'menu' | 'close' | 'layers' | 'pull' | 'award' | 'image' | 'chevron' | 'arrow'

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, ReactNode> = {
    github: <path d="M9 19c-4.3 1.3-4.3-2.2-6-2.7m12 5v-3.4a3 3 0 0 0-.8-2.3c2.7-.3 5.5-1.3 5.5-6a4.7 4.7 0 0 0-1.2-3.3 4.3 4.3 0 0 0-.1-3.3s-1-.3-3.4 1.2a13.3 13.3 0 0 0-6 0C6.6 2.7 5.6 3 5.6 3a4.3 4.3 0 0 0-.1 3.3 4.7 4.7 0 0 0-1.2 3.3c0 4.7 2.8 5.7 5.5 6a3 3 0 0 0-.8 2.3v3.4" />,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
    download: <><path d="M12 3v12m-4-4 4 4 4-4M4 16v4h16v-4" /></>,
    external: <path d="M7 17 17 7M7 7h10v10" />,
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    layers: <path d="m12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5" />,
    pull: <><circle cx="6" cy="5" r="2" /><circle cx="6" cy="19" r="2" /><circle cx="18" cy="19" r="2" /><path d="M6 7v10m12 0V9a4 4 0 0 0-4-4h-2m2-2-2 2 2 2" /></>,
    award: <><circle cx="12" cy="9" r="5" /><path d="m8.5 13-2 8 5.5-3 5.5 3-2-8" /></>,
    image: <><rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="8.5" cy="9" r="1.5" /><path d="m21 16-5-5-8 9" /></>,
    chevron: <path d="m6 9 6 6 6-6" />,
    arrow: <path d="M12 20V4m-6 6 6-6 6 6" />,
  }
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">{paths[name]}</svg>
}

const highlights: { icon: IconName; caption: string; value: string }[] = [
  { icon: 'layers', caption: 'PROJECTS', value: '팀 프로젝트 3개' },
  { icon: 'pull', caption: 'COLLABORATION', value: 'PR 기반 협업' },
  { icon: 'award', caption: 'AWARD', value: 'KT Cloud TECH UP 우수상' },
]

const skills = [
  ['Language', 'TypeScript', 'JavaScript', 'HTML', 'CSS'],
  ['Framework', 'React', 'Next.js'],
  ['State · Data', 'TanStack Query', 'Zustand', 'React Hook Form', 'Zod'],
  ['UI', 'Tailwind CSS', 'Headless UI', 'Storybook'],
  ['Backend', 'Supabase', 'PostgreSQL'],
  ['Quality', 'Vitest', 'ESLint', 'Prettier', 'Husky', 'GitHub Actions'],
  ['Collaboration', 'Git', 'GitHub', 'CodeRabbit', 'Figma'],
]

const caseLabels = ['문제', '원인', '해결', '결과'] as const

type CaseStudy = {
  title: string
  details: Partial<Record<(typeof caseLabels)[number], string>>
}

type Project = {
  name: string
  award?: string
  githubUrl?: string
  screenshots?: [Screenshot, Screenshot, Screenshot]
  description: string
  period: string
  team: string
  role: string
  technologies: string[]
  contributions: string[]
  cases: (CaseStudy & { details: Required<CaseStudy['details']> })[]
}

type Screenshot = { src: string; alt: string }

const placeholderCases: CaseStudy[] = Array.from({ length: 3 }, () => ({ title: '케이스 제목', details: {} }))

const pickma: Project = {
  name: '픽마',
  description: '마감 임박 할인 상품을 예약하고 픽업하는 로컬 커머스',
  period: '2026.04 – 2026.06',
  team: '3명',
  role: '판매자 백오피스 전반, 공통 컴포넌트',
  technologies: ['Next.js', 'TypeScript', 'TanStack Query', 'React Hook Form', 'Zod', 'Zustand', 'Tailwind CSS', 'Headless UI', 'Storybook', 'Supabase'],
  contributions: [
    '주문 관리: 수락·취소·환불, 상태별 통계 카드, 필터·검색, 서버 사이드 페이지네이션',
    '상품·메뉴 관리: 테이블, 일괄 판매 등록·삭제',
    '가게 등록 다단계 폼, 가게 정보 관리, 매출 통계 대시보드',
    '공통 컴포넌트: Input, Pagination, Modal, Section',
    'PWA 앱 래핑(서비스 워커, 푸시 알림)',
  ],
  cases: [
    {
      title: '신청 취소 경합 상황',
      details: {
        문제: '상태 조회 후 삭제하는 사이 심사 상태가 바뀌면 승인·반려된 신청까지 삭제될 수 있음',
        원인: '조회와 삭제가 따로 실행되어, 삭제하는 순간의 상태를 다시 확인하지 않음',
        해결: '삭제 쿼리에 대기 상태 조건 추가, 상태가 바뀌면 취소 불가 예외 처리',
        결과: '이미 심사된 신청은 삭제되지 않으며, PR 리뷰를 반영해 경합 상황을 테스트로 검증',
      },
    },
    {
      title: '흩어진 쿼리 키와 캐시 무효화 규칙',
      details: {
        문제: '기능이 늘며 쿼리 키·무효화 규칙이 여러 훅에 분산',
        원인: '훅마다 쿼리 키를 직접 작성해 어떤 캐시가 함께 갱신되는지 한눈에 알기 어려움',
        해결: 'Query Key Factory와 계층형 키로 통합, 리뷰 반영해 admin 네임스페이스 분리·prefix 통일',
        결과: '키와 무효화 범위를 한곳에서 관리하고, queryKey 형식 검증 테스트로 실수를 방지',
      },
    },
    {
      title: '주문 관리 데이터 왜곡',
      details: {
        문제: '필터를 바꿔도 페이지가 초기화되지 않고, 전체 주문 수가 필터에 따라 왜곡됨',
        원인: '페이지 상태가 필터와 연결되지 않았고, 전체 수를 필터가 걸린 목록 결과로 계산함',
        해결: '필터 변경 시 페이지 초기화, 전체 카운트용 쿼리 분리',
        결과: '필터를 바꾸면 첫 페이지부터 보이고, 전체 주문 수는 필터와 관계없이 정확하게 표시',
      },
    },
    {
      title: '이미지 미리보기 메모리 누수',
      details: {
        문제: '업로드 미리보기 blob URL이 해제되지 않음',
        원인: '이미지를 바꾸거나 화면을 떠날 때 이전 blob URL을 해제하지 않았고, state로 관리해 정리 시점이 어긋남',
        해결: 'cleanup 추가, ref로 관리하고 제출할 URL은 해제 대상에서 제외',
        결과: '교체·이탈 시 메모리가 해제되고, 제출할 이미지는 그대로 유지',
      },
    },
    {
      title: '접근성 개선',
      details: {
        문제: '키보드·스크린 리더 사용자는 입력 오류, 파일 업로드, 처리 결과를 알기 어려움',
        원인: '화면에 보이는 표시만 있고 label 연결과 aria 속성이 부족함',
        해결: 'Input aria 속성·label 연결, 파일 업로드 키보드 조작, aria-live 결과 안내, 에러 화면 role=alert, focus-visible 정리',
        결과: '키보드와 스크린 리더로도 입력 상태와 처리 결과를 알 수 있도록 개선',
      },
    },
  ],
}

const menherring: Project = {
  name: '멘헤링',
  description: '학습 로드맵과 퀴즈로 공부하고 보상을 받는 프론트엔드 학습 동기부여 PWA',
  period: '2026.07',
  team: '4명',
  role: '학습 탭 전체(로드맵·퀴즈·결과), 친구 랭킹',
  technologies: ['Next.js', 'TypeScript', 'TanStack Query', 'Supabase', 'PostgreSQL'],
  contributions: [
    '학습 로드맵, 레슨 퀴즈, 결과 화면(성공·실패·시간 초과)',
    '난이도별 잠금, 현재 스테이지 자동 스크롤',
    '첫 클리어 XP·코인 보상, 학습 리마인더 알림',
    '커리큘럼·스테이지·퀴즈 API 연동, 친구 랭킹 실데이터 연동',
  ],
  cases: [
    {
      title: '진행도 경쟁 조건(TOCTOU)',
      details: {
        문제: '요청이 겹치면 레벨별 학습 진행도가 잘못 갱신됨',
        원인: '진행도를 조회한 뒤 갱신하는 사이에 다른 요청이 끼어듦',
        해결: '진행도 전진 로직의 갱신 조건 수정',
        결과: '요청이 겹쳐도 진행도가 한 번만 반영됨',
      },
    },
    {
      title: '보상 중복 획득 취약점',
      details: {
        문제: '같은 문제 ID를 반복 제출해 보상을 여러 번 받을 수 있음',
        원인: '제출된 답안과 이미 받은 보상인지를 서버에서 검증하지 않음',
        해결: 'Supabase RPC 갱신 조건 수정, 서버 측 답안 검증 추가',
        결과: '잘못된 요청이 진행도와 보상에 반영되지 않음',
      },
    },
    {
      title: '에러가 무한 로딩처럼 보이는 문제',
      details: {
        문제: '진행도 조회에 실패하면 로딩 화면에 머묾',
        원인: '화면 분기 순서 오류, 학습 API 3종의 응답 형식 불일치',
        해결: '분기 순서 수정, 응답 형식 통일',
        결과: '조회에 실패하면 에러 상태가 정상적으로 표시됨',
      },
    },
    {
      title: '다음 난이도로 승급되지 않는 문제',
      details: {
        문제: '커리큘럼을 전부 클리어해도 다음 난이도로 넘어가지 않음',
        원인: '복습으로 다시 클리어한 것을 새 클리어로 오인하고, 승급할 때 스테이지가 초기화되지 않음',
        해결: '승급 조건과 스테이지 리셋 로직 수정',
        결과: '전부 클리어하면 다음 난이도의 첫 스테이지부터 시작',
      },
    },
  ],
}

const oish: Project = {
  name: '오이쉬',
  award: 'KT Cloud TECH UP 우수상',
  description: 'AI 추천을 결합한 신선식품 모바일 웹 커머스 (마켓컬리 벤치마킹)',
  period: '2026.08 – 2026.10',
  team: '프론트엔드·백엔드·디자인·PM·인프라·AI 다직군 팀',
  role: '초기 개발 환경 세팅, 디자인 시스템, 화면 퍼블리싱·API 연동',
  technologies: ['Next.js', 'TypeScript', 'TanStack Query', 'Tailwind CSS', 'Storybook', 'Vitest', 'GitHub Actions'],
  contributions: [
    'ESLint·Prettier·Husky·commitlint와 GitHub Actions CI(lint/typecheck/format/build) 구성',
    'Storybook a11y·vitest 애드온과 CI 검증 단계 추가',
    'PR·이슈 템플릿, develop 기반 브랜치 전략',
    '디자인 시스템: Button, Input, Chip, Badge, TabBar, BottomNav, Toast',
    '홈·검색·상품 상세·마이페이지·My 냉장고·My 레시피 화면 구현 및 API 연동',
  ],
  cases: [
    {
      title: 'AI 상품 ID와 백엔드 PK 불일치',
      details: {
        문제: '엉뚱한 상품이 조회되고 장바구니에 담김',
        원인: 'AI가 주는 상품 ID와 백엔드 상품 PK는 서로 다른 값인데, 같은 값으로 취급함',
        해결: 'ID 변환·유효성 검증 추가, 조회 실패와 담기 불가 상황을 구분해 안내, 변환부터 담기까지 하나의 뮤테이션으로 구성',
        결과: '올바른 상품이 조회·담기되고, 연타해도 중복으로 담기지 않음',
      },
    },
    {
      title: '깨지는 상품 이미지',
      details: {
        문제: '일부 상품 이미지가 플레이스홀더 대신 깨진 이미지로 표시됨',
        원인: 'URL 검증이 //host 형태를 로컬 경로로 통과시키고, 허용 경로(pathname)는 확인하지 않음',
        해결: '검증 순서 변경, pathname 매칭 추가',
        결과: '허용되지 않은 이미지는 플레이스홀더로 대체됨',
      },
    },
    {
      title: '팀 품질 기준 자동화',
      details: {
        문제: '여러 직군이 함께하는 팀에서 코드 스타일과 검증 기준이 제각각',
        원인: '규칙을 자동으로 검사하는 단계가 없음',
        해결: '린트·포맷·타입체크·빌드와 Storybook 검증을 CI에 연결',
        결과: 'PR마다 품질과 접근성을 자동으로 확인',
      },
    },
  ],
}

const education = [
  { date: '2026.03–2026.10', title: 'KT Cloud TECH UP 프론트엔드 부트캠프', type: '교육' },
  { date: '2026', title: 'KT Cloud TECH UP 팀 프로젝트 우수상', type: '수상' },
  { date: '2026.06', title: 'SQLD', type: '자격' },
  { date: '2022.03–2026.02', title: '수원대학교 정보보호학과 졸업', type: '학력' },
]

const button = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border px-3.5 py-2 text-sm font-semibold transition-colors'
const outlineButton = `${button} border-[#d5d5d8] bg-white text-ink hover:border-ink hover:bg-neutral-50`
const unavailableButton = `${button} cursor-not-allowed border-rule bg-neutral-50 text-muted`
const emailLink = `mailto:${email}`
const number = (value: number) => String(value).padStart(2, '0')

function ResumeButton({ dark = false }: { dark?: boolean }) {
  return (
    <a href={resume} download="강이슬-이력서.pdf" className={dark ? `${button} w-full border-[#4b4b4b] text-white hover:border-white hover:bg-[#252525]` : outlineButton}>
      <Icon name="download" size={17} /> PDF 이력서 다운로드
    </a>
  )
}

function Navigation({ active, onSelect }: { active: SectionId; onSelect: (id: SectionId) => void }) {
  return (
    <nav aria-label="포트폴리오 목차">
      <ul className="space-y-1">
        {sections.map(({ id, label }, index) => (
          <li key={id}>
            <a
              href={`#${id}`}
              aria-current={active === id ? 'location' : undefined}
              onClick={() => onSelect(id)}
              className={`relative flex min-h-12 items-center gap-3.5 rounded-md px-3.5 text-[15px] font-medium transition-colors ${active === id ? 'bg-[#242424] text-white before:absolute before:inset-y-2.5 before:left-0 before:w-[3px] before:rounded-full before:bg-accent' : 'text-[#c3c3c3] hover:bg-[#232323] hover:text-white'}`}
            >
              <span className={`font-mono text-xs tabular-nums ${active === id ? 'text-white' : 'text-[#a5a5a5]'}`}>{number(index + 1)}</span>
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

function ProfilePhoto({ small = false }: { small?: boolean }) {
  const [failed, setFailed] = useState(false)
  const alt = '강이슬 프로필 사진'
  return (
    <span className={`grid shrink-0 place-items-center overflow-hidden rounded-full border border-[#333] bg-[#414141] font-semibold text-white ${small ? 'size-8 text-sm' : 'size-[88px] text-lg'}`}>
      {failed
        ? <span role="img" aria-label={alt}>이슬</span>
        : <img src={profilePhoto} alt={alt} className="size-full object-cover" onError={() => setFailed(true)} />}
    </span>
  )
}

function SidebarActions() {
  return (
    <div className="border-t border-[#343434] pt-4">
      <div className="mb-3 flex items-center gap-1.5">
        <a href={github} aria-label="GitHub 프로필" className="grid size-11 place-items-center rounded-lg text-[#d2d2d2] hover:bg-[#242424] hover:text-white"><Icon name="github" /></a>
        <a href={emailLink} aria-label="이메일 보내기" className="grid size-11 place-items-center rounded-lg text-[#d2d2d2] hover:bg-[#242424] hover:text-white"><Icon name="mail" /></a>
      </div>
      <ResumeButton dark />
    </div>
  )
}

function SectionHeading({ index, title, detail }: { index: number; title: string; detail?: string }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-2 border-b border-rule pb-4">
      <h2 id={`${sections[index - 1].id}-title`} className="flex items-baseline gap-3.5 text-[28px] leading-tight font-bold tracking-[-0.04em] sm:text-[32px]">
        <span className="font-mono text-sm font-medium tracking-normal text-accent">{number(index)}</span>{title}
      </h2>
      {detail && <span className="text-sm leading-6 text-muted">{detail}</span>}
    </div>
  )
}

function Tag({ children }: { children: ReactNode }) {
  return <span className="inline-flex items-center rounded-md border border-rule bg-[#f7f7f8] px-2.5 py-0.5 text-sm leading-6 font-medium text-[#343438]">{children}</span>
}

function ProjectCase({ index, study }: { index: number; study: CaseStudy }) {
  return (
    <div className="rounded-lg border border-rule bg-[#fafafa] px-4 py-3.5">
      <h5 className="text-sm font-semibold"><span className="mr-2 font-mono text-xs font-medium text-accent">{number(index)}</span>{study.title}</h5>
      <dl className="mt-3 grid gap-x-3 gap-y-2 sm:grid-cols-2">
        {caseLabels.map((label) => (
          <div key={label} className="flex gap-2 text-sm text-muted">
            <dt className="shrink-0 font-semibold text-ink">[{label}]</dt><dd className="min-w-0">{study.details[label] ?? '—'}</dd>
          </div>
        ))}
      </dl>
      <span role="link" aria-disabled="true" className="mt-1 inline-flex min-h-11 items-center gap-1.5 text-sm text-muted">관련 PR 보기 <Icon name="external" size={14} /></span>
    </div>
  )
}

const emptyScreenshots = [undefined, undefined, undefined] as const

function ProjectScreenshot({ screenshot, position }: { screenshot?: Screenshot; position: number }) {
  const [failed, setFailed] = useState(false)
  return screenshot && !failed ? (
    <img src={screenshot.src} alt={screenshot.alt} loading="lazy" draggable={false} className="absolute inset-0 size-full object-contain" onError={() => setFailed(true)} />
  ) : (
    <div className="flex flex-col items-center gap-1 rounded-lg border border-rule bg-white px-3 py-2 text-sm font-medium text-muted sm:gap-2 sm:px-5 sm:py-3">
      <Icon name="image" size={22} />
      <span>실제 화면 캡처 <span className="font-mono">{number(position + 1)}</span></span>
    </div>
  )
}

function ProjectGallery({ index, project }: { index: number; project?: Project }) {
  const [current, setCurrent] = useState(0)
  const swipeStart = useRef<{ x: number; y: number } | null>(null)
  const screenshots = project?.screenshots ?? emptyScreenshots
  const name = project?.name ?? `프로젝트 ${number(index)}`
  const viewportId = `project-${index}-screenshots`
  const move = (direction: number) => setCurrent((position) => (position + direction + screenshots.length) % screenshots.length)
  const arrowButton = 'absolute top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-lg border border-rule bg-white text-ink transition-colors hover:border-ink hover:bg-neutral-50'
  return (
    <figure
      aria-label={`${name} 주요 화면`}
      onKeyDown={(event) => {
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
        event.preventDefault()
        move(event.key === 'ArrowLeft' ? -1 : 1)
      }}
    >
      <div
        id={viewportId}
        className="relative grid aspect-video touch-pan-y place-items-center border-b border-rule bg-[#f5f5f6] [background-image:radial-gradient(#d6d6da_1px,transparent_1px)] [background-size:20px_20px]"
        onTouchStart={(event) => {
          const touch = event.touches[0]
          swipeStart.current = event.touches.length === 1 && touch ? { x: touch.clientX, y: touch.clientY } : null
        }}
        onTouchEnd={(event) => {
          const start = swipeStart.current
          const end = event.changedTouches[0]
          swipeStart.current = null
          if (!start || !end) return
          const dx = end.clientX - start.x
          if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(end.clientY - start.y)) move(dx < 0 ? 1 : -1)
        }}
        onTouchCancel={() => { swipeStart.current = null }}
      >
        <ProjectScreenshot key={current} screenshot={screenshots[current]} position={current} />
        <span className="absolute top-3 left-3 rounded border border-rule bg-white px-2 py-0.5 font-mono text-xs font-medium text-muted sm:top-5 sm:left-5">PROJECT / {number(index)}</span>
        <div className="absolute top-3 right-3 sm:top-5 sm:right-5">
          {project?.githubUrl
            ? <a href={project.githubUrl} aria-label={`${name} GitHub 저장소`} className={outlineButton}><Icon name="github" size={17} /> GitHub</a>
            : <button type="button" disabled aria-label={`${name} GitHub 저장소 링크 준비 중`} className={unavailableButton}><Icon name="github" size={17} /> GitHub</button>}
        </div>
        <button type="button" className={`${arrowButton} left-2 sm:left-5`} aria-label="이전 화면" aria-controls={viewportId} onClick={() => move(-1)}>
          <span className="rotate-90"><Icon name="chevron" size={20} /></span>
        </button>
        <button type="button" className={`${arrowButton} right-2 sm:right-5`} aria-label="다음 화면" aria-controls={viewportId} onClick={() => move(1)}>
          <span className="-rotate-90"><Icon name="chevron" size={20} /></span>
        </button>
      </div>
      <figcaption className="flex min-h-11 items-center justify-between gap-2 border-b border-rule px-5 sm:px-7">
        <span className="text-sm text-muted">주요 화면</span>
        <span className="sr-only" role="status">{screenshots.length}장 중 {current + 1}번째 화면</span>
        <span className="flex items-center">
          {screenshots.map((_, position) => (
            <button key={position} type="button" aria-label={`${position + 1}번째 화면 보기`} aria-current={position === current ? 'true' : undefined} aria-controls={viewportId} onClick={() => setCurrent(position)} className="group grid size-11 place-items-center rounded-md focus-visible:outline-offset-[-4px]">
              <span className={`size-2 rounded-full ${position === current ? 'bg-accent' : 'bg-[#77777b] group-hover:bg-ink'}`} />
            </button>
          ))}
        </span>
      </figcaption>
    </figure>
  )
}

function ProjectCard({ index, project }: { index: number; project?: Project }) {
  const [expanded, setExpanded] = useState(false)
  const moreId = `project-${index}-more`
  const cases = project?.cases ?? placeholderCases
  const metadata = [['기간', project?.period], ['팀 구성', project?.team], ['역할', project?.role]]
  return (
    <article aria-labelledby={`project-${index}-title`} className="overflow-hidden rounded-lg border border-rule bg-white">
      <ProjectGallery index={index} project={project} />
      <div className="p-5 sm:p-7">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <h3 id={`project-${index}-title`} className="text-[25px] leading-tight font-bold tracking-tight">{project?.name ?? `프로젝트 ${number(index)}`}</h3>
          {project?.award && (
            <span className="inline-flex items-center gap-1.5 rounded-md border border-accent/25 bg-[#ecf0ff] px-2.5 py-0.5 text-xs leading-5 font-semibold text-[#2448d1]">
              <Icon name="award" size={14} />{project.award}
            </span>
          )}
        </div>
        <p className="mt-2 text-muted">{project?.description ?? '프로젝트 한 줄 설명'}</p>
        <dl className="mt-5 grid grid-cols-3 gap-2 rounded-lg border border-rule bg-[#fafafa] px-3 py-3 sm:px-4">
          {metadata.map(([label, value]) => <div className="text-sm" key={label}><dt className="font-semibold">{label}</dt><dd className="mt-0.5 text-muted">{value ?? '—'}</dd></div>)}
        </dl>
        <div className="mt-4 flex flex-wrap gap-1.5" aria-label="기술 태그">
          {(project?.technologies ?? ['기술 태그']).map((technology) => <Tag key={technology}>{technology}</Tag>)}
        </div>
        <div className="mt-6 border-t border-rule pt-5">
          <h4 className="font-bold">주요 기여</h4>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-muted">
            {(project?.contributions ?? ['주요 기여 내용', '주요 기여 내용']).map((contribution, position) => <li key={position}>{contribution}</li>)}
          </ul>
        </div>
        <div className="mt-6 border-t border-rule pt-5">
          <h4 className="mb-3 font-bold">문제 해결</h4>
          <div className="space-y-2">
            {cases.slice(0, 2).map((study, position) => <ProjectCase key={position} index={position + 1} study={study} />)}
            <div id={moreId} hidden={!expanded} className="space-y-2">
              {cases.slice(2).map((study, position) => <ProjectCase key={position} index={position + 3} study={study} />)}
            </div>
          </div>
          <button type="button" aria-expanded={expanded} aria-controls={moreId} onClick={() => setExpanded(!expanded)} className={`${outlineButton} mt-3`}>
            {expanded ? '접기' : '더 보기'} <span className={expanded ? 'rotate-180' : ''}><Icon name="chevron" size={16} /></span>
          </button>
        </div>
      </div>
    </article>
  )
}

export default function App() {
  const [active, setActive] = useState<SectionId>('about')
  const [menuOpen, setMenuOpen] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const update = () => {
      const marker = window.innerWidth >= 1024 ? 140 : 116
      let next: SectionId = 'about'
      for (const { id } of sections) {
        if ((document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= marker) next = id
      }
      if (window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 3) next = 'contact'
      setActive(next)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const wide = window.matchMedia('(min-width: 1024px)')
    const closeOnWide = () => { if (wide.matches) dialog.current?.close() }
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    wide.addEventListener('change', closeOnWide)
    closeOnWide()
    return () => {
      document.body.style.overflow = previous
      wide.removeEventListener('change', closeOnWide)
    }
  }, [menuOpen])

  function selectMobile(id: SectionId) {
    setActive(id)
    dialog.current?.close()
    requestAnimationFrame(() => document.getElementById(id)?.focus({ preventScroll: true }))
  }

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-2">본문 바로가기</a>
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-[280px] overflow-y-auto bg-sidebar text-white lg:block">
        <div className="flex min-h-full flex-col px-7 pt-9 pb-7">
          <a href="#about" aria-label="강이슬 소개로 이동" className="self-start rounded-full"><ProfilePhoto /></a>
          <div className="mt-5">
            <p className="text-[34px] leading-none font-bold tracking-[-0.06em]">강이슬</p>
            <p className="mt-2.5 text-[15px] font-semibold text-[#e1e1e1]">Frontend Developer</p>
            <p className="mt-4 text-sm leading-6 text-[#bdbdbd]">화면 너머의 예외까지 살핍니다.</p>
          </div>
          <div className="mt-9 border-t border-[#343434] pt-5">
            <p className="mb-2 px-3.5 font-mono text-xs font-medium tracking-[0.15em] text-[#bdbdbd]">ON THIS PAGE</p>
            <Navigation active={active} onSelect={setActive} />
          </div>
          <div className="mt-auto pt-10"><SidebarActions /></div>
        </div>
      </aside>

      <header className="fixed inset-x-0 top-0 z-20 flex h-16 items-center justify-between border-b border-[#343434] bg-sidebar px-5 text-white lg:hidden">
        <a href="#about" className="flex min-h-11 items-center gap-2 text-lg font-bold tracking-tight"><ProfilePhoto small />강이슬</a>
        <button type="button" aria-label="목차 열기" aria-haspopup="dialog" aria-expanded={menuOpen} aria-controls="mobile-menu" className="grid size-11 place-items-center rounded-md hover:bg-[#252525]" onClick={() => { dialog.current?.showModal(); setMenuOpen(true) }}><Icon name="menu" size={24} /></button>
      </header>

      <dialog ref={dialog} id="mobile-menu" aria-labelledby="mobile-menu-title" onClose={() => setMenuOpen(false)} className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none bg-sidebar p-0 text-white backdrop:bg-sidebar">
        <div className="flex min-h-full flex-col">
          <div className="flex h-16 shrink-0 items-center justify-between border-b border-[#343434] px-5">
            <p id="mobile-menu-title" className="text-lg font-bold tracking-tight">강이슬 <span className="ml-2 text-sm font-medium text-[#bdbdbd]">목차</span></p>
            <button type="button" autoFocus aria-label="목차 닫기" onClick={() => dialog.current?.close()} className="grid size-11 place-items-center rounded-md hover:bg-[#252525]"><Icon name="close" size={24} /></button>
          </div>
          <div className="flex flex-1 flex-col px-5 py-7">
            <p className="mb-3 px-3.5 font-mono text-xs tracking-[0.15em] text-[#bdbdbd]">ON THIS PAGE</p>
            <Navigation active={active} onSelect={selectMobile} />
            <div className="mt-auto pt-10"><SidebarActions /></div>
          </div>
        </div>
      </dialog>

      <div className="lg:ml-[280px]">
        <main id="main" tabIndex={-1} className="mx-auto w-[calc(100%-40px)] max-w-[840px] pt-25 pb-12 sm:w-[calc(100%-72px)] lg:pt-[70px]">
          <section id="about" tabIndex={-1} aria-labelledby="about-title" className="scroll-mt-24 outline-none lg:scroll-mt-16">
            <div className="flex items-center justify-between gap-3 border-b border-rule pb-3.5 font-mono text-xs font-medium tracking-[0.12em] uppercase">
              <span className="flex items-center gap-2.5"><span className="text-accent">01</span><span aria-hidden="true" className="text-muted">/</span> About</span>
              <span className="flex items-center gap-2 text-muted"><span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />Frontend Portfolio</span>
            </div>
            <h1 id="about-title" className="mt-7 text-[clamp(27px,8.05vw,36px)] leading-[1.17] font-extrabold tracking-[-0.055em] sm:mt-8 sm:text-[48px] lg:text-[56px]">
              <span className="block">데이터가 바뀌는 순간과</span>
              <span className="block">예외 상황까지 고려하는</span>
              <span className="block text-accent">프론트엔드 개발자</span>
            </h1>
            <div className="mt-6 space-y-1 text-base leading-[1.7] break-keep text-muted sm:mt-7">
              <p>React·Next.js·TypeScript로 사용자 화면과 운영 백오피스를 만들어 왔습니다.</p>
              <p>경합 상황, 중복 요청, ID 불일치처럼 잘 보이지 않는 문제를 찾아 해결해 왔습니다.</p>
              <p>CI·Storybook·코드 리뷰로 팀의 품질 기준을 세우는 일을 좋아합니다.</p>
            </div>
            <ul className="mt-7 grid gap-2.5 sm:mt-8 sm:grid-cols-3 sm:gap-3.5">
              {highlights.map(({ icon, caption, value }) => (
                <li key={caption} className="flex items-center gap-3.5 rounded-lg border border-rule bg-[#fcfcfc] px-4 py-3 sm:min-h-[112px] sm:flex-col sm:items-start sm:justify-center sm:gap-2 sm:px-4.5">
                  <span className="grid size-8 shrink-0 place-items-center rounded-md bg-[#ecf0ff] text-accent"><Icon name={icon} size={18} /></span>
                  <div>
                    <p className="font-mono text-xs leading-5 font-medium tracking-[0.1em] text-muted">{caption}</p>
                    <p className="text-base leading-6 font-bold break-keep">{value}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section id="education" tabIndex={-1} aria-labelledby="education-title" className="mt-14 scroll-mt-24 outline-none sm:mt-[68px] lg:scroll-mt-19">
            <SectionHeading index={2} title="Education & Award" detail="학력 및 수상" />
            <ol className="mt-5">
              {education.map(({ date, title, type }) => (
                <li key={title} className="grid grid-cols-[minmax(104px,0.36fr)_1fr] gap-x-3 sm:grid-cols-[160px_1fr] sm:gap-x-4">
                  <span className="pt-4 font-mono text-sm leading-6 font-medium tracking-tight text-muted">{date}</span>
                  <div className="relative border-l border-rule py-3.5 pl-4 before:absolute before:top-6 before:-left-[4px] before:size-[7px] before:rounded-full before:bg-accent sm:pl-6">
                    <p className="text-base font-semibold break-keep">{title}</p>
                    <p className="text-sm text-muted">{type}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section id="skills" tabIndex={-1} aria-labelledby="skills-title" className="mt-16 scroll-mt-24 outline-none sm:mt-20 lg:scroll-mt-19">
            <SectionHeading index={3} title="Skills" detail="기술 스택" />
            <dl className="mt-3">
              {skills.map(([label, ...items]) => (
                <div className="grid gap-2 border-b border-rule py-3.5 sm:grid-cols-[148px_1fr] sm:items-center" key={label}>
                  <dt className="text-sm font-semibold">{label}</dt>
                  <dd className="flex flex-wrap gap-1.5">{items.map((item) => <Tag key={item}>{item}</Tag>)}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section id="projects" tabIndex={-1} aria-labelledby="projects-title" className="mt-16 scroll-mt-24 outline-none sm:mt-20 lg:scroll-mt-19">
            <SectionHeading index={4} title="Projects" detail="팀 프로젝트 3개" />
            <div className="mt-5 space-y-6">{[pickma, menherring, oish].map((project, position) => <ProjectCard key={position} index={position + 1} project={project} />)}</div>
          </section>

          <section id="contact" tabIndex={-1} aria-labelledby="contact-title" className="mt-16 scroll-mt-24 outline-none sm:mt-20 lg:scroll-mt-19">
            <SectionHeading index={5} title="Contact" detail="연락처" />
            <div className="mt-5 rounded-lg border border-rule bg-[#fafafa] p-5 sm:p-8">
              <p className="text-[24px] leading-tight font-bold tracking-[-0.04em] break-keep sm:text-[32px]">함께 일할 기회를 기다리고 있습니다.</p>
              <div className="mt-3 flex flex-wrap gap-x-6">
                <a href={emailLink} className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-accent hover:underline"><Icon name="mail" size={17} />{email}</a>
                <a href={github} className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-accent hover:underline"><Icon name="github" size={17} />github.com/dew2314</a>
              </div>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <a href={emailLink} className={`${button} border-accent bg-accent text-white hover:border-[#2448d1] hover:bg-[#2448d1]`}><Icon name="mail" size={17} />이메일 보내기</a>
                <ResumeButton />
              </div>
            </div>
          </section>
          <footer className="mt-12 flex items-center justify-between gap-3 border-t border-rule pt-4 text-sm text-muted">
            <span>강이슬 · Frontend Developer</span>
            <a href="#about" aria-label="맨 위로" className="grid size-11 shrink-0 place-items-center rounded-lg border border-rule text-ink hover:border-ink hover:bg-neutral-50"><Icon name="arrow" size={17} /></a>
          </footer>
        </main>
      </div>
    </>
  )
}
