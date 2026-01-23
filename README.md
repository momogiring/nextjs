# Next.js 프로젝트

Next.js 15+ 기반의 React 애플리케이션 프로젝트입니다.

## 기술 스택

### 핵심 프레임워크
- **Next.js 16.1.3** - React 프레임워크 (App Router 사용)
- **React 19.2.3** - UI 라이브러리
- **TypeScript 5.x** - 타입 안정성을 위한 정적 타입 언어
- **Node.js 18.x 이상** - 런타임 환경

### 스타일링
- **Tailwind CSS 4.x** - 유틸리티 퍼스트 CSS 프레임워크
- **shadcn/ui** - 재사용 가능한 컴포넌트 라이브러리 (Radix UI 기반)

### 상태 관리
- **Redux Toolkit 2.11.2** - 상태 관리 라이브러리
- **React Redux 9.2.0** - React와 Redux 바인딩
- **RTK Query** - 서버 상태 관리를 위한 데이터 페칭 및 캐싱 (Redux Toolkit에 포함)

### 추가 라이브러리
- **next-themes 0.4.6** - 다크/라이트 모드 테마 전환 라이브러리
- **@microsoft/signalr 10.0.0** - 실시간 양방향 통신 (WebSocket 기반)
- **konva 10.2.0** - 2D Canvas 라이브러리
- **react-konva 19.2.1** - Konva를 React에서 사용하기 위한 래퍼
- **react-hook-form 7.71.1** - 폼 관리 및 유효성 검사

### 개발 도구
- **ESLint** - 코드 품질 및 스타일 검사
- **TypeScript** - 정적 타입 검사

## 프로젝트 구조

```
nextjs/
├── app/                        # Next.js App Router 디렉토리
│   ├── favicon.ico            # 파비콘 아이콘
│   ├── globals.css            # 전역 스타일시트 (Tailwind CSS 설정 포함)
│   ├── layout.tsx             # 루트 레이아웃 컴포넌트 (모든 페이지에 적용)
│   └── page.tsx               # 홈 페이지 컴포넌트 (/ 경로)
│
├── components/                 # 공통 컴포넌트
│   ├── providers/              # Provider 컴포넌트
│   │   ├── ReduxProvider.tsx  # Redux Provider 컴포넌트
│   │   └── ThemeProvider.tsx  # 테마 Provider 컴포넌트 (next-themes)
│   └── theme/                  # 테마 관련 컴포넌트
│       └── ThemeToggle.tsx    # 다크/라이트 모드 전환 버튼
│
├── features/                   # Feature-based 기능 디렉토리
│   └── index.ts               # Feature exports
│
├── lib/                        # 유틸리티 및 헬퍼 함수
│   ├── hooks/                 # 커스텀 Hooks
│   │   └── redux.ts           # Redux 타입 안전 Hooks
│   ├── store/                 # Redux Store 설정
│   │   └── store.ts           # Redux Store 구성
│   └── utils.ts               # 공통 유틸리티 함수 (shadcn/ui의 cn 함수 등)
│
├── public/                     # 정적 파일 디렉토리
│   ├── next.svg               # Next.js 로고
│   ├── vercel.svg             # Vercel 로고
│   └── ...                    # 기타 정적 리소스
│
├── .env.example                # 환경 변수 예제 파일
├── components.json             # shadcn/ui 설정 파일
├── eslint.config.mjs           # ESLint 설정 파일
├── next.config.ts              # Next.js 설정 파일
├── next-env.d.ts              # Next.js TypeScript 타입 정의
├── package.json                # 프로젝트 의존성 및 스크립트 정의
├── postcss.config.mjs          # PostCSS 설정 (Tailwind CSS 처리)
├── tsconfig.json               # TypeScript 컴파일러 설정
└── README.md                   # 프로젝트 문서 (현재 파일)
```

## 폴더 및 파일 설명

### `/app`
Next.js App Router의 핵심 디렉토리입니다. 이 폴더 내의 파일과 폴더 구조가 라우팅을 결정합니다.

- **`layout.tsx`**: 모든 페이지에 공통으로 적용되는 루트 레이아웃 컴포넌트입니다. 메타데이터, 폰트 설정, 전역 스타일을 포함합니다.
- **`page.tsx`**: 홈 페이지 (`/`) 컴포넌트입니다. Next.js에서 `page.tsx` 파일은 라우트의 UI를 정의합니다.
- **`globals.css`**: 전역 CSS 파일입니다. Tailwind CSS 디렉티브와 커스텀 CSS 변수(shadcn/ui 테마)를 포함합니다.
- **`favicon.ico`**: 웹사이트 파비콘입니다.

### `/components`
공통 컴포넌트를 저장하는 디렉토리입니다.

- **`providers/ReduxProvider.tsx`**: Redux Store를 애플리케이션에 제공하는 Provider 컴포넌트입니다. Client Component로 작성되어 있습니다.
- **`providers/ThemeProvider.tsx`**: next-themes의 ThemeProvider를 래핑한 컴포넌트입니다. 다크/라이트 모드 전환 기능을 제공합니다.
- **`theme/ThemeToggle.tsx`**: 다크/라이트 모드 전환 버튼 컴포넌트입니다. 탑바에 배치되어 사용자가 테마를 전환할 수 있습니다.

