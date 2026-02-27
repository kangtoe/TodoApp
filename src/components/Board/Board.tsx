import { useState, useMemo } from 'react';
import {
  DndContext,
  DragOverlay,
  closestCorners,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import { useBoard } from '../../hooks/useBoard';
import { COLUMN_CONFIG, type Todo } from '../../types/todo';
import { Column } from '../Column/Column';
import { Header } from '../Header/Header';
import { TodoForm } from '../TodoForm/TodoForm';
import { TodoCard } from '../TodoCard/TodoCard';
import { FilterBar, type FilterState } from '../FilterBar/FilterBar';

function isOverdue(todo: Todo): boolean {
  if (!todo.dueDate) return false;
  return new Date(todo.dueDate).getTime() < Date.now();
}

export function Board() {
  const { columns, addTodo, editTodo, deleteTodo, handleDragEnd } = useBoard();

  const [formOpen, setFormOpen] = useState(false);
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);
  const [addColumnId, setAddColumnId] = useState<string>('new');
  const [activeDragTodo, setActiveDragTodo] = useState<Todo | null>(null);
  const [filter, setFilter] = useState<FilterState>({ tag: null, overdue: false });

  // 모든 태그 수집
  const allTags = useMemo(() => {
    const tags = new Set<string>();
    Object.values(columns).flat().forEach(t => t.tags?.forEach(tag => tags.add(tag)));
    return [...tags].sort();
  }, [columns]);

  // 필터 적용
  const filteredColumns = useMemo(() => {
    const hasFilter = filter.tag || filter.overdue;
    if (!hasFilter) return columns;

    const applyFilter = (todos: Todo[]) =>
      todos.filter(todo => {
        if (filter.overdue && !isOverdue(todo)) return false;
        if (filter.tag && !todo.tags?.includes(filter.tag)) return false;
        return true;
      });

    return {
      new: applyFilter(columns.new),
      scheduled: applyFilter(columns.scheduled),
      in_progress: applyFilter(columns.in_progress),
      completed: applyFilter(columns.completed),
    };
  }, [columns, filter]);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
  );

  const handleAddClick = () => {
    setAddColumnId('new');
    setEditingTodo(null);
    setFormOpen(true);
  };

  const handleEditClick = (todo: Todo) => {
    setEditingTodo(todo);
    setFormOpen(true);
  };

  const allTodos = Object.values(columns).flat();

  return (
    <>
      <Header title="Todo Board" />
      <FilterBar allTags={allTags} filter={filter} onChange={setFilter} />

      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={({ active }) => {
          const todo = allTodos.find(t => t.id === active.id);
          setActiveDragTodo(todo ?? null);
        }}
        onDragEnd={(event) => {
          handleDragEnd(event);
          setActiveDragTodo(null);
        }}
        onDragCancel={() => setActiveDragTodo(null)}
      >
        <div className="flex gap-5 px-6 pt-3 pb-6 overflow-x-auto min-h-[calc(100vh-60px)] items-start max-md:flex-col max-md:px-4 max-md:pt-2 max-md:pb-4">
          {COLUMN_CONFIG.map((col, i) => (
            <div key={col.id} className="contents">
              {i > 0 && <div className="w-px self-stretch bg-border shrink-0 max-md:hidden" />}
              <Column
                columnId={col.id}
                title={col.title}
                todos={filteredColumns[col.id]}
                onAddTodo={col.id === 'new' ? handleAddClick : undefined}
                onEditTodo={handleEditClick}
                onDeleteTodo={deleteTodo}
              />
            </div>
          ))}
        </div>

        <DragOverlay>
          {activeDragTodo && (
            <TodoCard
              todo={activeDragTodo}
              onEdit={() => {}}
              onDelete={() => {}}
            />
          )}
        </DragOverlay>
      </DndContext>

      {formOpen && (
        <TodoForm
          mode={editingTodo ? 'edit' : 'add'}
          todo={editingTodo ?? undefined}
          columnId={addColumnId as Todo['status']}
          onSubmit={(data) => {
            if (editingTodo) {
              editTodo(editingTodo.id, data);
            } else {
              addTodo(data);
            }
            setFormOpen(false);
            setEditingTodo(null);
          }}
          onClose={() => {
            setFormOpen(false);
            setEditingTodo(null);
          }}
        />
      )}
    </>
  );
}
