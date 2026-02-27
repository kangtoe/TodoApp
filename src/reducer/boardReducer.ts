import type { BoardState, ColumnStatus, Todo } from '../types/todo';

export type BoardAction =
  | { type: 'ADD_TODO'; payload: Omit<Todo, 'id' | 'createdAt' | 'order'> }
  | { type: 'EDIT_TODO'; payload: { id: string; updates: Partial<Todo> } }
  | { type: 'DELETE_TODO'; payload: { id: string } }
  | { type: 'MOVE_TODO'; payload: { todoId: string; toStatus: ColumnStatus; newOrder: number } }
  | { type: 'REORDER'; payload: { activeId: string; overId: string } };

export function boardReducer(state: BoardState, action: BoardAction): BoardState {
  switch (action.type) {
    case 'ADD_TODO': {
      const sameColumn = state.todos.filter(t => t.status === action.payload.status);
      const newTodo: Todo = {
        ...action.payload,
        id: crypto.randomUUID(),
        createdAt: Date.now(),
        order: sameColumn.length,
      };
      return { todos: [...state.todos, newTodo] };
    }

    case 'EDIT_TODO': {
      const { id, updates } = action.payload;
      return {
        todos: state.todos.map(t => {
          if (t.id !== id) return t;
          const updated = { ...t, ...updates };
          if (!updates.priority) delete updated.priority;
          if (!updates.dueDate) delete updated.dueDate;
          if (!updates.tags || updates.tags.length === 0) delete updated.tags;
          if (!updates.color) delete updated.color;
          return updated;
        }),
      };
    }

    case 'DELETE_TODO': {
      return {
        todos: state.todos.filter(t => t.id !== action.payload.id),
      };
    }

    case 'MOVE_TODO': {
      const { todoId, toStatus, newOrder } = action.payload;
      return {
        todos: state.todos.map(t =>
          t.id === todoId ? { ...t, status: toStatus, order: newOrder } : t,
        ),
      };
    }

    case 'REORDER': {
      const { activeId, overId } = action.payload;
      if (activeId === overId) return state;

      const active = state.todos.find(t => t.id === activeId);
      const over = state.todos.find(t => t.id === overId);
      if (!active || !over) return state;

      const columnTodos = state.todos
        .filter(t => t.status === active.status)
        .sort((a, b) => a.order - b.order);

      const oldIndex = columnTodos.findIndex(t => t.id === activeId);
      const newIndex = columnTodos.findIndex(t => t.id === overId);

      // 배열에서 제거 후 새 위치에 삽입
      const reordered = [...columnTodos];
      const [moved] = reordered.splice(oldIndex, 1);
      reordered.splice(newIndex, 0, moved);

      // order 재계산
      const updatedIds = new Map(reordered.map((t, i) => [t.id, i]));

      return {
        todos: state.todos.map(t =>
          updatedIds.has(t.id) ? { ...t, order: updatedIds.get(t.id)! } : t,
        ),
      };
    }

    default:
      return state;
  }
}
