import { cn } from '@/lib/utils';

interface SeparatorProps extends React.HTMLAttributes<HTMLHRElement> {
  orientation?: 'horizontal' | 'vertical';
}

export const Separator = ({
  className,
  orientation = 'horizontal',
  ...props
}: SeparatorProps) => {
  return (
    <hr
      className={cn(
        'border-stone-200',
        orientation === 'horizontal' ? 'w-full' : 'h-full',
        className
      )}
      role="separator"
      aria-orientation={orientation}
      {...props}
    />
  );
};
