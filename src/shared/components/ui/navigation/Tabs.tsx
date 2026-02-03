'use client';

export const Tabs = ({ children, className, ...props }: any) => {
  return (
    <md-tabs className={className} {...props}>
      {children}
    </md-tabs>
  );
};

export const PrimaryTab = ({ children, selected, inlineIcon, ...props }: any) => {
  return (
    <md-primary-tab selected={selected} inline-icon={inlineIcon} {...props}>
      {children}
    </md-primary-tab>
  );
};

export const SecondaryTab = ({ children, selected, ...props }: any) => {
  return (
    <md-secondary-tab selected={selected} {...props}>
      {children}
    </md-secondary-tab>
  );
};
