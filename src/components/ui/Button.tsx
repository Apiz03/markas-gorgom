import { forwardRef, ButtonHTMLAttributes, isValidElement, cloneElement, ReactElement } from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'accent' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  asChild?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', loading, asChild = false, children, disabled, ...props }, ref) => {
    const baseStyles = 'inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]';

    const variants = {
      primary: 'bg-brand-brown-500 text-white hover:bg-brand-brown-600 focus:ring-brand-brown-400 shadow-sm hover:shadow-md',
      secondary: 'bg-brand-accent-500 text-white hover:bg-brand-accent-600 focus:ring-brand-accent-400 shadow-sm hover:shadow-md',
      accent: 'bg-brand-accent-400 text-white hover:bg-brand-accent-500 focus:ring-brand-accent-300 shadow-sm hover:shadow-md',
      outline: 'border-2 border-brand-brown-200 text-brand-brown-700 hover:bg-brand-brown-50 focus:ring-brand-brown-400',
      ghost: 'text-text-muted hover:text-text-dark hover:bg-stone-100 focus:ring-brand-brown-400',
    };

    const sizes = {
      sm: 'px-4 py-2 text-sm gap-1.5',
      md: 'px-6 py-3 text-base gap-2',
      lg: 'px-8 py-4 text-lg gap-2.5',
    };

    const combinedClassName = cn(baseStyles, variants[variant], sizes[size], className);

    const loadingSpinner = loading ? (
      <svg className="animate-spin -ml-1 mr-2 h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
      </svg>
    ) : null;

    if (asChild && isValidElement(children)) {
      return cloneElement(children as ReactElement<Record<string, unknown>>, {
        className: cn(combinedClassName, (children.props as { className?: string }).className),
      });
    }

    return (
      <button
        ref={ref}
        className={combinedClassName}
        disabled={disabled || loading}
        {...props}
      >
        {loadingSpinner}
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