### `/features`
Feature-based 구조로 기능을 모듈화하는 디렉토리입니다. 각 기능별로 독립적인 폴더를 생성하여 컴포넌트, hooks, store, API 등을 관리합니다.

### `/lib`
공통 유틸리티 함수와 헬퍼 모듈을 저장하는 디렉토리입니다.

- **`utils.ts`**: 유틸리티 함수를 모아놓은 파일입니다. 현재는 `cn` 함수(clsx와 tailwind-merge를 결합한 클래스명 유틸리티)가 포함되어 있습니다.
- **`store/store.ts`**: Redux Store 설정 파일입니다. `configureStore`를 사용하여 Store를 생성하고 타입을 export합니다.
- **`hooks/redux.ts`**: Redux를 사용하기 위한 타입 안전 Hooks입니다. `useAppDispatch`와 `useAppSelector`를 제공합니다.

### `/public`
정적 파일(이미지, 아이콘, 폰트 등)을 저장하는 디렉토리입니다. 이 폴더의 파일은 `/` 경로에서 직접 접근 가능합니다.

### 루트 디렉토리 설정 파일

- **`package.json`**: 프로젝트의 메타데이터, 의존성 패키지 목록, npm 스크립트를 정의합니다.
- **`package-lock.json`**: 정확한 패키지 버전을 잠금하여 일관된 설치를 보장합니다.
- **`tsconfig.json`**: TypeScript 컴파일러 옵션을 설정합니다. 경로 별칭(`@/*`) 등이 정의되어 있습니다.
- **`next.config.ts`**: Next.js 프레임워크의 설정 파일입니다. 빌드 옵션, 환경 변수 등을 구성할 수 있습니다.
- **`postcss.config.mjs`**: PostCSS 설정 파일입니다. Tailwind CSS를 처리하기 위해 사용됩니다.
- **`eslint.config.mjs`**: ESLint 린터 설정 파일입니다. 코드 품질 규칙을 정의합니다.
- **`components.json`**: shadcn/ui 컴포넌트 라이브러리의 설정 파일입니다. 컴포넌트 경로, 스타일 설정 등을 포함합니다.
- **`next-env.d.ts`**: Next.js가 자동으로 생성하는 TypeScript 타입 정의 파일입니다.

## 설치 방법

이미 설치가 완료된 상태입니다. 새 환경에서 설치하려면:

```bash
npm install
```

## 실행 방법

### 개발 서버 실행
```bash
npm run dev
```

개발 서버는 [http://localhost:3000](http://localhost:3000)에서 실행됩니다.

### 프로덕션 빌드
```bash
npm run build
```

### 프로덕션 서버 실행
```bash
npm start
```

### 코드 린팅
```bash
npm run lint
```

## 현재 설정 상태

### ✅ 완료된 설정
- Redux Store 설정 및 Provider 연결 (`lib/store/store.ts`, `components/providers/ReduxProvider.tsx`)
- Redux 타입 안전 Hooks (`lib/hooks/redux.ts`)
- Feature-based 폴더 구조 기본 디렉토리 생성 (`features/`)
- 환경 변수 예제 파일 (`.env.example`)
- 다크/라이트 모드 테마 전환 기능 (`next-themes`, `components/providers/ThemeProvider.tsx`, `components/theme/ThemeToggle.tsx`)
- 인증 기능 (로그인 페이지, Redux 상태 관리, RTK Query API)
- 대시보드 페이지 (모니터링 위젯 컴포넌트)
- 사이드바 및 탑바 레이아웃 (접기/펼치기 기능)

### 🔄 추가 설정 가능 사항
- SignalR 연결 설정 (실시간 통신)
- 추가 Feature 모듈 개발 (각 기능별 폴더 및 파일 생성)
- API 서버 연결 및 통신 구현

## 주요 기능

### 인증 시스템
- 로그인 페이지 (`/login`)
- Redux를 통한 인증 상태 관리
- RTK Query를 사용한 로그인 API 통신
- 미인증 사용자 자동 리다이렉트

### 대시보드
- 출입통제 및 외곽감시 모니터링 대시보드
- 실시간 현황 위젯 (현재 내부 인원, 오늘 출입, 카메라 상태, 최근 알림 등)
- 모니터링 데이터 표시 (최근 출입 기록, 알림 목록, 위치별 현황, 장비 상태 등)

### 레이아웃
- 사이드바 (접기/펼치기 기능)
- 탑바 (접기/펼치기 기능)
- 테마 전환 버튼 (탑바 우측)

### 테마 시스템
- 다크/라이트 모드 지원
- 시스템 테마 자동 감지
- 로컬 스토리지를 통한 설정 저장
- SSR 호환 (깜빡임 없는 전환)

## 참고 자료

- [Next.js 공식 문서](https://nextjs.org/docs)
- [React 공식 문서](https://react.dev)
- [Redux Toolkit 공식 문서](https://redux-toolkit.js.org)
- [Tailwind CSS 공식 문서](https://tailwindcss.com/docs)
- [shadcn/ui 공식 문서](https://ui.shadcn.com)
- [next-themes 공식 문서](https://github.com/pacocoursey/next-themes)
