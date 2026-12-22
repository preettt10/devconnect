// src/components/ui/Badge.jsx
import { cn } from '../../lib/utils.js';

const variants = {
  brand: 'badge-brand',
  accent: 'badge-accent',
  muted: 'badge-muted',
  red: 'bg-red-500/10 text-red-400 border border-red-500/20',
  amber: 'bg-amber-500/10 text-amber-400 border border-amber-500/20',
  outline: 'bg-transparent text-[var(--color-text-secondary)] border border-[var(--color-border)]',
};

const Badge = ({ children, variant = 'muted', className = '', onClick }) => {
  return (
    <span
      className={cn(
        'badge font-mono',
        variants[variant] || variants.muted,
        onClick && 'cursor-pointer hover:opacity-80 transition-opacity',
        className
      )}
      onClick={onClick}
    >
      {children}
    </span>
  );
};

export default Badge;
