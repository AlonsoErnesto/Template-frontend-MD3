'use client';

export const Select = ({ label, outlined, options, children, ...props }: any) => {
  const Component = outlined ? 'md-outlined-select' : 'md-filled-select';
  return (
    // @ts-ignore
    <Component label={label} {...props}>
      {options?.map((opt: any) => (
        <SelectOption key={opt.value} value={opt.value}>
          {opt.label}
        </SelectOption>
      ))}
      {children}
    </Component>
  );
};

export const SelectOption = ({ value, headline, selected, children, ...props }: any) => {
  return (
    <md-select-option value={value} selected={selected} {...props}>
      {headline && <div slot="headline">{headline}</div>}
      {children}
    </md-select-option>
  );
};
