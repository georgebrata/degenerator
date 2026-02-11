/**
 * Chip Component
 * Atomic component for chips/tags
 */

import { Chip as MuiChip, ChipProps as MuiChipProps } from '@mui/material';
import { forwardRef } from 'react';

export type ChipProps = MuiChipProps;

export const Chip = forwardRef<HTMLDivElement, ChipProps>((props, ref) => {
  return <MuiChip ref={ref} {...props} />;
});

Chip.displayName = 'Chip';
