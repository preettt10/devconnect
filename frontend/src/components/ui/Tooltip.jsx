// src/components/ui/Tooltip.jsx
import * as TooltipPrimitive from '@radix-ui/react-tooltip';
import { cn } from '../../lib/utils.js';

export const TooltipProvider = ({ children, ...props }) => (
  <TooltipPrimitive.Provider {...props}>{children}</TooltipPrimitive.Provider>
);

export const Tooltip = ({ children, content, side = 'top', delayDuration = 250, className = '' }) => {
  if (!content) return children;

  return (
    <TooltipPrimitive.Root delayDuration={delayDuration}>
      <TooltipPrimitive.Trigger asChild>{children}</TooltipPrimitive.Trigger>
      <TooltipPrimitive.Portal>
        <TooltipPrimitive.Content
          side={side}
          sideOffset={6}
          className={cn(
            'z-50 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-elevated)] px-2.5 py-1.5 text-xs font-medium text-[var(--color-text-primary)] shadow-[var(--shadow-card)] animate-scale-in',
            className
          )}
        >
          {content}
          <TooltipPrimitive.Arrow className="fill-[var(--color-border)]" />
        </TooltipPrimitive.Content>
      </TooltipPrimitive.Portal>
    </TooltipPrimitive.Root>
  );
};

export default Tooltip;
