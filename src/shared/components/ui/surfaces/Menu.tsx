'use client';

export const Menu = ({ anchor, open, children, ...props }: any) => {
  return (
    <md-menu anchor={anchor} open={open} {...props}>
      {children}
    </md-menu>
  );
};

export const MenuItem = ({ children, headline, ...props }: any) => {
  return (
    <md-menu-item {...props}>
      {headline && <div slot="headline">{headline}</div>}
      {children}
    </md-menu-item>
  );
};
