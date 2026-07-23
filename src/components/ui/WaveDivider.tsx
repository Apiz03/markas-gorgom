import { cn } from '@/lib/utils';

interface WaveDividerProps {
  className?: string;
  variant?: 'light' | 'dark';
  flip?: boolean;
  height?: 'sm' | 'md' | 'lg';
}

const heights = {
  sm: 'h-16 md:h-20',
  md: 'h-24 md:h-32',
  lg: 'h-32 md:h-40',
};

export const WaveDivider = ({ className, flip = false, height = 'sm' }: WaveDividerProps) => {
  return (
    <div
      className={cn(
        'relative w-full overflow-hidden',
        heights[height],
        className
      )}
      aria-hidden="true"
    >
      <svg
        className={cn(
          'absolute inset-0 w-full h-full',
          flip && 'rotate-180 scale-y-[-1]'
        )}
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0 60C240 120 480 0 720 60C960 120 1200 0 1440 60V120H0V60Z"
          fill="currentColor"
          className="text-bg-cream"
          opacity="0.5"
        />
      </svg>
    </div>
  );
};
