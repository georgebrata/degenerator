/**
 * StatusBadge Component
 * Molecular component for status indicators
 */

import { Box, Typography, BoxProps } from '@mui/material';
import { forwardRef } from 'react';

export type StatusType = 'success' | 'error' | 'warning' | 'info' | 'pending';

export interface StatusBadgeProps extends Omit<BoxProps, 'color'> {
  status: StatusType;
  label: string;
}

const statusColors: Record<StatusType, string> = {
  success: '#4CAF50',
  error: '#F44336',
  warning: '#FF9800',
  info: '#2196F3',
  pending: '#9E9E9E',
};

export const StatusBadge = forwardRef<HTMLDivElement, StatusBadgeProps>(
  ({ status, label, ...props }, ref) => {
    return (
      <Box
        ref={ref}
        display="inline-flex"
        alignItems="center"
        px={1.5}
        py={0.5}
        borderRadius={4}
        sx={{
          backgroundColor: `${statusColors[status]}20`,
          border: `1px solid ${statusColors[status]}`,
        }}
        {...props}
      >
        <Box
          component="span"
          sx={{
            width: 8,
            height: 8,
            borderRadius: '50%',
            backgroundColor: statusColors[status],
            mr: 1,
          }}
        />
        <Typography
          variant="caption"
          sx={{
            color: statusColors[status],
            fontWeight: 600,
          }}
        >
          {label}
        </Typography>
      </Box>
    );
  }
);

StatusBadge.displayName = 'StatusBadge';
