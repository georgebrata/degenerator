/**
 * Modal Component
 * Molecular component for modals/dialogs
 */

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  DialogProps,
  IconButton,
  Box,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { forwardRef, ReactNode } from 'react';

export interface ModalProps extends Omit<DialogProps, 'title'> {
  title?: string;
  actions?: ReactNode;
  onClose?: () => void;
  showCloseButton?: boolean;
}

export const Modal = forwardRef<HTMLDivElement, ModalProps>(
  ({ title, actions, onClose, showCloseButton = true, children, ...props }, ref) => {
    return (
      <Dialog ref={ref} onClose={onClose} {...props}>
        {title && (
          <DialogTitle>
            <Box display="flex" justifyContent="space-between" alignItems="center">
              {title}
              {showCloseButton && onClose && (
                <IconButton
                  aria-label="close"
                  onClick={onClose}
                  sx={{
                    color: (theme) => theme.palette.grey[500],
                  }}
                >
                  <CloseIcon />
                </IconButton>
              )}
            </Box>
          </DialogTitle>
        )}
        <DialogContent>{children}</DialogContent>
        {actions && <DialogActions>{actions}</DialogActions>}
      </Dialog>
    );
  }
);

Modal.displayName = 'Modal';
