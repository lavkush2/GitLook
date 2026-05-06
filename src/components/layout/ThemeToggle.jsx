import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      id="theme-toggle"
      onClick={toggleTheme}
      className="p-2 rounded-md hover:bg-[var(--muted-bg)] transition-colors border border-[var(--card-border)]"
      aria-label="Toggle theme"
    >
      {theme === 'light' ? (
        <Moon className="w-5 h-5 text-[var(--fg)]" />
      ) : (
        <Sun className="w-5 h-5 text-[var(--fg)]" />
      )}
    </button>
  );
}
