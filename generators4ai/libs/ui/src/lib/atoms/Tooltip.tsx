/**
 * Tooltip Component
 * Atomic component for tooltips
 */

import { Tooltip as MuiTooltip, TooltipProps as MuiTooltipProps } from '@mui/material';
import { forwardRef } from 'react';

export type TooltipProps = MuiTooltipProps;

export const Tooltip = forwardRef<HTMLDivElement, TooltipProps>((props, ref) => {
  return <MuiTooltip {...props} />;
});

Tooltip.displayName = 'Tooltip';
