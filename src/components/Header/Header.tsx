import { ThemeToggle } from '../ThemeToggle/ThemeToggle';

export function Header({ title }: { title: string }) {
  return (
    <header className="flex items-center justify-between px-6 py-4 bg-bg-header border-b border-border">
      <h1 className="text-lg font-bold">{title}</h1>
      <ThemeToggle />
    </header>
  );
}
