export type ColumnStatus = 'new' | 'scheduled' | 'in_progress' | 'completed';

export type Priority = 'low' | 'medium' | 'high';

export const CARD_COLORS = [
  { id: 'red', label: 'Red', value: 'oklch(0.75 0.18 25)' },
  { id: 'orange', label: 'Orange', value: 'oklch(0.75 0.18 65)' },
  { id: 'yellow', label: 'Yellow', value: 'oklch(0.75 0.18 90)' },
  { id: 'green', label: 'Green', value: 'oklch(0.75 0.18 155)' },
  { id: 'blue', label: 'Blue', value: 'oklch(0.75 0.18 245)' },
  { id: 'purple', label: 'Purple', value: 'oklch(0.75 0.18 300)' },
  { id: 'pink', label: 'Pink', value: 'oklch(0.75 0.18 345)' },
] as const;

export type CardColor = (typeof CARD_COLORS)[number]['id'];

export type Todo = {
  id: string;
  title: string;
  createdAt: number;
  priority?: Priority;
  dueDate?: string;
  status: ColumnStatus;
  order: number;
  tags?: string[];
  color?: CardColor;
};

export interface BoardState {
  todos: Todo[];
}

export const COLUMN_CONFIG: { id: ColumnStatus; title: string }[] = [
  { id: 'new', title: 'New task' },
  { id: 'scheduled', title: 'Scheduled' },
  { id: 'in_progress', title: 'In progress' },
  { id: 'completed', title: 'Completed' },
];
