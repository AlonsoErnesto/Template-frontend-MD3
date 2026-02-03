'use client';

import React from 'react';

export type TextFieldType =
  | 'text'
  | 'email'
  | 'password'
  | 'number'
  | 'tel'
  | 'url'
  | 'search'
  | 'textarea';
export type TextFieldVariant = 'filled' | 'outlined';

interface TextFieldProps extends React.HTMLAttributes<HTMLElement> {
  variant?: TextFieldVariant;
  type?: TextFieldType;
  label?: string;
  placeholder?: string;
  value?: string;
  prefixText?: string;
  suffixText?: string;
  supportingText?: string;
  errorText?: string;
  error?: boolean;
  disabled?: boolean;
  required?: boolean;
  rows?: number | string; // For textarea
  cols?: number | string; // For textarea
  name?: string;
  min?: string | number;
  max?: string | number;
  step?: string | number;
  pattern?: string;
  minLength?: number;
  maxLength?: number;
  readOnly?: boolean;
}

export const TextField = ({
  variant = 'outlined',
  type = 'text',
  className,
  children, // Can be used for slots like leadin-icon
  ...props
}: TextFieldProps) => {
  const Component = `md-${variant}-text-field` as any;

  return (
    <Component type={type} className={className} {...props}>
      {children}
    </Component>
  );
};
