'use client';

export const List = ({ children, className, ...props }: any) => {
  return (
    <md-list className={className} {...props}>
      {children}
    </md-list>
  );
};

export const ListItem = ({
  children,
  headline,
  supportingText,
  trailingSupportingText,
  type,
  ...props
}: any) => {
  return (
    <md-list-item type={type} {...props}>
      {headline && <div slot="headline">{headline}</div>}
      {supportingText && <div slot="supporting-text">{supportingText}</div>}
      {trailingSupportingText && (
        <div slot="trailing-supporting-text">{trailingSupportingText}</div>
      )}
      {children}
    </md-list-item>
  );
};
