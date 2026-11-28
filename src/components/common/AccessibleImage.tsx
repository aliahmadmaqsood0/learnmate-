import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface AccessibleImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
  fallbackDescription?: string;
}

export function AccessibleImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackDescription,
}: AccessibleImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 rounded-2xl border border-[var(--lm-border)] bg-[var(--lm-bg-sage-soft)] p-8 text-center ${className}`}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--lm-bg-sage)] text-[var(--lm-accent-text)]">
          <BookOpen className="h-6 w-6" aria-hidden="true" />
        </div>
        <p className="font-display text-base font-semibold text-[var(--lm-text-primary)]">
          {fallbackTitle}
        </p>
        {fallbackDescription && (
          <p className="max-w-md text-sm text-[var(--lm-text-secondary)]">
            {fallbackDescription}
          </p>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
