import { useState } from 'react';
import type { CardColor, ColumnStatus, Priority, Todo } from '../../types/todo';
import { CARD_COLORS } from '../../types/todo';

interface TodoFormProps {
  mode: 'add' | 'edit';
  todo?: Todo;
  columnId?: ColumnStatus;
  onSubmit: (data: Omit<Todo, 'id' | 'createdAt' | 'order'>) => void;
  onClose: () => void;
}

export function TodoForm({ mode, todo, columnId, onSubmit, onClose }: TodoFormProps) {
  const [title, setTitle] = useState(todo?.title ?? '');
  const [priority, setPriority] = useState<Priority | ''>(todo?.priority ?? '');
  const [dueDate, setDueDate] = useState(todo?.dueDate ?? '');
  const [tags, setTags] = useState<string[]>(todo?.tags ?? []);
  const [tagInput, setTagInput] = useState('');
  const [color, setColor] = useState<CardColor | ''>(todo?.color ?? '');

  const addTag = (value: string) => {
    const trimmed = value.trim();
    if (trimmed && !tags.includes(trimmed)) {
      setTags([...tags, trimmed]);
    }
    setTagInput('');
  };

  const removeTag = (tag: string) => {
    setTags(tags.filter(t => t !== tag));
  };

  const handleTagKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addTag(tagInput);
    }
    if (e.key === 'Backspace' && !tagInput && tags.length > 0) {
      removeTag(tags[tags.length - 1]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const finalTags = tagInput.trim()
      ? [...tags, tagInput.trim()].filter((t, i, arr) => arr.indexOf(t) === i)
      : tags;

    onSubmit({
      title: title.trim(),
      status: todo?.status ?? columnId ?? 'new',
      priority: priority || undefined,
      dueDate: dueDate || undefined,
      tags: finalTags.length > 0 ? finalTags : undefined,
      color: color || undefined,
    });
  };

  return (
    <div
      className="fixed inset-0 bg-black/40 flex items-center justify-center z-[100]"
      onClick={onClose}
    >
      <form
        className="bg-bg-card rounded-[14px] p-7 w-[90%] max-w-[440px] shadow-[0_12px_40px_rgba(0,0,0,0.2)]"
        style={color ? { outline: `4px solid ${CARD_COLORS.find(c => c.id === color)?.value}`, outlineOffset: '-4px' } : undefined}
        onClick={e => e.stopPropagation()}
        onSubmit={handleSubmit}
      >
        <h2 className="text-lg font-bold mb-5">
          {mode === 'add' ? 'New Todo' : 'Edit Todo'}
        </h2>

        <div className="flex flex-col gap-1 mb-4">
          <label htmlFor="title" className="text-[0.8rem] font-semibold text-text-secondary">
            Title
          </label>
          <input
            id="title"
            type="text"
            className="px-3 py-2 border border-border rounded-md bg-bg-primary focus:outline-2 focus:outline-primary focus:-outline-offset-1"
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="What needs to be done?"
            autoFocus
          />
        </div>

        <div className="flex flex-col gap-1 mb-4">
          <label htmlFor="priority" className="text-[0.8rem] font-semibold text-text-secondary">
            Priority
          </label>
          <div className="relative">
            <select
              id="priority"
              className="w-full appearance-none pl-3 pr-10 py-2 border border-border rounded-md bg-bg-primary focus:outline-2 focus:outline-primary focus:-outline-offset-1"
              value={priority}
              onChange={e => setPriority(e.target.value as Priority | '')}
            >
              <option value="">None</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
            <svg className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </div>
        </div>

        <div className="flex flex-col gap-1 mb-4">
          <label htmlFor="dueDate" className="text-[0.8rem] font-semibold text-text-secondary">
            Due date
          </label>
          <div className="relative">
            <input
              id="dueDate"
              type="date"
              className="w-full pl-3 pr-10 py-2 border border-border rounded-md bg-bg-primary focus:outline-2 focus:outline-primary focus:-outline-offset-1 [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:right-0 [&::-webkit-calendar-picker-indicator]:w-10 [&::-webkit-calendar-picker-indicator]:h-full [&::-webkit-calendar-picker-indicator]:cursor-pointer"
              value={dueDate}
              onChange={e => setDueDate(e.target.value)}
            />
            <svg className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
          </div>
        </div>

        <div className="flex flex-col gap-1 mb-4">
          <label className="text-[0.8rem] font-semibold text-text-secondary">
            Color
          </label>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className={`w-7 h-7 rounded-full border-2 transition-all ${
                !color ? 'border-text-primary scale-110' : 'border-transparent'
              }`}
              style={{ background: 'var(--color-bg-column)' }}
              onClick={() => setColor('')}
              title="None"
            >
              {!color && (
                <svg className="mx-auto text-text-secondary" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                </svg>
              )}
            </button>
            {CARD_COLORS.map(c => (
              <button
                key={c.id}
                type="button"
                className={`w-7 h-7 rounded-full border-2 transition-all ${
                  color === c.id ? 'border-text-primary scale-110' : 'border-transparent'
                }`}
                style={{ background: c.value }}
                onClick={() => setColor(c.id)}
                title={c.label}
              />
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-1 mb-4">
          <label className="text-[0.8rem] font-semibold text-text-secondary">
            Tags
          </label>
          <div className="flex flex-wrap items-center gap-1.5 px-3 py-2 border border-border rounded-md bg-bg-primary focus-within:outline focus-within:outline-2 focus-within:outline-primary focus-within:-outline-offset-1 min-h-[38px]">
            {tags.map(tag => (
              <span
                key={tag}
                className="flex items-center gap-1 px-2 py-0.5 rounded-md bg-primary/10 text-primary text-[0.75rem] font-medium"
              >
                {tag}
                <button
                  type="button"
                  className="text-primary/60 hover:text-primary text-sm leading-none"
                  onClick={() => removeTag(tag)}
                >
                  &times;
                </button>
              </span>
            ))}
            <input
              type="text"
              className="flex-1 min-w-[80px] bg-transparent outline-none text-sm"
              value={tagInput}
              onChange={e => setTagInput(e.target.value)}
              onKeyDown={handleTagKeyDown}
              onBlur={() => { if (tagInput.trim()) addTag(tagInput); }}
              placeholder={tags.length === 0 ? 'Type and press Enter' : ''}
            />
          </div>
        </div>

        <div className="flex justify-end gap-2.5 mt-2">
          <button
            type="button"
            className="px-4 py-2 rounded-md bg-bg-column font-medium hover:opacity-80"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 rounded-md bg-primary text-white font-semibold hover:bg-primary-hover"
          >
            {mode === 'add' ? 'Add' : 'Save'}
          </button>
        </div>
      </form>
    </div>
  );
}
