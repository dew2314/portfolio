# 강이슬 포트폴리오

프론트엔드 개발자 강이슬의 웹 포트폴리오입니다.

**https://eseul-portfolio.vercel.app**

## 소개

한 페이지에 다섯 섹션(About, Education & Award, Skills, Projects, Contact)을 담았습니다.
프로젝트마다 문제 → 원인 → 해결 → 결과 순서로 정리한 문제 해결 사례와 관련 PR 링크를 함께 보여 줍니다.

## 기술 스택

- Next.js (App Router, 정적 생성), React, TypeScript (strict)
- Tailwind CSS v4
- Pretendard (`next/font/local`), lucide-react 아이콘
- ESLint, Prettier
- Vercel 배포 (`main` 푸시 시 자동 배포)

## 주요 기능

- **목차 강조**: 스크롤 위치에 따라 사이드바 목차의 현재 섹션을 표시합니다.
- **프로젝트 사진 넘기기**: 마우스 드래그, 사진 좌우 클릭, 터치 스와이프, 키보드, 아래 점으로 넘길 수 있습니다.
- **기술 스택 설명**: 기술에 마우스를 올리거나 누르면 어느 프로젝트에서 어떻게 썼는지 한 줄로 보여 줍니다.
- **문제 해결 사례 접기**: 프로젝트마다 사례 2개를 먼저 보여 주고 나머지는 펼쳐 볼 수 있습니다.
- **이메일 복사**: 메일 앱이 없는 환경을 고려해 이메일 주소를 클립보드에 복사합니다.

## 접근성과 성능

- 키보드만으로 모든 링크와 버튼을 이동할 수 있고, 포커스 위치가 항상 보입니다.
- 글자와 배경의 명도 대비는 WCAG AA 기준을 맞췄습니다.
- 툴팁은 마우스를 툴팁 위로 옮겨도 유지되고 Esc로 닫힙니다(WCAG 1.4.13).
- 페이지 전체를 빌드 시점에 정적으로 생성합니다.
- 폰트는 사이트에 실제로 쓰인 글자만 남긴 가변 폰트 파일 하나(약 2MB → 약 120KB)를 씁니다.
- PageSpeed Insights 성능·접근성·권장사항·SEO 모두 100점 (2026-12-21 측정)

## 실행

Node.js 20.9 이상이 필요합니다.

```bash
npm install
npm run dev        # 개발 서버 http://localhost:3000
npm run build      # 폰트 서브셋 생성 후 프로덕션 빌드
npm run start      # 빌드 결과 실행
```

검사 명령:

```bash
npm run lint           # ESLint (경고도 실패로 처리)
npm run typecheck      # TypeScript 타입 검사
npm run format:check   # Prettier 포맷 검사
```

## 폴더 구조

```text
.
├── src/
│   ├── app/             레이아웃, 페이지, 전역 스타일, 폰트, OG 이미지
│   ├── components/
│   │   ├── layout/      사이드바, 모바일 헤더·메뉴, 목차, 푸터
│   │   ├── sections/    About, Education, Skills, Projects, Contact
│   │   ├── project/     프로젝트 카드, 사진 캐러셀, 문제 해결 사례
│   │   └── ui/          태그, 링크, 버튼 등 공통 컴포넌트
│   ├── data/            portfolio.ts: 화면에 보이는 모든 내용
│   ├── hooks/           스크롤 위치 감지, 클립보드 복사
│   ├── lib/             빌드 시 이미지 파일 확인
│   └── types/           내용 데이터 타입
├── public/images/       프로필 사진, 프로젝트 스크린샷
├── scripts/             폰트 서브셋 생성 스크립트
└── assets/fonts/        서브셋의 원본 폰트
```

## 내용 수정

화면의 글은 모두 [`src/data/portfolio.ts`](src/data/portfolio.ts)에 있습니다.
프로젝트 스크린샷은 `public/images/projects/`에 넣고 `portfolio.ts`의 `images`에 경로와 설명(alt)을 적습니다.

새 글자를 추가했다면 `npm run build`가 폰트 서브셋을 다시 만들어 `src/app/fonts/PretendardVariable.woff2`가 바뀝니다. 이 파일도 함께 커밋해야 새 글자가 배포 사이트에서 Pretendard로 보입니다.

## 라이선스

Pretendard 폰트는 SIL Open Font License 1.1을 따릅니다([`src/app/fonts/Pretendard-LICENSE.txt`](src/app/fonts/Pretendard-LICENSE.txt)).
