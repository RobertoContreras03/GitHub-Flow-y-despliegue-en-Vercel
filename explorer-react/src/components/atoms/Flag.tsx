import type { JSX } from 'react';

export interface FlagProps {
  src: string;
  alt: string;
  isInitiallyVisible?: boolean;
}

export function Flag({
  src,
  alt,
  isInitiallyVisible = false,
}: FlagProps): JSX.Element {
  return (
    <div className="aspect-[8/5] w-full overflow-hidden rounded-t-lg bg-slate-200 dark:bg-slate-800">
      <img
        src={src}
        alt={alt}
        loading={isInitiallyVisible ? 'eager' : 'lazy'}
        decoding="async"
        className="block h-full w-full object-contain"
      />
    </div>
  );
}