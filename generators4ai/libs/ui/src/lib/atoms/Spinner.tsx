/**
 * Spinner Component
 * Atomic component for loading spinners
 */

import { CircularProgress, CircularProgressProps, Box } from '@mui/material';
import { forwardRef } from 'react';

export interface SpinnerProps extends CircularProgressProps {
  center?: boolean;
}

export const Spinner = forwardRef<HTMLSpanElement, SpinnerProps>(
  ({ center = false, ...props }, ref) => {
    if (center) {
      return (
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="200px">
          <CircularProgress ref={ref} {...props} />
        </Box>
      );
    }

    return <CircularProgress ref={ref} {...props} />;
  }
);

Spinner.displayName = 'Spinner';
