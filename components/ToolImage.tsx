
'use client';

import { useEffect, useState } from 'react';

type ToolImageProps = {
  src?: string | null;
  alt: string;
  fallback: string;
  className?: string;
};

export default function ToolImage({
  src,
  alt,
  fallback,
  className = '',
}: ToolImageProps) {
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setImageFailed(false);
  }, [src]);

  if (!src || imageFailed) {
    return (
      <div
        className={`tool-image-fallback ${className}`}
        role="img"
        aria-label={alt}
      >
        {fallback.slice(0, 1).toUpperCase()}
      </div>
    );
  }

  return (
    <img
      key={src}
      src={src}
      alt={alt}
      className={className}
      onError={() => setImageFailed(true)}
      loading="eager"
      decoding="async"
      referrerPolicy="no-referrer"
    />
  );
}
