// src/components/ui/Button.jsx
import { forwardRef } from 'react';
import { motion } from 'framer-motion';
import { Spinner } from './Spinner.jsx';
import { cn } from '../../lib/utils.js';

const variants = {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
  ghost: 'btn-ghost',
  danger: 'btn-danger',
  outline:
    'inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-[var(--color-border)] bg-transparent hover:bg-[var(--color-bg-elevated)] text-[var(--color-text-primary)] font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-[var(--color-bg-primary)] disabled:opacity-50 disabled:cursor-not-allowed',
};

const sizes = {
  sm: 'text-xs px-3 py-1.5',
  md: 'text-sm',
  lg: 'text-base px-6 py-3',
  icon: 'p-2',
};

const Button = forwardRef(
  (
    {
      children,
      variant = 'primary',
      size = 'md',
      isLoading = false,
      leftIcon,
      rightIcon,
      className = '',
      disabled,
      ...props
    },
    ref
  ) => {
    const isDisabled = isLoading || disabled;

    return (
      <motion.button
        ref={ref}
        whileTap={isDisabled ? undefined : { scale: 0.97 }}
        className={cn(
          variants[variant] || variants.primary,
          sizes[size] || sizes.md,
          'cursor-pointer select-none',
          className
        )}
        disabled={isDisabled}
        {...props}
      >
        {isLoading ? <Spinner size="sm" /> : leftIcon || null}
        {children}
        {!isLoading && rightIcon}
      </motion.button>
    );
  }
);

Button.displayName = 'Button';

export default Button;
