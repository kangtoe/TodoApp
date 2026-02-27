# Architecture — 프로젝트 구조 & 설계

---

## 1. 프로젝트 구조

```
src/
├── main.tsx                        # 앱 엔트리포인트
├── App.tsx                         # 루트 컴포넌트 (ThemeProvider 래핑)
│
├── types/
│   └── todo.ts                     # Todo, ColumnStatus, Priority 등 타입 정의
│
├── reducer/
│   └── boardReducer.ts             # 칸반 보드 리듀서 (액션 + 상태 변환)
│
├── hooks/
│   └── useBoard.ts                 # 커스텀 훅 (useReducer + localStorage)
│
├── context/
│   └── ThemeContext.tsx             # 다크모드 Context + Provider + useTheme
│
├── utils/
│   └── storage.ts                  # localStorage 읽기/쓰기 유틸
│
├── components/
│   ├── Board/
│   │   ├── Board.tsx               # 칸반 보드 전체 (DndContext)
│   │   └── Board.module.css
│   ├── Column/
│   │   ├── Column.tsx              # 개별 컬럼 (SortableContext + Droppable)
│   │   └── Column.module.css
│   ├── TodoCard/
│   │   ├── TodoCard.tsx            # 할 일 카드 (React.memo, Draggable)
│   │   └── TodoCard.module.css
│   ├── TodoForm/
│   │   ├── TodoForm.tsx            # 할 일 추가/수정 모달
│   │   └── TodoForm.module.css
│   ├── Tag/
│   │   ├── Tag.tsx                 # 색상 태그 뱃지
│   │   └── Tag.module.css
│   ├── Header/
│   │   ├── Header.tsx              # 앱 헤더 (햄버거 메뉴, 타이틀, 설정)
│   │   └── Header.module.css
│   ├── MobileNav/
│   │   ├── MobileNav.tsx           # 모바일 하단 내비게이션 바
│   │   └── MobileNav.module.css
│   └── ThemeToggle/
│       ├── ThemeToggle.tsx         # 다크/라이트 토글 버튼
│       └── ThemeToggle.module.css
│
└── styles/
    └── global.css                  # 전역 스타일 + CSS 변수 (테마)
```

