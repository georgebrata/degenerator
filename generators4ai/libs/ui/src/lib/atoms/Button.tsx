/**
 * Button Component
 * Atomic component for buttons with various variants and states
 */

import { Button as MuiButton, ButtonProps as MuiButtonProps, CircularProgress } from '@mui/material';
import { forwardRef } from 'react';

export interface ButtonProps extends Omit<MuiButtonProps, 'variant'> {
  variant?: 'primary' | 'secondary' | 'outlined' | 'text';
  loading?: boolean;
  fullWidth?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', loading = false, disabled, children, startIcon, endIcon, fullWidth, ...props }, ref) => {
    const muiVariant = variant === 'primary' ? 'contained' : variant === 'secondary' ? 'contained' : variant;
    const color = variant === 'secondary' ? 'secondary' : 'primary';

    return (
      <MuiButton
        ref={ref}
        variant={muiVariant}
        color={color}
        disabled={disabled || loading}
        startIcon={loading ? undefined : startIcon}
        endIcon={loading ? undefined : endIcon}
        fullWidth={fullWidth}
        {...props}
      >
        {loading ? (
          <>
            <CircularProgress size={20} color="inherit" sx={{ mr: 1 }} />
            {children}
          </>
        ) : (
          children
        )}
      </MuiButton>
    );
  }
);

Button.displayName = 'Button';
