# UI Design — 와이어프레임 & 스타일 & 로드맵

---

## 1. 데스크톱 — 칸반 보드

```
┌──────────────────────────────────────────────────────────────────────────────┐
│  ☰  Website Development                                           ⚙️  ☀/🌙 │
├──────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  New task (8)       Scheduled (4)       In progress (3)    Completed (3)     │
│  ─────────────      ─────────────       ─────────────      ──────────────    │
│                                                                              │
│  ┌─────────────┐   ┌─────────────┐    ┌─────────────┐    ┌──────────────┐   │
│  │ 👤           │   │ 👤           │    │ 👤           │    │ 👤            │   │
│  │ Deploy the   │   │ Design the   │    │ Write        │    │ Research      │   │
│  │ website to   │   │ entire       │    │ website copy │    │ potential CMS │   │
│  │ development  │   │ website in   │    │              │    │ platforms ... │   │
│  │ hosting      │   │ a chosen     │    │ 3 days left  │    │               │   │
│  │ server       │   │ style        │    │ ✓ 1/3       │    │ 💬2  ✓ 4/4   │   │
│  └─────────────┘   │              │    └─────────────┘    └──────────────┘   │
│                     │ 6 days left  │                                          │
│  ┌─────────────┐   └─────────────┘    ┌─────────────┐    ┌──────────────┐   │
│  │ 👤           │                      │ 👤           │    │ 👤            │   │
│  │ Review and   │   ┌─────────────┐    │ Design       │    │ Develop a     │   │
│  │ comment on   │   │ 👤           │    │ drafts in 3  │    │ structure for │   │
│  │ website      │   │ Write meta   │    │ different    │    │ a new website │   │
│  │ design       │   │ title & meta │    │ styles       │    │               │   │
│  │              │   │ description  │    │              │    │ 💬2  ✓ 4/4   │   │
│  │ [Feedback]   │   │ for each     │    │ [ASAP]       │    └──────────────┘   │
│  └─────────────┘   │ page         │    │ Due tomorrow │                       │
│                     └─────────────┘    └─────────────┘    ┌──────────────┐   │
│  ┌─────────────┐                                          │ ... refs from │   │
│  │ 👤           │   ┌─────────────┐    ┌─────────────┐    │ industry      │   │
│  │ Fix all the  │   │ 👤           │    │ 👤           │    └──────────────┘   │
│  │ bugs         │   │ Develop the  │    │ Design       │                       │
│  │ reported by  │   │ website      │    │ mockups ...  │                       │
│  │ the team     │   │ using the    │    └─────────────┘                       │
│  └─────────────┘   │ chosen CMS   │                                          │
│                     │ platform     │                                          │
│  ┌─────────────┐   │              │                                          │
│  │ 👤           │   │ [blocked]    │                                          │
│  │ Prepare      │   │ 10 days left │                                          │
│  │ design files │   │ ✓ 0/4       │                                          │
│  │ for web dev  │   └─────────────┘                                          │
│  │ ✓ 0/2       │                                                             │
│  └─────────────┘   ┌─────────────┐                                          │
│                     │ 👤           │                                          │
│  ...more cards      │ Implement    │                                          │
│                     │ responsive   │                                          │
│                     │ design       │                                          │
│                     └─────────────┘                                          │
│                                                                              │
└──────────────────────────────────────────────────────────────────────────────┘
```

---

## 2. 모바일 — 탭 기반 리스트

