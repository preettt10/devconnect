// src/components/ui/Card.jsx
import { forwardRef } from 'react';
import { cn } from '../../lib/utils.js';

const Card = forwardRef(
  ({ className = '', hoverable = false, elevated = false, children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        elevated ? 'card-elevated' : 'card',
        'shadow-[var(--shadow-card)]',
        hoverable &&
          'transition-all duration-200 hover:border-[var(--color-border-light)] hover:shadow-[var(--shadow-elevated)]',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
);
Card.displayName = 'Card';

export const CardHeader = ({ className = '', children, ...props }) => (
  <div className={cn('p-5 pb-3 flex flex-col gap-1', className)} {...props}>
    {children}
  </div>
);

export const CardTitle = ({ className = '', children, ...props }) => (
  <h3
    className={cn('text-base font-semibold text-[var(--color-text-primary)] tracking-tight', className)}
    {...props}
  >
    {children}
  </h3>
);

export const CardDescription = ({ className = '', children, ...props }) => (
  <p className={cn('text-sm text-[var(--color-text-muted)]', className)} {...props}>
    {children}
  </p>
);

export const CardContent = ({ className = '', children, ...props }) => (
  <div className={cn('p-5 pt-0', className)} {...props}>
    {children}
  </div>
);

export const CardFooter = ({ className = '', children, ...props }) => (
  <div
    className={cn(
      'px-5 py-3 border-t border-[var(--color-border)] flex items-center justify-between gap-2',
      className
    )}
    {...props}
  >
    {children}
  </div>
);

export default Card;
