'use client';

import Image from 'next/image';
import { useState } from 'react';
import { cn } from '@/lib/utils';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  fallback?: string;
  fill?: boolean;
  className?: string;
  sizes?: string;
  priority?: boolean;
  aspectRatio?: string;
}

export const ImageWithFallback = ({
  src,
  alt,
  fallback = '/placeholder.svg',
  fill = false,
  className,
  sizes = '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw',
  priority = false,
  aspectRatio = '4/3',
}: ImageWithFallbackProps) => {
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  if (hasError) {
    return (
      <div
        className={cn('relative bg-stone-100 flex items-center justify-center rounded-2xl overflow-hidden', className)}
        style={fill ? { inset: 0 } : { aspectRatio }}
      >
        <Image
          src={fallback}
          alt={alt}
          fill={fill}
          className={cn('object-cover', className)}
          sizes={sizes}
          priority={priority}
          style={fill ? { inset: 0, objectFit: 'cover' } : { aspectRatio }}
        />
      </div>
    );
  }

  return (
    <div className={cn('relative overflow-hidden bg-stone-50 rounded-2xl', className)} style={fill ? { inset: 0 } : { aspectRatio }}>
      <Image
        src={src}
        alt={alt}
        fill={fill}
        className={cn(
          'object-cover transition-all duration-500',
          isLoading ? 'opacity-0 scale-105' : 'opacity-100 scale-100',
          className
        )}
        sizes={sizes}
        priority={priority}
        onLoad={() => setIsLoading(false)}
        onError={() => setHasError(true)}
        style={fill ? { inset: 0, objectFit: 'cover' } : { aspectRatio }}
      />
      {isLoading && (
        <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-stone-100 via-stone-50 to-stone-100 bg-[length:200%_100%]" />
      )}
    </div>
  );
};

export const PlaceholderImage = ({
  className,
  aspectRatio = '4/3',
  fill = false
}: {
  className?: string;
  aspectRatio?: string;
  fill?: boolean;
}) => (
  <div className={cn('relative bg-stone-100 flex items-center justify-center rounded-2xl overflow-hidden', className)} style={fill ? { inset: 0 } : { aspectRatio }}>
    <svg className="w-12 h-12 text-stone-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  </div>
);
