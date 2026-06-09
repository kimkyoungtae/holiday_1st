# Global Holiday Planner - AI Agent Guidelines

이 문서는 AI 에이전트 및 개발자가 프로젝트를 유지보수하고 새로운 기능을 추가할 때 UI 일관성과 코드 품질을 유지하기 위한 가이드라인입니다.

## 1. 기술 스택 및 아키텍처
- **프레임워크**: React 18, Vite, TypeScript
- **라우팅**: react-router-dom
- **상태 관리**: Zustand (`src/store/useAppStore.ts` 등)
- **데이터 패칭**: @tanstack/react-query (`useQuery`)
- **스타일링**: Tailwind CSS + 사용자 정의 플러그인/layer (`src/styles/index.css`)
- **인터랙션/애니메이션**: Framer Motion

## 2. 디자인 시스템 (Design System)

### 컬러 팔레트 (Colors)
- **Primary/Accent**: `signalOrange` (#ff682c) - 포인트 컬러, 징검다리 휴일 뱃지 등 강조 요소
- **Secondary**: `siennaBronze` (#816729)
- **Text/Backgrounds**:
  - `carbon` (#202020): 기본 텍스트, 타이틀, 다크 버튼
  - `graphite` (#4d4d4d): 보조 텍스트, 설명글
  - `slate` (#828282): 라벨, 비활성/약한 텍스트
  - `fog` (#f5f5f5): 연한 배경, 데이터 요소 박스, 스켈레톤 로딩 배경
  - `mist` (#efefef): 앱 기본 배경색 (Body background)
  - `chalk` (#e8e8e8): 보더, 연한 구분선
  - `paper` (#ffffff): 주요 컨텐츠, 카드 표면 배경

### 타이포그래피 (Typography)
- **Display Font**: `Space Grotesk` (클래스: `font-display`) - 헤딩, 숫자 데이터 강조 등 큰 텍스트용
- **Sans Font**: `Inter` (클래스: `font-sans`) - 일반 본문, 설명 텍스트
- **특징**: 제목이나 큰 텍스트에는 자간을 좁게(`tracking-tight`, `tracking-[-0.8px]`) 설정하여 현대적이고 꽉 찬 느낌 부여.

### UI 요소 반경 (Border Radius)
- `rounded-tags` (20px): 태그 라벨용
- `rounded-cards` (8px): 주요 카드 및 표면 컴포넌트용
- `rounded-inputs` (8px): 폼 입력 요소용
- `rounded-buttons` (20px): 클릭 가능한 버튼용
- `rounded-navpill` (200px): 네비게이션 캡슐 등 둥근 알약 형태용

### 그림자 (Shadows)
- `shadow-ambient`: `0 1px 3px rgba(32, 32, 32, 0.04), 0 4px 12px rgba(32, 32, 32, 0.03)` - 카드에 부드럽고 자연스러운 입체감을 주기 위해 사용.

### 공통 컴포넌트 클래스 (index.css)
새로운 UI 구성 시 반복적인 유틸리티 클래스 대신 공통 클래스를 적극 활용하세요.
- `.card-surface`: 흰색 배경(`paper`), 카드 반경(`cards`), 엠비언트 쉐도우(`ambient`), 패딩(`p-8`). 데이터 표시 패널에 주로 사용.
- `.btn-primary`: Carbon 배경, White 텍스트의 메인 버튼. 호버 시 어두워지고 누를 때 축소됨(`active:scale-[0.98]`).
- `.btn-secondary`: 테두리만 있는(Carbon) 서브 버튼.
- `.nav-capsule`: 둥근 캡슐 형태의 네비게이션/필터 컨테이너.

## 3. 반응형 기준 (Responsive Criteria)
- **Mobile-First 접근법**: Tailwind 기본 클래스는 모바일 화면을 기준으로 작성합니다.
- **Breakpoints**: Tailwind 기본 설정 (주로 `md: 768px`, `lg: 1024px`) 활용.
- **레이아웃 전환**: 
  - 기본 컨테이너는 1열 구조 (`flex-col`, `grid-cols-1`)를 가집니다.
  - 태블릿(`md:`) 크기 이상부터 2열(`md:grid-cols-2`) 또는 가로형 배치(`md:flex-row`)로 확장하여 공간을 활용합니다.

## 4. 코드 작성 규칙 (Coding Conventions)

### 4.1. 컴포넌트 구조
- TypeScript(TSX) 기반의 함수형 컴포넌트(화살표 함수)로 작성합니다.
- Hook (Zustand, React Query 등) 호출을 컴포넌트 상단에 배치합니다.
- **Return Early 패턴**: `isLoading` 또는 `isError` 상태를 먼저 체크하여 조기 반환 처리함으로써, 메인 렌더링 로직의 들여쓰기를 줄이고 가독성을 높입니다.

### 4.2. 데이터 패칭과 비동기 처리
- 데이터 패칭은 반드시 `@tanstack/react-query`의 `useQuery` 또는 `useMutation`을 사용합니다.
- API 호출 함수는 `src/api/` 디렉토리에 분리합니다.
- 로딩 상태일 때는 화면에 빈 영역을 남기지 않고, `bg-fog`와 `animate-pulse`를 활용하여 **스켈레톤(Skeleton) UI**를 제공합니다.
- 에러 상태 및 데이터가 없는 상태(Empty State)에 대한 UI도 명시적으로 처리합니다.

### 4.3. 상태 관리
- 전역적으로 유지되어야 하는 필터 값(선택된 국가, 연도 등)은 Zustand (`useAppStore`)를 통해 관리합니다.
- 지역적인 UI 토글 상태 등은 `useState`를 사용합니다.

### 4.4. 애니메이션 및 인터랙션
- 컴포넌트 마운트, 페이지 전환 등에는 `framer-motion`을 사용해 부드러운 페이드 인/스케일 업 애니메이션을 제공합니다.
  - 예: `<motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3 }}>`
- 단순한 버튼 호버나 카드 호버 액션은 Tailwind의 유틸리티 클래스(`transition-transform hover:-translate-y-1`, `hover:bg-black/5` 등)를 선호합니다.

### 4.5. CSS 사용 및 클래스명
- 인라인 스타일(`style={{}}`) 사용을 최대한 지양하고 Tailwind 유틸리티 클래스로 해결합니다.
- 가독성을 위해 동적 클래스명이 필요한 경우 템플릿 리터럴을 사용하고, 복잡한 클래스 병합이 필요할 때는 `tailwind-merge` 라이브러리의 사용을 권장합니다.
