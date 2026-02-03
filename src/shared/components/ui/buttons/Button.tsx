'use client';

import React from 'react';

export type ButtonVariant = 'filled' | 'outlined' | 'text' | 'elevated' | 'tonal';

interface ButtonProps extends React.HTMLAttributes<HTMLElement> {
  variant?: ButtonVariant;
  disabled?: boolean;
  href?: string;
  target?: string;
  type?: 'button' | 'submit' | 'reset';
  children: React.ReactNode;
}

export const Button = ({
  variant = 'filled',
  children,
  className,
  form,
  ...props
}: ButtonProps & { form?: string }) => {
  const Component = `md-${variant}-button` as any;
  const ref = React.useRef<HTMLElement>(null);

  React.useEffect(() => {
    if (ref.current && form) {
      ref.current.setAttribute('form', form);
    }
  }, [form]);

  return (
    <Component ref={ref} className={className} {...props}>
      {children}
    </Component>
  );
};

interface ButtonGroupProps {
  children: React.ReactNode;
  className?: string;
}

export const ButtonGroup = ({ children, className = '' }: ButtonGroupProps) => {
  return <div className={`button-group ${className}`}>{children}</div>;
};
