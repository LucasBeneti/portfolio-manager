import * as React from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';

interface CustomDialogProps extends React.ComponentProps<'div'> {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description?: string;
}

export function CustomDialog(
  props: React.PropsWithChildren<CustomDialogProps>,
) {
  const { isOpen, onClose, title, description, children, ...rest } = props;
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent
        className='sm:max-w-md [&>button>svg]:text-foreground'
        {...rest}
      >
        <DialogHeader>
          {title && (
            <DialogTitle className='text-foreground'>{title}</DialogTitle>
          )}
          {description && <DialogDescription>{description}</DialogDescription>}
        </DialogHeader>
        {children}
      </DialogContent>
    </Dialog>
  );
}
