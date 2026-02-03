'use client';

import React from 'react';

interface DialogProps extends React.HTMLAttributes<HTMLElement> {
  open?: boolean; // Controlled?
  id?: string;
  onClose?: () => void;
  children?: React.ReactNode;
  type?: 'alert' | 'simple'; // optional distinction
}

export const Dialog = ({ id, className, children, open, onClose, ...props }: DialogProps) => {
  // Ref to the web component to attach listeners
  const dialogRef = React.useRef<any>(null);

  React.useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog) {
      if (open) {
        dialog.show();
      } else {
        dialog.close();
      }
    }
  }, [open]);

  React.useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClosed = () => {
      if (onClose) onClose();
    };

    // 'close' or 'closed' event depending on MD3 implementation, usually 'close' for native dialogs or 'closed' for some components
    // Material Web often uses 'close' or 'closed'. Let's listen to 'close' as standard MD3 web component event
    dialog.addEventListener('close', handleClosed);
    dialog.addEventListener('closed', handleClosed); // Listen to both to be safe

    return () => {
      dialog.removeEventListener('close', handleClosed);
      dialog.removeEventListener('closed', handleClosed);
    };
  }, [onClose]);

  return (
    <md-dialog ref={dialogRef} id={id} className={className} {...(props as any)}>
      {children}
    </md-dialog>
  );
};
