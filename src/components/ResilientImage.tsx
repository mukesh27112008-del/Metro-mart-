import { useState } from 'react';
import { Shirt } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  objectPosition?: string;
  fallbackLabel?: string;
  loading?: 'lazy' | 'eager';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  objectPosition = 'object-center',
  fallbackLabel,
  loading = 'lazy',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900 text-zinc-200 ${className}`}
        role="img"
        aria-label={alt}
      >
        <Shirt className="h-8 w-8 text-red-500 mb-2" strokeWidth={1.5} />
        <span className="font-display text-sm tracking-wide text-white px-4 text-center">
          {fallbackLabel || alt}
        </span>
        <span className="text-[11px] text-zinc-400 mt-1">METRO MART Studio</span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-zinc-100 ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`h-full w-full object-cover ${objectPosition} ${imgClassName}`}
      />
    </div>
  );
}
