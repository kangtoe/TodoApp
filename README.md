# Kanban Todo App

React의 핵심 개념(상태 관리, 컴포넌트 설계, 최적화)을 실습하기 위한 **학습용 칸반 보드 Todo App** 프로젝트.
단순 CRUD를 넘어 칸반 보드 레이아웃, 컬럼 간 Drag & Drop, 태그, 우선순위, 마감일, 다크모드 등
실무에서 활용되는 패턴을 직접 구현한다.

## 학습 목표

- useState와 useReducer의 차이를 이해하고 적절히 사용한다
- 불변성 유지 원칙을 체득한다 (spread, map, filter)
- 컴포넌트 분리 기준을 세우고 역할별로 나눈다
- LocalStorage를 활용한 데이터 영속화를 구현한다
- 커스텀 훅, React.memo 등 심화 패턴을 적용한다

## 주요 기능

### 핵심 기능

| 기능 | 설명 |
|------|------|
| **칸반 보드** | 4개 컬럼(New task, Scheduled, In progress, Completed)으로 할 일을 시각적으로 분류 |
| **할 일 추가** | 컬럼 내 (+) 버튼으로 새 할 일 생성 |
| **할 일 수정** | 할 일 카드 클릭 시 수정 모달 |
| **할 일 삭제** | 개별 할 일 삭제 |
| **Drag & Drop** | 할 일을 드래그하여 컬럼 간 이동 및 컬럼 내 순서 변경 |
| **데이터 영속화** | LocalStorage에 자동 저장, 새로고침 시 복원 |

### 확장 기능

| 기능 | 설명 |
|------|------|
| **태그** | 할 일에 태그 부착, 칩 UI로 입력 |
| **우선순위** | low / medium / high 3단계 우선순위 설정 |
| **마감일** | 마감일 설정, 남은 기간 표시 |
| **카드 색상** | OKLCH 기반 7색 카드 아웃라인 색상 지정 |
| **필터링** | 태그 / 마감일(Overdue) 기반 필터링 |
| **다크모드** | 라이트/다크 테마 전환, 설정 저장 |

## 기술 스택

| 구분 | 기술 | 선택 이유 |
|------|------|-----------|
| 빌드 도구 | **Vite 7** | 빠른 HMR, 간결한 설정 |
| UI | **React 19 + TypeScript** | 학습 대상, 타입 안정성 |
| 스타일링 | **Tailwind CSS v4** | 유틸리티 퍼스트, OKLCH 색공간 활용 |
| Drag & Drop | **@dnd-kit** | 경량, React 친화적, 다중 컨테이너 지원 |
| 저장소 | **LocalStorage** | 별도 백엔드 없이 데이터 영속화 |

## 실행

```bash
# 의존성 설치
npm install

# 개발 서버
npm run dev

# 빌드
npm run build

# 빌드 미리보기
npm run preview
```

## 프로젝트 구조

```
src/
├── components/      # UI 컴포넌트
│   ├── Board/       # 칸반 보드
│   ├── Column/      # 컬럼
│   ├── TodoCard/    # 할 일 카드
│   ├── TodoForm/    # 할 일 생성/수정 모달
│   ├── FilterBar/   # 필터 바
│   ├── Header/      # 헤더
│   ├── ThemeToggle/ # 테마 토글
│   └── Tag/         # 태그
├── reducer/         # boardReducer (상태 관리)
├── hooks/           # useBoard (커스텀 훅)
├── context/         # ThemeContext (다크모드)
├── types/           # 타입 정의
├── utils/           # LocalStorage 유틸
└── styles/          # 글로벌 CSS
```

## 관련 문서

- [아키텍처](docs/ARCHITECTURE.md) — 프로젝트 구조, 컴포넌트 설계, 상태 관리, 학습 포인트
- [UI 디자인](docs/UI-DESIGN.md) — 와이어프레임, 색상 체계, 다크모드, 구현 로드맵
