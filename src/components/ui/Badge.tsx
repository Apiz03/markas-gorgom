import { cn } from '@/lib/utils';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'popular' | 'new' | 'default';
  className?: string;
}

export const Badge = ({ children, variant = 'default', className }: BadgeProps) => {
  const variants = {
    popular: 'bg-brand-accent-50 text-brand-accent-700 border-brand-accent-200',
    new: 'bg-brand-brown-50 text-brand-brown-700 border-brand-brown-200',
    default: 'bg-stone-100 text-stone-600 border-stone-200',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
};
