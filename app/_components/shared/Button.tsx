import Link from 'next/link';
import React from 'react';

type ButtonProps = {
  children: React.ReactNode;
  iconPosition?: 'left' | 'right' | undefined;
  icon?: React.ReactNode;
  isLink?: boolean;
  href?: string;
};

export default function Button({
  children,
  iconPosition,
  icon,
  isLink,
  href,
}: ButtonProps) {
  if (iconPosition === 'right' && isLink) {
    return (
      <Link
        href={href ? href : '#'}
        className={
          'bg-secondary-800 rounded-md text-white font-semibold text-xs md:text-base px-4 py-2 justify-self-start inline-flex gap-x-2 items-center hover:bg-secondary-900'
        }>
        <span>{children}</span>
        <span>{icon}</span>
      </Link>
    );
  }

  if (iconPosition === 'left') {
    return (
      <Link
        href={href ? href : '#'}
        className={
          'bg-secondary-800 rounded-md text-white font-semibold text-xs md:text-base px-4 py-2 justify-self-start inline-flex gap-x-2 items-center hover:bg-secondary-900'
        }>
        <span>{icon}</span>
        <span>{children}</span>
      </Link>
    );
  }

  if (iconPosition === 'right') {
    return (
      <Link
        href={href ? href : '#'}
        className={
          'bg-secondary-800 rounded-md text-white font-semibold text-xs md:text-base px-4 py-2 justify-self-start inline-flex gap-x-2 items-center hover:bg-secondary-900'
        }>
        <span>{children}</span>
        <span>{icon}</span>
      </Link>
    );
  }

  if (!iconPosition && isLink) {
    return (
      <Link
        href={href ? href : '#'}
        className={
          'bg-secondary-800 rounded-md text-white font-semibold text-xs md:text-base px-4 py-2 justify-self-start inline-flex gap-x-2 items-center hover:bg-secondary-900'
        }>
        {children}
      </Link>
    );
  }

  if (children === 'View Project' && isLink) {
    return (
      <Link
        href={href ? href : '#'}
        className={
          'bg-secondary-800 rounded-md text-white font-semibold text-xs md:text-base px-4 py-2 justify-self-start inline-flex gap-x-2 items-center hover:bg-secondary-900'
        }>
        {children}
      </Link>
    );
  }

  return (
    <button
      className={
        'bg-secondary-800 rounded-md text-white font-semibold text-xs md:text-base px-4 py-2 justify-self-start inline-flex gap-x-2 items-center hover:bg-secondary-900'
      }>
      {children}
    </button>
  );
}
