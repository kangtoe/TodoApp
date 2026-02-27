import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import type { ColumnStatus, Todo } from '../../types/todo';
import { TodoCard } from '../TodoCard/TodoCard';

interface ColumnProps {
  columnId: ColumnStatus;
  title: string;
  todos: Todo[];
  onAddTodo?: () => void;
  onEditTodo: (todo: Todo) => void;
  onDeleteTodo: (todoId: string) => void;
}

export function Column({
  columnId,
  title,
  todos,
  onAddTodo,
  onEditTodo,
  onDeleteTodo,
}: ColumnProps) {
  const { setNodeRef, isOver } = useDroppable({ id: columnId });

  return (
    <div className="flex-1 min-w-[260px] max-w-[320px] flex flex-col gap-2.5">
      <div className="flex items-center justify-between px-1 h-9">
        <div className="flex items-center gap-2">
          <span className="text-[0.9rem] font-bold text-text-primary">{title}</span>
          <span className="text-xs font-semibold text-text-secondary bg-bg-column px-2 py-0.5 rounded-[10px]">
            {todos.length}
          </span>
        </div>
        {onAddTodo && (
          <button
            className="w-7 h-7 flex items-center justify-center rounded-full text-text-secondary transition-all hover:bg-primary hover:text-white"
            onClick={onAddTodo}
            title="Add todo"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
          </button>
        )}
      </div>

      <SortableContext items={todos.map(t => t.id)} strategy={verticalListSortingStrategy}>
        <div
          ref={setNodeRef}
          className={`flex flex-col gap-2.5 min-h-[60px] p-1 rounded-[10px] transition-all border-2 ${
            isOver ? 'bg-primary/10 border-primary/30 border-dashed' : 'border-transparent'
          }`}
        >
          {todos.map(todo => (
            <TodoCard
              key={todo.id}
              todo={todo}
              onEdit={onEditTodo}
              onDelete={onDeleteTodo}
            />
          ))}
        </div>
      </SortableContext>
    </div>
  );
}
