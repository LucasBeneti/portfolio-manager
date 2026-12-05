import { createContext } from 'react';
import type { ActiveDialog } from '@/features/dialogs/active-dialog';

type DialogContextValue = {
  activeDialog: ActiveDialog | null;
  openDialog: (dialog: ActiveDialog) => void;
  closeDialog: () => void;
};

export const DialogContext = createContext<DialogContextValue | null>(null);
