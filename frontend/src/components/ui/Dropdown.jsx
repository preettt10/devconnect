// src/components/ui/Dropdown.jsx
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import { cn } from '../../lib/utils.js';

export const Dropdown = ({ children, ...props }) => (
  <DropdownMenu.Root {...props}>{children}</DropdownMenu.Root>
);

export const DropdownTrigger = ({ children, ...props }) => (
  <DropdownMenu.Trigger {...props}>{children}</DropdownMenu.Trigger>
);

export const DropdownContent = ({ className = '', align = 'end', sideOffset = 8, children, ...props }) => (
  <DropdownMenu.Portal>
    <DropdownMenu.Content
      align={align}
      sideOffset={sideOffset}
      className={cn(
        'z-50 min-w-[200px] overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-card)] p-1.5 shadow-[var(--shadow-elevated)] animate-scale-in',
        className
      )}
      {...props}
    >
      {children}
    </DropdownMenu.Content>
  </DropdownMenu.Portal>
);

export const DropdownItem = ({ className = '', destructive = false, children, ...props }) => (
  <DropdownMenu.Item
    className={cn(
      'flex items-center gap-2.5 px-3 py-2 text-sm rounded-lg cursor-pointer select-none outline-none transition-colors',
      destructive
        ? 'text-red-400 focus:bg-red-500/10 focus:text-red-400'
        : 'text-[var(--color-text-secondary)] focus:bg-[var(--color-bg-elevated)] focus:text-[var(--color-text-primary)]',
      className
    )}
    {...props}
  >
    {children}
  </DropdownMenu.Item>
);

export const DropdownLabel = ({ className = '', children, ...props }) => (
  <DropdownMenu.Label
    className={cn('px-3 py-1.5 text-xs font-medium text-[var(--color-text-muted)]', className)}
    {...props}
  >
    {children}
  </DropdownMenu.Label>
);

export const DropdownSeparator = ({ className = '' }) => (
  <DropdownMenu.Separator className={cn('my-1.5 border-t border-[var(--color-border)]', className)} />
);
