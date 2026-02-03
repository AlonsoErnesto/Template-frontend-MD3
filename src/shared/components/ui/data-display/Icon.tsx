'use client';

export const Icon = ({ children, slot, className, ...props }: any) => {
  return (
    <md-icon slot={slot} className={className} {...props}>
      {children}
    </md-icon>
  );
};
