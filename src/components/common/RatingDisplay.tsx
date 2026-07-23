'use client';

import { cn } from '@/lib/utils';

interface RatingDisplayProps {
  rating: number;
  maxRating?: number;
  count?: number;
  size?: 'sm' | 'md' | 'lg';
  showCount?: boolean;
  className?: string;
}

export const RatingDisplay = ({
  rating,
  maxRating = 5,
  count,
  size = 'md',
  showCount = true,
  className,
}: RatingDisplayProps) => {
  const sizes = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base',
  };

  const starSizes = {
    sm: 'h-3 w-3',
    md: 'h-4 w-4',
    lg: 'h-5 w-5',
  };

  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  const emptyStars = maxRating - fullStars - (hasHalfStar ? 1 : 0);

  return (
    <div className={cn('flex items-center gap-1.5', className)}>
      <div className="flex items-center gap-0.5" aria-label={`${rating} out of ${maxRating} stars`}>
        {[...Array(fullStars)].map((_, i) => (
          <svg key={i} className={cn('text-amber-400 fill-current', starSizes[size])} viewBox="0 0 24 24">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
        ))}
        {hasHalfStar && (
          <svg className={cn('text-amber-400 fill-current', starSizes[size])} viewBox="0 0 24 24">
            <defs>
              <linearGradient id="halfStar" x1="0" y1="0" x2="1" y2="0">
                <stop offset="50%" stopColor="currentColor" />
                <stop offset="50%" stopColor="#e5e7eb" />
              </linearGradient>
            </defs>
            <path fill="url(#halfStar)" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
        )}
        {[...Array(emptyStars)].map((_, i) => (
          <svg key={i} className={cn('text-stone-200 fill-current', starSizes[size])} viewBox="0 0 24 24">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
        ))}
      </div>
      <span className={cn('font-semibold text-text-dark', sizes[size])}>{rating.toFixed(1)}</span>
      {showCount && count && (
        <span className={cn('text-text-muted', sizes[size])}>({count})</span>
      )}
    </div>
  );
};

export const LargeRating = ({ rating, count, source = 'Google Maps' }: { rating: number; count?: number; source?: string }) => (
  <div className="text-center space-y-2">
    <div className="text-5xl md:text-6xl font-bold text-text-dark tracking-tight">{rating.toFixed(1)}</div>
    <RatingDisplay rating={rating} count={count} size="lg" />
    <p className="text-text-muted text-sm">{source}</p>
  </div>
);
