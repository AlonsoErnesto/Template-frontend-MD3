'use client';

import '@/styles/components/Sheet.css';
import React, { useState } from 'react';
import { IconButton } from '../buttons/IconButton';
import { Icon } from '../data-display/Icon';

interface SheetProps {
  id?: string;
  title?: string;
  children?: React.ReactNode;
  direction?: 'left' | 'right' | 'top' | 'bottom';
  className?: string;
}

export const Sheet = ({ id, title, children, direction = 'right', className = '' }: SheetProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const show = () => setIsOpen(true);
  const close = () => setIsOpen(false);

  // We expose show and close to the root element for imperative usage like document.getElementById('...').show()
  // However, in React we'd usually use refs. But the user specifically asked for imperative control.
  // We can't easily attach methods to a plain div via a ref in a way that document.getElementById finds it,
  // unless we manually attach it to the DOM node in a useEffect.

  const rootRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (rootRef.current) {
      const node = rootRef.current as HTMLDivElement & { show: () => void; close: () => void };
      node.show = show;
      node.close = close;
    }
  }, []);

  return (
    <>
      <div className={`md-sheet-scrim ${isOpen ? 'open' : ''}`} onClick={close} />
      <div
        ref={rootRef}
        id={id}
        className={`md-sheet md-sheet--${direction} ${isOpen ? 'open' : ''} ${className}`}
      >
        <div className="md-sheet__header">
          {title && <h2 className="md-sheet__title">{title}</h2>}
          <IconButton onClick={close}>
            <Icon>close</Icon>
          </IconButton>
        </div>
        <div className="md-sheet__content">{children}</div>
      </div>
    </>
  );
};
