import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface MediaFrameProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
  imgClassName?: string;
}

export function MediaFrame({
  src,
  alt,
  title,
  className = 'aspect-[4/3]',
  imgClassName = 'object-cover',
}: MediaFrameProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[var(--pg-bg-elevated)] px-4 text-center text-[var(--pg-text-muted)] ${className}`}
      >
        <ImageOff className="mb-2 h-6 w-6" aria-hidden="true" />
        <span className="text-xs">{title ?? alt}</span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[var(--pg-bg-elevated)] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setFailed(true)}
        className={`h-full w-full ${imgClassName} transition-transform duration-300`}
      />
    </div>
  );
}
