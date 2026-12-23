'use client';

import Image from 'next/image';
import { useState } from 'react';

interface GuideAvatarProps {
  src: string;
  alt: string;
  name: string;
  size?: number;
  className?: string;
}

export default function GuideAvatar({
  src,
  alt,
  name,
  size = 64,
  className = 'w-16 h-16',
}: GuideAvatarProps) {
  const [hasError, setHasError] = useState(false);

  const initials = name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`${className} rounded-full bg-light-primary-container text-light-on-primary-container border border-warm-sand-border flex items-center justify-center font-title font-semibold text-title-md shrink-0`}
      >
        {initials}
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={size}
      height={size}
      onError={() => setHasError(true)}
      className={`${className} rounded-full object-cover border border-warm-sand-border shrink-0`}
    />
  );
}
