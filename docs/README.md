# React Kanban Todo App (고급 버전)

## 프로젝트 개요

### 목적
React의 핵심 개념(상태 관리, 컴포넌트 설계, 최적화)을 실습하기 위한 **학습용 칸반 보드 Todo App** 프로젝트.
단순 CRUD를 넘어 칸반 보드 레이아웃, 컬럼 간 Drag & Drop, 태그, 우선순위, 마감일, 다크모드 등
실무에서 활용되는 패턴을 직접 구현한다.

### 학습 목표
- useState와 useReducer의 차이를 이해하고 적절히 사용한다
- 불변성 유지 원칙을 체득한다 (spread, map, filter)
- 컴포넌트 분리 기준을 세우고 역할별로 나눈다
- LocalStorage를 활용한 데이터 영속화를 구현한다
- 커스텀 훅, React.memo 등 심화 패턴을 적용한다

---

## 기술 스택

| 구분 | 기술 | 선택 이유 |
|------|------|-----------|
| 빌드 도구 | **Vite** | 빠른 HMR, 간결한 설정 |
| UI 라이브러리 | **React 19** | 학습 대상, Vite 기본 설치 버전 |
| 언어 | **TypeScript** | 타입 안정성, 자동완성 지원 |
| Drag & Drop | **@dnd-kit** | 경량, React 친화적, 다중 컨테이너 지원 |
| 스타일링 | **CSS Variables + CSS Modules** | 다크모드 전환 + 컴포넌트별 스코핑 |
| 저장소 | **LocalStorage** | 별도 백엔드 없이 데이터 영속화 |

### 의존성 목록
```json
{
  "dependencies": {
    "react": "^19.x",
    "react-dom": "^19.x",
    "@dnd-kit/core": "^6.x",
    "@dnd-kit/sortable": "^8.x",
    "@dnd-kit/utilities": "^3.x"
  },
  "devDependencies": {
    "typescript": "^5.x",
    "@vitejs/plugin-react": "^4.x",
    "vite": "^6.x"
  }
}
```

---

## 기능 명세

### 필수 기능 (MVP)

| 기능 | 설명 |
|------|------|
| **칸반 보드** | 4개 컬럼(New task, Scheduled, In progress, Completed)으로 할 일을 시각적으로 분류 |
| **할 일 추가** | FAB(+) 버튼 또는 컬럼 내 추가로 새 할 일 생성 |
| **할 일 삭제** | 개별 할 일 삭제 |
| **할 일 수정** | 할 일 클릭 시 수정 모드 |
| **컬럼 간 Drag & Drop** | 할 일을 드래그하여 다른 컬럼(상태)으로 이동 |
| **컬럼 내 정렬** | 같은 컬럼 안에서 드래그하여 순서 변경 |
| **데이터 영속화** | LocalStorage에 자동 저장, 새로고침 시 복원 |

### 확장 기능

| 기능 | 설명 |
|------|------|
| **태그** | 할 일에 색상 태그 부착 (Feedback, ASAP, blocked 등) |
| **우선순위** | low / medium / high 3단계 우선순위 설정 |
| **마감일** | 할 일별 마감일 설정, "6 days left" 등 남은 기간 표시 |
| **다크모드** | 라이트/다크 테마 전환, 설정 저장 |
| **반응형 레이아웃** | 데스크톱: 칸반 보드 / 모바일: 탭 기반 리스트 |

---

## 관련 문서

- [ARCHITECTURE.md](./ARCHITECTURE.md) — 프로젝트 구조, 컴포넌트 설계, 상태 관리, 학습 포인트
- [UI-DESIGN.md](./UI-DESIGN.md) — 와이어프레임, 색상 체계, 다크모드, 구현 로드맵
