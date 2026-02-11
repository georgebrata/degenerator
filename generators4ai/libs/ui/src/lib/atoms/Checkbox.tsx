/**
 * Checkbox Component
 * Atomic component for checkboxes
 */

import {
  Checkbox as MuiCheckbox,
  CheckboxProps as MuiCheckboxProps,
  FormControlLabel,
} from '@mui/material';
import { forwardRef } from 'react';

export interface CheckboxProps extends MuiCheckboxProps {
  label?: string;
}

export const Checkbox = forwardRef<HTMLButtonElement, CheckboxProps>(
  ({ label, ...props }, ref) => {
    if (label) {
      return <FormControlLabel control={<MuiCheckbox ref={ref} {...props} />} label={label} />;
    }

    return <MuiCheckbox ref={ref} {...props} />;
  }
);

Checkbox.displayName = 'Checkbox';
