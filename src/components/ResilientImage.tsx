import { useState } from 'react';
import { Trees } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({ src, alt, className = '', fallbackTitle }: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#1E4D40]/12 via-[#F2EFE9] to-[#D98A6C]/15 p-6 text-center ${className}`}
      >
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#1E4D40]/10 text-[#1E4D40]">
          <Trees className="h-6 w-6" aria-hidden="true" />
        </div>
        <p className="font-display text-sm font-semibold text-[#1B3B48]">
          {fallbackTitle || 'Clínica Integral Fortaleza'}
        </p>
        <p className="mt-1 max-w-xs text-xs text-[#1B3B48]/70">
          Entorno residencial rodeado de áreas verdes
        </p>
      </div>
    );
  }

  const resolvedSrc = src.startsWith('./')
    ? `${import.meta.env.BASE_URL}${src.slice(2)}`
    : src;

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
