import { memo } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import type { Todo } from '../../types/todo';
import { CARD_COLORS } from '../../types/todo';
import { Tag } from '../Tag/Tag';

interface TodoCardProps {
  todo: Todo;
  onEdit: (todo: Todo) => void;
  onDelete: (todoId: string) => void;
}

function getDaysLeft(dueDate: string): string {
  const diff = new Date(dueDate).getTime() - Date.now();
  const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
  if (days < 0) return 'Overdue';
  if (days === 0) return 'Due today';
  if (days === 1) return 'Due tomorrow';
  return `${days} days left`;
}

const PRIORITY_COLOR: Record<string, string> = {
  low: 'var(--color-priority-low)',
  medium: 'var(--color-priority-medium)',
  high: 'var(--color-priority-high)',
};

export const TodoCard = memo(function TodoCard({ todo, onEdit, onDelete }: TodoCardProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: todo.id });

  const cardColor = todo.color
    ? CARD_COLORS.find(c => c.id === todo.color)?.value
    : undefined;

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div ref={setNodeRef} style={style} className="relative group">
      <div
        className={`bg-bg-card rounded-[10px] p-3.5 shadow-card cursor-pointer transition-[box-shadow,opacity] duration-200 touch-none hover:shadow-drag ${
          isDragging ? 'opacity-50' : ''
        }`}
        style={cardColor ? { outline: `4px solid ${cardColor}`, outlineOffset: '-4px' } : undefined}
        onClick={() => onEdit(todo)}
        {...attributes}
        {...listeners}
      >
        <p className="text-[0.88rem] font-medium leading-6 mb-2 break-words">{todo.title}</p>

        <div className="flex items-center justify-between flex-wrap gap-1.5">
          <div className="flex gap-1 flex-wrap">
            {todo.tags?.map(tag => <Tag key={tag} text={tag} />)}
          </div>

          <div className="flex items-center gap-2 text-xs text-text-secondary">
            {todo.priority && (
              <span
                className="w-2 h-2 rounded-full inline-block"
                style={{ backgroundColor: PRIORITY_COLOR[todo.priority] }}
                title={todo.priority}
              />
            )}
            {todo.dueDate && (
              <span className="text-[0.72rem] text-text-secondary">{getDaysLeft(todo.dueDate)}</span>
            )}
          </div>
        </div>
      </div>

      <button
        className="absolute top-2 right-2 hidden group-hover:flex items-center justify-center w-6 h-6 rounded text-text-secondary hover:text-danger hover:bg-danger-light transition-colors"
        onClick={(e) => { e.stopPropagation(); onDelete(todo.id); }}
        title="Delete"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="3 6 5 6 21 6" />
          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
        </svg>
      </button>
    </div>
  );
});
