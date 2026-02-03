'use client';

import React from 'react';

export type IconButtonVariant = 'standard' | 'filled' | 'outlined' | 'filled-tonal';

interface IconButtonProps extends React.HTMLAttributes<HTMLElement> {
  variant?: IconButtonVariant;
  disabled?: boolean;
  href?: string;
  target?: string;
  toggle?: boolean;
  selected?: boolean;
  children: React.ReactNode;
  'aria-label'?: string;
}

export const IconButton = ({
  variant = 'standard',
  children,
  className,
  ...props
}: IconButtonProps) => {
  // Map standard to md-icon-button, others to md-{variant}-icon-button
  const tagName = variant === 'standard' ? 'md-icon-button' : `md-${variant}-icon-button`;
  const Component = tagName as any;

  return (
    <Component className={className} {...props}>
      {children}
    </Component>
  );
};
