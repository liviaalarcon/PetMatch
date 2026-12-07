import React, { useEffect, useState } from 'react';
import { Cat, Dog, PawPrint, User } from 'lucide-react';
import { PetSpecies } from '../types/pet';

interface PetImageProps {
  src?: string;
  alt: string;
  species?: PetSpecies | 'avatar';
  className?: string;
  fallbackLabel?: string;
}

export const PetImage: React.FC<PetImageProps> = ({
  src,
  alt,
  species = 'Cachorro',
  className = 'w-full h-full object-cover',
  fallbackLabel,
}) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (!src || hasError) {
    const Icon =
      species === 'avatar'
        ? User
        : species === 'Gato'
          ? Cat
          : species === 'Cachorro'
            ? Dog
            : PawPrint;

    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-primary-container/80 via-surface-container-high to-tertiary-container text-primary select-none ${className}`}
      >
        <Icon className="w-8 h-8 opacity-85" strokeWidth={1.75} aria-hidden="true" />
        {fallbackLabel ? (
          <span className="mt-1 px-2 text-xs font-medium text-on-surface-variant truncate max-w-full">
            {fallbackLabel}
          </span>
        ) : null}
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
};
