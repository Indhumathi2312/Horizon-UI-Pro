import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export default function Container({ children, className = '', ...props }) {
  return (
    <div
      className={twMerge(
        clsx('w-full max-w-[1440px] 2xl:max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10', className)
      )}
      {...props}
    >
      {children}
    </div>
  );
}
