import type { BoardState } from '../types/todo';

const STORAGE_KEY = 'kanban-board';

export function loadBoard(): BoardState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw) as BoardState;
    }
  } catch {
    // 파싱 실패 시 초기값 반환
  }
  return { todos: [] };
}

export function saveBoard(state: BoardState): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}
