import { useState } from 'react';
import { Cpu } from 'lucide-react';

interface ResilientImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F5F0E4] via-[#FAF7F0] to-[#EBE4D3] text-[#5C574E] p-6 text-center ${className}`}
      >
        <Cpu className="w-8 h-8 text-[#1E3A8A]/70 mb-2" strokeWidth={1.5} />
        <span className="text-xs font-medium tracking-wide text-[#5C574E] max-w-[18ch]">
          {fallbackLabel || alt}
        </span>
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
