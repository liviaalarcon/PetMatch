import React from 'react';

interface BrandLogoProps {
  variant?: 'default' | 'inverted';
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'default',
  className = 'w-10 h-10',
}) => {
  if (variant === 'inverted') {
    return (
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <path
          d="M32 56C32 56 10 42.4 10 24.8C10 17.6 15.6 12 22.4 12C26.7 12 30.2 14.2 32 17.4C33.8 14.2 37.3 12 41.6 12C48.4 12 54 17.6 54 24.8C54 42.4 32 56 32 56Z"
          fill="#FFFFFF"
        />
        <ellipse cx="24" cy="24.5" rx="2.5" ry="3.2" fill="#8E1EA2" />
        <ellipse cx="32" cy="21.5" rx="2.5" ry="3.2" fill="#8E1EA2" />
        <ellipse cx="40" cy="24.5" rx="2.5" ry="3.2" fill="#8E1EA2" />
        <path
          d="M32 41C32 41 25 36.5 25 32C25 29.8 26.7 28.2 28.8 28.2C30.2 28.2 31.3 29 32 30.2C32.7 29 33.8 28.2 35.2 28.2C37.3 28.2 39 29.8 39 32C39 36.5 32 41 32 41Z"
          fill="#8E1EA2"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M32 56C32 56 10 42.4 10 24.8C10 17.6 15.6 12 22.4 12C26.7 12 30.2 14.2 32 17.4C33.8 14.2 37.3 12 41.6 12C48.4 12 54 17.6 54 24.8C54 42.4 32 56 32 56Z"
        fill="#EDDCFF"
        stroke="#8E1EA2"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <ellipse cx="23.5" cy="24.5" rx="2.8" ry="3.6" transform="rotate(-12 23.5 24.5)" fill="#8E1EA2" />
      <ellipse cx="32" cy="21.5" rx="2.8" ry="3.6" fill="#8E1EA2" />
      <ellipse cx="40.5" cy="24.5" rx="2.8" ry="3.6" transform="rotate(12 40.5 24.5)" fill="#8E1EA2" />
      <path
        d="M32 42.5C32 42.5 23.5 37.2 23.5 31.8C23.5 29.4 25.4 27.5 27.8 27.5C29.5 27.5 31 28.4 32 29.8C33 28.4 34.5 27.5 36.2 27.5C38.6 27.5 40.5 29.4 40.5 31.8C40.5 37.2 32 42.5 32 42.5Z"
        fill="#8E1EA2"
      />
    </svg>
  );
};