```
┌───────────────────────────┐
│ 9:41                 📶🔋 │
├───────────────────────────┤
│ ☰  Website Development ⋯ │
├───────────────────────────┤
│ New task(8) Scheduled(4)  │
│ In progress(3)            │
│ ━━━━━━━━━━                │ ← 선택된 탭 언더라인
├───────────────────────────┤
│                           │
│ ┌───────────────────────┐ │
│ │ 👤 Deploy the website │ │
│ │    to the development │ │
│ │    hosting server     │ │
│ └───────────────────────┘ │
│                           │
│ ┌───────────────────────┐ │
│ │ 👤 Review and comment │ │
│ │    on website design  │ │
│ │    [Feedback]         │ │
│ └───────────────────────┘ │
│                           │
│ ┌───────────────────────┐ │
│ │ 👤 Fix all the bugs   │ │
│ │    reported by the    │ │
│ │    team               │ │
│ └───────────────────────┘ │
│                           │
│ ┌───────────────────────┐ │
│ │ 👤 Prepare design     │ │
│ │    files for web   ⊕  │ │ ← FAB 버튼
│ │    developer  ✓ 0/2   │ │
│ └───────────────────────┘ │
│                           │
│ ┌───────────────────────┐ │
│ │ 👤 Send new website   │ │
│ │    link to the team   │ │
│ └───────────────────────┘ │
│                           │
│ ┌───────────────────────┐ │
│ │ 👤 Review the new     │ │
│ │    website and        │ │
│ │    provide feedback   │ │
│ └───────────────────────┘ │
│                           │
├───────────────────────────┤
│ 📅        📋        📄  ⋯ │
│ Schedule  Tasks   Notes   │ ← 하단 내비게이션
└───────────────────────────┘
```

---

## 3. 할 일 카드 구성 요소

```
┌─────────────────────────┐
│                         │
│ 할 일 제목 텍스트        │
│ (최대 2-3줄)            │
│                         │
│ [태그]   🔴 high        │ ← 태그 뱃지 + 우선순위
│          6 days left    │ ← 마감일 남은 기간
└─────────────────────────┘
```

---

## 4. 태그 색상 체계

| 태그 | 배경색 | 텍스트 색상 | 용도 |
|------|--------|------------|------|
| Feedback | `#ffe0e0` (연한 빨강) | `#d32f2f` | 피드백 필요 |
| ASAP | `#e0f7e0` (연한 초록) | `#2e7d32` | 긴급 |
| blocked | `#e0f0ff` (연한 파랑) | `#1565c0` | 차단됨 |
| 커스텀 | 사용자 지정 | 자동 계산 | - |

---

## 5. 다크모드 색상

| 요소 | 라이트 | 다크 |
|------|--------|------|
| 배경 | `#f5f5f5` | `#1a1a2e` |
| 보드 배경 | `#ffffff` | `#16213e` |
| 카드 배경 | `#ffffff` | `#0f3460` |
| 텍스트 | `#333333` | `#e0e0e0` |
| 보조 텍스트 | `#888888` | `#a0a0a0` |
| 컬럼 헤더 | `#f0f0f0` | `#1a1a3e` |

---

## 6. 구현 로드맵

### Phase 1: 프로젝트 세팅
1. Vite + React + TypeScript 프로젝트 초기화
2. @dnd-kit 의존성 설치
3. 디렉토리 구조 생성

### Phase 2: 핵심 로직 (UI 없이)
4. 타입 정의 (`types/todo.ts`)
5. localStorage 유틸 (`utils/storage.ts`)
6. Board Reducer 구현 (`reducer/boardReducer.ts`)
7. 커스텀 훅 구현 (`hooks/useBoard.ts`)

### Phase 3: 기본 UI — 칸반 보드
8. 전역 스타일 + CSS 변수 (`styles/global.css`)
9. Header 컴포넌트
10. Tag 컴포넌트 (작은 단위부터)
11. TodoCard 컴포넌트 (React.memo)
12. Column 컴포넌트
13. Board 컨테이너

### Phase 4: Drag & Drop
14. DndContext + SortableContext 통합
15. 컬럼 내 정렬 (같은 상태)
16. 컬럼 간 이동 (상태 변경)

### Phase 5: 확장 기능
17. TodoForm 모달 (추가/수정)
18. 다크모드 Context + ThemeToggle
19. 반응형 레이아웃 (모바일 탭 + MobileNav)

### Phase 6: 마무리
20. App.tsx 조합 + ThemeProvider 래핑
21. 전체 동작 테스트
22. 빌드 확인 (`npm run build`)
