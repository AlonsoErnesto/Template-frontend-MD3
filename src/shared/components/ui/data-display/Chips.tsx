'use client';

import React from 'react';

export type ChipVariant = 'assist' | 'filter' | 'input' | 'suggestion';

interface ChipsProps extends React.HTMLAttributes<HTMLElement> {
  label: string;
  variant?: ChipVariant;
  selected?: boolean;
  removable?: boolean;
  elevated?: boolean;
  children?: React.ReactNode;
}

export const Chips = ({
  label,
  variant = 'assist',
  selected,
  removable,
  elevated,
  children,
  ...props
}: ChipsProps) => {
  const Component = `md-${variant}-chip` as any;

  return (
    <Component
      label={label}
      selected={selected}
      removable={removable}
      elevated={elevated}
      {...props}
    >
      {children}
    </Component>
  );
};

export const AssistChip = (props: any) => <Chips {...props} variant="assist" />;
export const FilterChip = (props: any) => <Chips {...props} variant="filter" />;
export const InputChip = (props: any) => <Chips {...props} variant="input" />;
export const SuggestionChip = (props: any) => <Chips {...props} variant="suggestion" />;
