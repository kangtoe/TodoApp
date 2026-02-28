# Kanban Todo App

React 학습용 칸반 보드 Todo 애플리케이션.

## 주요 기능

- 4개 컬럼 칸반 보드 (New task / Scheduled / In progress / Completed)
- 드래그 앤 드롭으로 컬럼 간 이동 및 정렬
- 할 일 추가, 수정, 삭제
- 우선순위, 마감일, 태그, 카드 색상 지정
- 태그 / 마감일 기반 필터링
- 다크모드 지원
- LocalStorage 자동 저장

## 기술 스택

| 구분 | 기술 |
|------|------|
| 빌드 | Vite 7 |
| UI | React 19 + TypeScript |
| 스타일링 | Tailwind CSS v4 |
| DnD | @dnd-kit |
| 저장소 | LocalStorage |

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
├── components/     # UI 컴포넌트
│   ├── Board/      # 칸반 보드
│   ├── Column/     # 컬럼
│   ├── TodoCard/   # 할 일 카드
│   ├── TodoForm/   # 할 일 생성/수정 모달
│   ├── FilterBar/  # 필터 바
│   ├── Header/     # 헤더
│   ├── ThemeToggle/ # 테마 토글
│   └── Tag/        # 태그
├── reducer/        # boardReducer (상태 관리)
├── hooks/          # useBoard (커스텀 훅)
├── context/        # ThemeContext (다크모드)
├── types/          # 타입 정의
├── utils/          # LocalStorage 유틸
└── styles/         # 글로벌 CSS
```

## 상세 문서

- [기획 문서](docs/README.md)
- [아키텍처](docs/ARCHITECTURE.md)
- [UI 디자인](docs/UI-DESIGN.md)
