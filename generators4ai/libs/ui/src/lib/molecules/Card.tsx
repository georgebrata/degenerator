/**
 * Card Component
 * Molecular component for content cards
 */

import { Card as MuiCard, CardContent, CardActions, CardHeader, CardProps as MuiCardProps } from '@mui/material';
import { forwardRef, ReactNode } from 'react';

export interface CardProps extends MuiCardProps {
  title?: string;
  subtitle?: string;
  actions?: ReactNode;
  avatar?: ReactNode;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ title, subtitle, actions, avatar, children, ...props }, ref) => {
    return (
      <MuiCard ref={ref} {...props}>
        {(title || subtitle || avatar) && (
          <CardHeader
            avatar={avatar}
            title={title}
            subheader={subtitle}
          />
        )}
        <CardContent>{children}</CardContent>
        {actions && <CardActions>{actions}</CardActions>}
      </MuiCard>
    );
  }
);

Card.displayName = 'Card';