### 디렉토리 분리 기준
- **types/**: 여러 파일에서 공유하는 타입 정의
- **reducer/**: 순수 함수인 리듀서를 별도 관리 (테스트 용이)
- **hooks/**: 비즈니스 로직을 캡슐화하는 커스텀 훅
- **context/**: 전역 상태 (테마)
- **utils/**: 범용 유틸리티 함수
- **components/**: 컴포넌트별 폴더 (TSX + CSS Module 함께 배치)

---

## 2. 컴포넌트 설계

### 2.1 컴포넌트 트리

```
App
└── ThemeProvider
    └── Board
        ├── Header
        │   └── ThemeToggle
        ├── Column ("New task", count: 8)
        │   ├── TodoCard
        │   │   └── Tag ("Feedback")
        │   ├── TodoCard
        │   └── ...
        ├── Column ("Scheduled", count: 4)
        │   └── TodoCard ...
        ├── Column ("In progress", count: 3)
        │   └── TodoCard ...
        ├── Column ("Completed", count: 3)
        │   └── TodoCard ...
        ├── TodoForm (모달, 추가/수정 시 표시)
        └── MobileNav (모바일에서만 표시)
```

### 2.2 컴포넌트별 역할과 Props

#### `App` (루트)
- 역할: ThemeProvider로 앱 전체를 감싸는 최상위 컴포넌트
- Props: 없음

#### `Board` (메인 컨테이너)
- 역할: useBoard 훅 호출, DndContext 제공, 컬럼 배치
- Props: 없음 (자체적으로 useBoard 호출)
- 핵심: `@dnd-kit/core`의 `DndContext`로 전체 드래그 영역 관리
- 반응형: 데스크톱은 가로 칸반 / 모바일은 탭 전환

#### `Column`
- 역할: 하나의 상태 컬럼, 컬럼 헤더(제목 + 갯수), 할 일 목록 렌더링
- Props:
  - `columnId: ColumnStatus`
  - `title: string`
  - `todos: Todo[]`
  - `onAddTodo: (columnId: ColumnStatus) => void`
  - `onEditTodo: (todo: Todo) => void`
  - `onDeleteTodo: (todoId: string) => void`
- 핵심: `@dnd-kit/sortable`의 `SortableContext` + `useDroppable`

#### `TodoCard` (React.memo)
- 역할: 개별 할 일 카드 표시 (제목, 태그, 우선순위, 마감일)
- Props:
  - `todo: Todo`
  - `onEdit: (todo: Todo) => void`
  - `onDelete: (todoId: string) => void`
- 최적화: React.memo로 불필요한 리렌더 방지
- 핵심: `@dnd-kit/sortable`의 `useSortable`로 드래그 가능

#### `TodoForm` (모달)
- 역할: 할 일 추가/수정 폼 (제목, 우선순위, 마감일, 태그 입력)
- Props:
  - `mode: 'add' | 'edit'`
  - `todo?: Todo` (수정 시)
  - `columnId?: ColumnStatus` (추가 시)
  - `onSubmit: (todo: Omit<Todo, 'id' | 'createdAt' | 'order'>) => void`
  - `onClose: () => void`

#### `Tag`
- 역할: 색상 태그 뱃지 (Feedback, ASAP, blocked 등)
- Props:
  - `text: string`

#### `Header`
- 역할: 앱 상단 바 (햄버거 메뉴, 프로젝트 제목, 설정 아이콘)
- Props:
  - `title: string`
- 포함: ThemeToggle

#### `MobileNav`
- 역할: 모바일 하단 내비게이션 (Schedule, Tasks, Notes, More)
- Props:
  - `activeTab: string`
  - `onTabChange: (tab: string) => void`

#### `ThemeToggle`
- 역할: 다크/라이트 모드 전환 버튼
- Props: 없음 (useTheme 훅으로 직접 접근)

### 2.3 컴포넌트 분리 기준

| 기준 | 설명 | 예시 |
|------|------|------|
| **단일 책임** | 각 컴포넌트는 하나의 역할만 담당 | TodoCard = 카드 표시, Column = 컬럼 관리 |
| **재사용성** | 독립적으로 사용 가능한 단위로 분리 | Tag 컴포넌트 |
| **상태 소유 vs 표현** | Container(Board)와 Presentational(TodoCard) 분리 | Board가 상태 관리, 나머지는 표현 |
| **변경 빈도** | 자주 변경되는 부분을 분리하여 최적화 | TodoCard에 React.memo 적용 |
| **복잡도 관리** | 한 컴포넌트가 너무 커지면 하위로 분리 | TodoCard 안의 Tag를 별도 분리 |

---

## 3. 상태 관리 설계

### 3.1 타입 정의

```typescript
// types/todo.ts

type ColumnStatus = 'new' | 'scheduled' | 'in_progress' | 'completed';

type Priority = 'low' | 'medium' | 'high';

type Todo = {
  id: string;            // crypto.randomUUID()
  title: string;         // 할 일 내용
  createdAt: number;     // Date.now()
  priority?: Priority;   // 우선순위 (선택)
  dueDate?: string;      // "YYYY-MM-DD" (선택)
  status: ColumnStatus;  // 칸반 컬럼 위치 (completed 여부도 이걸로 판단)
  order: number;         // 컬럼 내 정렬 순서
  tags?: string[];       // ["Feedback", "ASAP", "blocked"] (선택)
};

interface BoardState {
  todos: Todo[];
}
```

### 3.2 Reducer 액션

```typescript
// reducer/boardReducer.ts

type BoardAction =
  | { type: 'ADD_TODO';    payload: Omit<Todo, 'id' | 'createdAt' | 'order'> }
  | { type: 'EDIT_TODO';   payload: { id: string; updates: Partial<Todo> } }
  | { type: 'DELETE_TODO';  payload: { id: string } }
  | { type: 'MOVE_TODO';   payload: { todoId: string; toStatus: ColumnStatus; newOrder: number } }
  | { type: 'REORDER';     payload: { activeId: string; overId: string } };
```

### 3.3 Reducer 동작 (불변성 유지)

| 액션 | 처리 방식 |
|------|-----------|
| ADD_TODO | `[...state.todos, { ...payload, id: uuid(), createdAt: now, order }]` |
| EDIT_TODO | `todos.map(t => t.id === id ? { ...t, ...updates } : t)` |
| DELETE_TODO | `todos.filter(t => t.id !== id)` |
| MOVE_TODO | `todos.map(t => t.id === todoId ? { ...t, status: toStatus, order: newOrder } : t)` — 완료 처리도 이 액션으로 (→ 'completed' 컬럼 이동) |
| REORDER | 같은 컬럼 내에서 active를 제거 후 over 위치에 삽입, order 재계산 |

### 3.4 커스텀 훅 `useBoard`

```typescript
// hooks/useBoard.ts — 구조 개요

function useBoard() {
  // 1. useReducer로 보드 상태 관리
  const [state, dispatch] = useReducer(boardReducer, initialState, loadBoard);

  // 2. useEffect로 localStorage 동기화
  useEffect(() => { saveBoard(state); }, [state]);

  // 3. useMemo로 컬럼별 할 일 분류
  const columns = useMemo(() => ({
    new:         state.todos.filter(t => t.status === 'new').sort(byOrder),
    scheduled:   state.todos.filter(t => t.status === 'scheduled').sort(byOrder),
    in_progress: state.todos.filter(t => t.status === 'in_progress').sort(byOrder),
    completed:   state.todos.filter(t => t.status === 'completed').sort(byOrder),
  }), [state.todos]);

  // 4. 핸들러 함수들
  const addTodo = useCallback(...);
  const editTodo = useCallback(...);
  const deleteTodo = useCallback(...);
  const moveTodo = useCallback(...);       // 컬럼 간 이동 (완료 처리 포함)
  const reorderTodo = useCallback(...);    // 컬럼 내 정렬

  // 5. DnD 핸들러
  const handleDragEnd = useCallback((event: DragEndEvent) => {
    // active.id와 over를 분석하여 moveTodo 또는 reorderTodo 호출
  }, []);

  return { columns, addTodo, editTodo, deleteTodo,
           moveTodo, reorderTodo, handleDragEnd };
}
```

### 3.5 useState vs useReducer 사용 구분

| 상태 | 훅 | 이유 |
|------|-----|------|
| `todos` (보드 전체) | **useReducer** | 5가지 액션으로 복잡한 상태 변화 |
| `theme` | **useState** | 단순 값 전환 (light/dark) |
| `activeTab` (모바일) | **useState** | 단순 탭 전환 |
| `isFormOpen` | **useState** | 모달 열기/닫기 |
| `editingTodo` | **useState** | 현재 수정 중인 할 일 |

---

## 4. 핵심 학습 포인트

### 4.1 필수 학습

#### useState vs useReducer
- **useState**: 단순한 상태 (토글, 입력값, 모달 열기)에 적합
- **useReducer**: 상태 변경 로직이 복잡하고 액션이 여러 종류일 때 적합
- 이 프로젝트에서는 보드(todos)를 useReducer로, 나머지를 useState로 관리하여 차이를 직접 비교

#### 불변성 유지
- 직접 배열/객체를 수정하지 않고 항상 **새 참조**를 생성
- `spread (...)`: 객체/배열 복사 후 일부 변경 → EDIT_TODO에서 활용
- `map()`: 특정 요소만 변환한 새 배열 생성 → MOVE_TODO, EDIT_TODO
- `filter()`: 조건에 맞는 요소만 남긴 새 배열 생성 → DELETE_TODO, 컬럼별 분류
- React는 참조 비교로 리렌더를 결정하므로 불변성이 필수

#### key의 역할
- React가 리스트 렌더링 시 각 요소를 **식별**하는 데 사용
- `todo.id`를 key로 사용 (index 사용 금지 — 순서/컬럼 변경 시 문제)
- Drag & Drop으로 컬럼 간 이동해도 key가 안정적이면 DOM을 효율적으로 업데이트

#### 컴포넌트 분리 기준
- **단일 책임 원칙**: Board = 상태 관리, Column = 컬럼 표현, TodoCard = 카드 표현
- **재사용성**: Tag는 독립 컴포넌트
- **상태 소유 vs 표현**: Container(Board) / Presentational(TodoCard) 패턴

#### LocalStorage 연동
- `useEffect`로 상태 변경 시 자동 저장
- `useReducer`의 세 번째 인자(초기화 함수)로 저장된 데이터 로드
- JSON.stringify / JSON.parse로 직렬화

### 4.2 심화 학습

#### 커스텀 훅 (useBoard)
- 보드 상태 + DnD 로직 + localStorage를 하나의 훅으로 캡슐화
- 컴포넌트에서 **UI 로직**만 남기고 **비즈니스 로직**은 훅으로 분리
- 재사용 가능하고 테스트하기 쉬운 구조

#### React.memo
- props가 변경되지 않으면 리렌더를 건너뛰는 최적화
- TodoCard에 적용 — 다른 컬럼의 할 일이 변경될 때 불필요한 리렌더 방지
- 콜백 함수는 useCallback과 함께 사용해야 효과적

#### 상태 정규화
- 모든 할 일을 flat 배열로 관리 (`todos: Todo[]`)
- 컬럼별 분류는 `useMemo`로 `status` 기준 파생 → 단일 진실 소스 유지
