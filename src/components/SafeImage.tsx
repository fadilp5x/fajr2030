import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  objectPosition?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Fajr 2030',
  objectPosition = 'object-center',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0B1A36] to-[#1D3C6B] p-6 text-center text-[#F8F9FB] ${className}`}
      >
        <BookOpen className="mb-3 h-8 w-8 text-[#D9A01B]" aria-hidden="true" />
        <p className="font-display text-lg font-semibold tracking-tight">{fallbackTitle}</p>
        <p className="mt-1 text-xs text-slate-300">Kuttikkattoor, Kozhikode</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${objectPosition} ${className}`}
    />
  );
}
