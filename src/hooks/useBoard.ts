import { useReducer, useEffect, useMemo, useCallback } from 'react';
import type { DragEndEvent } from '@dnd-kit/core';
import { boardReducer } from '../reducer/boardReducer';
import { loadBoard, saveBoard } from '../utils/storage';
import type { ColumnStatus, Todo } from '../types/todo';

export function useBoard() {
  const [state, dispatch] = useReducer(boardReducer, undefined, loadBoard);

  // localStorage 동기화
  useEffect(() => {
    saveBoard(state);
  }, [state]);

  // 컬럼별 할 일 분류
  const columns = useMemo(() => {
    const byOrder = (a: Todo, b: Todo) => a.order - b.order;
    return {
      new: state.todos.filter(t => t.status === 'new').sort(byOrder),
      scheduled: state.todos.filter(t => t.status === 'scheduled').sort(byOrder),
      in_progress: state.todos.filter(t => t.status === 'in_progress').sort(byOrder),
      completed: state.todos.filter(t => t.status === 'completed').sort(byOrder),
    };
  }, [state.todos]);

  const addTodo = useCallback(
    (todo: Omit<Todo, 'id' | 'createdAt' | 'order'>) => {
      dispatch({ type: 'ADD_TODO', payload: todo });
    },
    [],
  );

  const editTodo = useCallback((id: string, updates: Partial<Todo>) => {
    dispatch({ type: 'EDIT_TODO', payload: { id, updates } });
  }, []);

  const deleteTodo = useCallback((id: string) => {
    dispatch({ type: 'DELETE_TODO', payload: { id } });
  }, []);

  const moveTodo = useCallback(
    (todoId: string, toStatus: ColumnStatus, newOrder: number) => {
      dispatch({ type: 'MOVE_TODO', payload: { todoId, toStatus, newOrder } });
    },
    [],
  );

  const reorderTodo = useCallback((activeId: string, overId: string) => {
    dispatch({ type: 'REORDER', payload: { activeId, overId } });
  }, []);

  // DnD 핸들러
  const handleDragEnd = useCallback(
    (event: DragEndEvent) => {
      const { active, over } = event;
      if (!over) return;

      const activeId = active.id as string;
      const overId = over.id as string;

      const activeTodo = state.todos.find(t => t.id === activeId);
      if (!activeTodo) return;

      // over가 컬럼 ID인 경우 (빈 컬럼에 드롭)
      const columnIds: string[] = ['new', 'scheduled', 'in_progress', 'completed'];
      if (columnIds.includes(overId)) {
        const toStatus = overId as ColumnStatus;
        const targetTodos = state.todos.filter(t => t.status === toStatus);
        moveTodo(activeId, toStatus, targetTodos.length);
        return;
      }

      // over가 다른 Todo인 경우
      const overTodo = state.todos.find(t => t.id === overId);
      if (!overTodo) return;

      if (activeTodo.status === overTodo.status) {
        // 같은 컬럼 내 정렬
        reorderTodo(activeId, overId);
      } else {
        // 다른 컬럼으로 이동
        moveTodo(activeId, overTodo.status, overTodo.order);
      }
    },
    [state.todos, moveTodo, reorderTodo],
  );

  return {
    columns,
    addTodo,
    editTodo,
    deleteTodo,
    moveTodo,
    reorderTodo,
    handleDragEnd,
  };
}
