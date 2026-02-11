/**
 * Progress Component
 * Atomic component for progress indicators
 */

import {
  LinearProgress,
  LinearProgressProps,
  Box,
  Typography,
} from '@mui/material';
import { forwardRef } from 'react';

export interface ProgressProps extends LinearProgressProps {
  value?: number;
  showLabel?: boolean;
}

export const Progress = forwardRef<HTMLSpanElement, ProgressProps>(
  ({ value, showLabel = false, ...props }, ref) => {
    return (
      <Box sx={{ width: '100%' }}>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Box sx={{ width: '100%', mr: showLabel ? 1 : 0 }}>
            <LinearProgress
              ref={ref}
              variant={value !== undefined ? 'determinate' : 'indeterminate'}
              value={value}
              {...props}
            />
          </Box>
          {showLabel && value !== undefined && (
            <Box sx={{ minWidth: 35 }}>
              <Typography variant="body2" color="text.secondary">
                {`${Math.round(value)}%`}
              </Typography>
            </Box>
          )}
        </Box>
      </Box>
    );
  }
);

Progress.displayName = 'Progress';
