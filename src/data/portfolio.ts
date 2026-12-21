import type { Portfolio } from '@/types/portfolio';

export const portfolio: Portfolio = {
  profile: {
    name: '강이슬',
    role: 'Frontend Developer',
    tagline: '화면 너머의 예외까지 살핍니다.',
    photo: '/images/profile.jpg',
    email: 'dltmf2314@naver.com',
    github: 'https://github.com/dew2314',
  },

  about: {
    headline: ['데이터가 바뀌는 순간과', '예외 상황까지 고려하는', '프론트엔드 개발자'],
    highlightLine: 2,
    intro: [
      'React·Next.js·TypeScript로 사용자 화면과 운영 백오피스를 만들어 왔습니다.',
      '경합 상황, 중복 요청, ID 불일치처럼 잘 보이지 않는 문제를 찾아 해결해 왔습니다.',
      'CI·Storybook·코드 리뷰로 팀의 품질 기준을 세우는 일을 좋아합니다.',
    ],
    highlights: [
      { icon: 'layers', label: 'PROJECTS', value: '팀 프로젝트 3개' },
      { icon: 'git-pull-request', label: 'COLLABORATION', value: 'PR 기반 협업' },
      { icon: 'award', label: 'AWARD', value: 'KT Cloud TECH UP 우수상' },
    ],
  },

  education: [
    { period: '2026.12', title: '정보처리기사', type: 'certificate' },
    { period: '2026.10', title: 'KT Cloud TECH UP 팀 프로젝트 우수상', type: 'award' },
    { period: '2026.06', title: 'SQLD', type: 'certificate' },
    {
      period: '2026.03 – 2026.10',
      title: 'KT Cloud TECH UP 프론트엔드 부트캠프',
      type: 'education',
    },
    { period: '2022.03 – 2026.02', title: '수원대학교 정보보호학과 졸업', type: 'degree' },
  ],

  skills: [
    {
      category: 'Language',
      items: [
        { name: 'TypeScript', note: '픽마·멘헤링·오이쉬에 세 프로젝트 모두 TypeScript로 개발' },
        {
          name: 'JavaScript',
          note: '픽마 PWA 서비스 워커(캐시·푸시 알림), 오이쉬에 SVG→React 아이콘 변환 스크립트 작성',
        },
        {
          name: 'HTML',
          note: '픽마: label·aria 연결, aria-live 안내, 에러 화면 role=alert 등 접근성 개선',
        },
        {
          name: 'CSS',
          note: '오이쉬에: Figma 토큰을 CSS 변수로 옮기고 다크 모드·그라데이션 토큰 추가',
        },
      ],
    },
    {
      category: 'Framework',
      items: [
        { name: 'React', note: '세 프로젝트의 화면과 공통 컴포넌트 개발' },
        { name: 'Next.js', note: '세 프로젝트 모두 Next.js로 개발, 픽마는 PWA 앱 래핑까지 구현' },
      ],
    },
    {
      category: 'State·Data',
      items: [
        {
          name: 'TanStack Query',
          note: '픽마: Query Key Factory와 계층형 키로 캐시 무효화 규칙 통합',
        },
        {
          name: 'Zustand',
          note: '픽마: API 연동 전 메뉴 등록·수정·삭제 상태를 Zustand 스토어로 관리',
        },
        {
          name: 'React Hook Form',
          note: '픽마: 메뉴 등록·상품 수정·판매자 등록 폼을 Controller로 구성',
        },
        { name: 'Zod', note: '픽마: 같은 폼들의 입력 검증을 Zod 스키마와 zodResolver로 연결' },
      ],
    },
    {
      category: 'UI',
      items: [
        { name: 'Tailwind CSS', note: '픽마 백오피스와 오이쉬에 디자인 시스템 스타일링' },
        {
          name: 'Headless UI',
          note: '픽마: 공통 Modal·Input을 Headless UI로 구성하고 다이얼로그 접근성 개선',
        },
        { name: 'Storybook', note: '오이쉬에: Storybook a11y·vitest 애드온과 CI 검증 단계 추가' },
      ],
    },
    {
      category: 'Backend',
      items: [
        {
          name: 'Supabase',
          note: '멘헤링: RPC 갱신 조건 수정과 서버 측 답안 검증으로 보상 중복 획득 차단',
        },
        { name: 'PostgreSQL', note: '멘헤링: 학습 진행도 경쟁 조건(TOCTOU) 해결' },
      ],
    },
    {
      category: 'Quality',
      items: [
        { name: 'Vitest', note: '오이쉬에: Storybook vitest 애드온으로 컴포넌트 검증' },
        { name: 'ESLint', note: '오이쉬에: ESLint 설정과 CI lint 단계 구성' },
        { name: 'Prettier', note: '오이쉬에: Prettier 설정과 CI format 검사 구성' },
        {
          name: 'Husky',
          note: '오이쉬에: Husky·commitlint로 커밋 전 검사와 커밋 메시지 규칙 적용',
        },
        {
          name: 'GitHub Actions',
          note: '오이쉬에: PR마다 lint·typecheck·format·build를 실행하는 CI 구성',
        },
      ],
    },
    {
      category: 'Collaboration',
      items: [
        { name: 'Git', note: '오이쉬에: develop 기반 브랜치 전략으로 전환' },
        { name: 'GitHub', note: '오이쉬에 PR·이슈 템플릿 구성, 세 프로젝트 모두 PR 기반 협업' },
        {
          name: 'CodeRabbit',
          note: '픽마·멘헤링·오이쉬에: CodeRabbit 자동 리뷰 피드백을 PR에 반영',
        },
        {
          name: 'Figma',
          note: '오이쉬에: Figma 시안과 디자인 토큰 기준으로 디자인 시스템·화면 구현, 디자인 QA 반영',
        },
      ],
    },
  ],

  projects: [
    {
      id: 'pickma',
      name: '픽마',
      summary: '마감 임박 할인 상품을 예약하고 픽업하는 로컬 커머스',
      period: '2026.04 – 2026.06',
      team: '3명',
      role: '판매자 백오피스 전반, 공통 컴포넌트',
      stack: [
        'Next.js',
        'TypeScript',
        'TanStack Query',
        'React Hook Form',
        'Zod',
        'Zustand',
        'Tailwind CSS',
        'Headless UI',
        'Storybook',
        'Supabase',
      ],
      github: 'https://github.com/dew2314/pickma',
      images: [
        {
          src: '/images/projects/pickma-orders.png',
          alt: '주문 관리 화면: 상태별 통계 카드, 필터·검색, 주문 목록',
        },
        {
          src: '/images/projects/pickma-products.png',
          alt: '상품 관리 화면: 판매 상태별 통계, 필터, 상품 테이블',
        },
        {
          src: '/images/projects/pickma-menus.png',
          alt: '메뉴 관리 화면: 카테고리 필터와 메뉴 테이블',
        },
      ],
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
          problem:
            '상태 조회 후 삭제하는 사이 심사 상태가 바뀌면 승인·반려된 신청까지 삭제될 수 있음',
          cause: '조회와 삭제가 따로 실행되어, 삭제하는 순간의 상태를 다시 확인하지 않음',
          solution: '삭제 쿼리에 대기 상태 조건 추가, 상태가 바뀌면 취소 불가 예외 처리',
          result: '이미 심사된 신청은 삭제되지 않으며, PR 리뷰를 반영해 경합 상황을 테스트로 검증',
          prUrl: 'https://github.com/pickma-fe/pickma/pull/297',
        },
        {
          title: '흩어진 쿼리 키와 캐시 무효화 규칙',
          problem: '기능이 늘며 쿼리 키·무효화 규칙이 여러 훅에 분산',
          cause: '훅마다 쿼리 키를 직접 작성해 어떤 캐시가 함께 갱신되는지 한눈에 알기 어려움',
          solution:
            'Query Key Factory와 계층형 키로 통합, 리뷰 반영해 admin 네임스페이스 분리·prefix 통일',
          result: '키와 무효화 범위를 한곳에서 관리하고, queryKey 형식 검증 테스트로 실수를 방지',
          prUrl: 'https://github.com/pickma-fe/pickma/pull/196',
        },
        {
          title: '주문 관리 데이터 왜곡',
          problem: '필터를 바꿔도 페이지가 초기화되지 않고, 전체 주문 수가 필터에 따라 왜곡됨',
          cause: '페이지 상태가 필터와 연결되지 않았고, 전체 수를 필터가 걸린 목록 결과로 계산함',
          solution: '필터 변경 시 페이지 초기화, 전체 카운트용 쿼리 분리',
          result:
            '필터를 바꾸면 첫 페이지부터 보이고, 전체 주문 수는 필터와 관계없이 정확하게 표시',
          prUrl: 'https://github.com/pickma-fe/pickma/pull/170',
        },
        {
          title: '이미지 미리보기 메모리 누수',
          problem: '업로드 미리보기 blob URL이 해제되지 않음',
          cause:
            '이미지를 바꾸거나 화면을 떠날 때 이전 blob URL을 해제하지 않았고, state로 관리해 정리 시점이 어긋남',
          solution: 'cleanup 추가, ref로 관리하고 제출할 URL은 해제 대상에서 제외',
          result: '교체·이탈 시 메모리가 해제되고, 제출할 이미지는 그대로 유지',
          prUrl: 'https://github.com/pickma-fe/pickma/pull/57',
        },
        {
          title: '접근성 개선',
          problem: '키보드·스크린 리더 사용자는 입력 오류, 파일 업로드, 처리 결과를 알기 어려움',
          cause: '화면에 보이는 표시만 있고 label 연결과 aria 속성이 부족함',
          solution:
            'Input aria 속성·label 연결, 파일 업로드 키보드 조작, aria-live 결과 안내, 에러 화면 role=alert, focus-visible 정리',
          result: '키보드와 스크린 리더로도 입력 상태와 처리 결과를 알 수 있도록 개선',
          prUrl: 'https://github.com/pickma-fe/pickma/pull/13',
        },
      ],
    },
    {
      id: 'menhering',
      name: '멘헤링',
      summary: '학습 로드맵과 퀴즈로 공부하고 보상을 받는 프론트엔드 학습 동기부여 PWA',
      period: '2026.07',
      team: '4명',
      role: '학습 탭 전체(로드맵·퀴즈·결과), 친구 랭킹',
      stack: ['Next.js', 'TypeScript', 'TanStack Query', 'Supabase', 'PostgreSQL'],
      github: 'https://github.com/MENHERING/menhering-app',
      images: [
        {
          src: '/images/projects/menhering-roadmap.png',
          alt: '학습 로드맵과 난이도 선택·잠금 화면',
        },
        { src: '/images/projects/menhering-quiz.png', alt: '퀴즈 풀이, 정답 해설, 시간 초과 화면' },
        {
          src: '/images/projects/menhering-result.png',
          alt: '클리어 보상, 실패 결과, 친구 랭킹 화면',
        },
      ],
      contributions: [
        '학습 로드맵, 레슨 퀴즈, 결과 화면(성공·실패·시간 초과)',
        '난이도별 잠금, 현재 스테이지 자동 스크롤',
        '첫 클리어 XP·코인 보상, 학습 리마인더 알림',
        '커리큘럼·스테이지·퀴즈 API 연동, 친구 랭킹 실데이터 연동',
      ],
      cases: [
        {
          title: '진행도 경쟁 조건(TOCTOU)',
          problem: '요청이 겹치면 레벨별 학습 진행도가 잘못 갱신됨',
          cause: '진행도를 조회한 뒤 갱신하는 사이에 다른 요청이 끼어듦',
          solution: '진행도 전진 로직의 갱신 조건 수정',
          result: '요청이 겹쳐도 진행도가 한 번만 반영됨',
          prUrl: 'https://github.com/MENHERING/menhering-app/pull/63',
        },
        {
          title: '보상 중복 획득 취약점',
          problem: '같은 문제 ID를 반복 제출해 보상을 여러 번 받을 수 있음',
          cause: '제출된 답안과 이미 받은 보상인지를 서버에서 검증하지 않음',
          solution: 'Supabase RPC 갱신 조건 수정, 서버 측 답안 검증 추가',
          result: '잘못된 요청이 진행도와 보상에 반영되지 않음',
          prUrl: 'https://github.com/MENHERING/menhering-app/pull/77',
        },
        {
          title: '에러가 무한 로딩처럼 보이는 문제',
          problem: '진행도 조회에 실패하면 로딩 화면에 머묾',
          cause: '화면 분기 순서 오류, 학습 API 3종의 응답 형식 불일치',
          solution: '분기 순서 수정, 응답 형식 통일',
          result: '조회에 실패하면 에러 상태가 정상적으로 표시됨',
          prUrl: 'https://github.com/MENHERING/menhering-app/pull/77',
        },
        {
          title: '다음 난이도로 승급되지 않는 문제',
          problem: '커리큘럼을 전부 클리어해도 다음 난이도로 넘어가지 않음',
          cause:
            '복습으로 다시 클리어한 것을 새 클리어로 오인하고, 승급할 때 스테이지가 초기화되지 않음',
          solution: '승급 조건과 스테이지 리셋 로직 수정',
          result: '전부 클리어하면 다음 난이도의 첫 스테이지부터 시작',
          prUrl: 'https://github.com/MENHERING/menhering-app/pull/108',
        },
      ],
    },
    {
      id: 'oishe',
      name: '오이쉬에',
      badge: 'KT Cloud TECH UP 우수상',
      summary: 'AI 추천을 결합한 신선식품 모바일 웹 커머스 (마켓컬리 벤치마킹)',
      period: '2026.08 – 2026.10',
      team: '프론트엔드·백엔드·디자인·PM·인프라·AI 다직군 팀',
      role: '초기 개발 환경 세팅, 디자인 시스템, 화면 퍼블리싱·API 연동',
      stack: [
        'Next.js',
        'TypeScript',
        'TanStack Query',
        'Tailwind CSS',
        'Storybook',
        'Vitest',
        'GitHub Actions',
      ],
      github: 'https://github.com/5issue/total-client',
      images: [
        { src: '/images/projects/oishe-home.png', alt: '홈, 검색, 검색 결과 화면' },
        {
          src: '/images/projects/oishe-fridge.png',
          alt: 'MY 냉장고 화면: 보관 상품 목록, 채워넣기·보관 TIP 바텀시트',
        },
        {
          src: '/images/projects/oishe-recipe.png',
          alt: 'MY 레시피 화면: AI 추천 레시피, 레시피 상세, 최근 본 레시피',
        },
      ],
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
          problem: '엉뚱한 상품이 조회되고 장바구니에 담김',
          cause: 'AI가 주는 상품 ID와 백엔드 상품 PK는 서로 다른 값인데, 같은 값으로 취급함',
          solution:
            'ID 변환·유효성 검증 추가, 조회 실패와 담기 불가 상황을 구분해 안내, 변환부터 담기까지 하나의 뮤테이션으로 구성',
          result: '올바른 상품이 조회·담기되고, 연타해도 중복으로 담기지 않음',
          prUrl: 'https://github.com/5issue/total-client/pull/204',
        },
        {
          title: '깨지는 상품 이미지',
          problem: '일부 상품 이미지가 플레이스홀더 대신 깨진 이미지로 표시됨',
          cause:
            'URL 검증이 //host 형태를 로컬 경로로 통과시키고, 허용 경로(pathname)는 확인하지 않음',
          solution: '검증 순서 변경, pathname 매칭 추가',
          result: '허용되지 않은 이미지는 플레이스홀더로 대체됨',
          prUrl: 'https://github.com/5issue/total-client/pull/173',
        },
        {
          title: '팀 품질 기준 자동화',
          problem: '여러 직군이 함께하는 팀에서 코드 스타일과 검증 기준이 제각각',
          cause: '규칙을 자동으로 검사하는 단계가 없음',
          solution: '린트·포맷·타입체크·빌드와 Storybook 검증을 CI에 연결',
          result: 'PR마다 품질과 접근성을 자동으로 확인',
          prUrl: 'https://github.com/5issue/total-client/pull/6',
        },
      ],
    },
  ],

  contact: {
    message: '함께 일할 기회를 기다리고 있습니다.',
  },
};
