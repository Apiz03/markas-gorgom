import { cn } from '@/lib/utils';

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

export const Container = ({
  className,
  size = 'xl',
  padding = 'md',
  children,
  ...props
}: ContainerProps) => {
  const sizes = {
    sm: 'max-w-4xl',
    md: 'max-w-5xl',
    lg: 'max-w-6xl',
    xl: 'max-w-7xl',
    full: 'max-w-full',
  };

  const paddings = {
    none: 'px-0',
    sm: 'px-4',
    md: 'px-4 sm:px-6 lg:px-8',
    lg: 'px-6 md:px-8 lg:px-12',
  };

  return (
    <div
      className={cn(
        'mx-auto w-full',
        sizes[size],
        paddings[padding],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
