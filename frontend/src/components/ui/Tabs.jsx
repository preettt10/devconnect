// src/components/ui/Tabs.jsx
import * as TabsPrimitive from '@radix-ui/react-tabs';
import { cn } from '../../lib/utils.js';

export const Tabs = ({ children, ...props }) => (
  <TabsPrimitive.Root {...props}>{children}</TabsPrimitive.Root>
);

export const TabsList = ({ className = '', children, ...props }) => (
  <TabsPrimitive.List
    className={cn(
      'inline-flex items-center gap-1 rounded-xl bg-[var(--color-bg-secondary)] border border-[var(--color-border)] p-1',
      className
    )}
    {...props}
  >
    {children}
  </TabsPrimitive.List>
);

export const TabsTrigger = ({ className = '', children, ...props }) => (
  <TabsPrimitive.Trigger
    className={cn(
      'inline-flex items-center justify-center gap-2 px-3.5 py-1.5 text-sm font-medium rounded-lg transition-all duration-200 cursor-pointer select-none',
      'text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]',
      'data-[state=active]:bg-[var(--color-bg-card)] data-[state=active]:text-[var(--color-text-primary)] data-[state=active]:shadow-sm data-[state=active]:border data-[state=active]:border-[var(--color-border)]',
      'focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500',
      className
    )}
    {...props}
  >
    {children}
  </TabsPrimitive.Trigger>
);

export const TabsContent = ({ className = '', children, ...props }) => (
  <TabsPrimitive.Content
    className={cn('mt-4 focus:outline-none animate-fade-in', className)}
    {...props}
  >
    {children}
  </TabsPrimitive.Content>
);
