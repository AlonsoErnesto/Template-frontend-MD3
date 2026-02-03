'use client';

import React from 'react';

export type FabVariant = 'surface' | 'primary' | 'secondary' | 'tertiary';
export type FabSize = 'medium' | 'small' | 'large';

export interface FabProps extends React.HTMLAttributes<HTMLElement> {
  variant?: FabVariant;
  size?: FabSize;
  label?: string; // If label is present, it's an extended FAB (handled by md-fab with label prop? Check docs. Usually md-fab has label prop for extended)
  disabled?: boolean;
  lowered?: boolean;
  children?: React.ReactNode; // Icon usually
}

export const Fab = ({
  variant = 'primary',
  size = 'medium',
  label,
  children,
  className,
  ...props
}: FabProps) => {
  // Note: In MD3 web, md-fab has `variant`, `size`, `label`.
  // If branded is needed, it's md-branded-fab. We'll stick to md-fab for now or add a branded prop.
  const Component = 'md-fab' as any;

  return (
    <Component variant={variant} size={size} label={label} className={className} {...props}>
      {children}
    </Component>
  );
};

export const BrandedFab = ({ children, label, className, ...props }: any) => {
  return (
    <md-branded-fab label={label} className={className} {...props}>
      {children}
    </md-branded-fab>
  );
};
