/**
 * EmptyState Component
 * Molecular component for empty states
 */

import { Box, Typography, BoxProps } from '@mui/material';
import { forwardRef, ReactNode } from 'react';

export interface EmptyStateProps extends BoxProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
}

export const EmptyState = forwardRef<HTMLDivElement, EmptyStateProps>(
  ({ icon, title, description, action, ...props }, ref) => {
    return (
      <Box
        ref={ref}
        display="flex"
        flexDirection="column"
        alignItems="center"
        justifyContent="center"
        textAlign="center"
        py={8}
        px={2}
        {...props}
      >
        {icon && (
          <Box mb={2} color="text.secondary" sx={{ opacity: 0.5 }}>
            {icon}
          </Box>
        )}
        <Typography variant="h6" gutterBottom>
          {title}
        </Typography>
        {description && (
          <Typography variant="body2" color="text.secondary" mb={3}>
            {description}
          </Typography>
        )}
        {action && <Box mt={2}>{action}</Box>}
      </Box>
    );
  }
);

EmptyState.displayName = 'EmptyState';
