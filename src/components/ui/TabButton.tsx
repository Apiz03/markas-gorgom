'use client';

import { cn } from '@/lib/utils';

interface TabButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
  variant?: 'pill' | 'underline';
}

export const TabButton = ({
  className,
  active = false,
  variant = 'pill',
  children,
  onClick,
  ...props
}: TabButtonProps) => {
  const variants = {
    pill: cn(
      'px-5 py-2.5 rounded-full font-medium text-sm transition-all duration-200',
      active
        ? 'bg-brand-brown-500 text-white shadow-md shadow-brand-brown-200'
        : 'text-text-muted hover:text-text-dark hover:bg-stone-100'
    ),
    underline: cn(
      'px-4 py-2.5 border-b-2 font-medium text-sm transition-all duration-200',
      active
        ? 'border-brand-brown-500 text-brand-brown-600'
        : 'border-transparent text-text-muted hover:text-text-dark hover:border-stone-300'
    ),
  };

  return (
    <button
      className={cn(variants[variant], className)}
      onClick={onClick}
      role="tab"
      aria-selected={active}
      {...props}
    >
      {children}
    </button>
  );
};
