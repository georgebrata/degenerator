/**
 * Select Component
 * Atomic component for dropdown selections
 */

import {
  FormControl,
  InputLabel,
  Select as MuiSelect,
  SelectProps as MuiSelectProps,
  MenuItem,
  FormHelperText,
} from '@mui/material';
import { forwardRef, ReactNode } from 'react';

export interface SelectOption {
  value: string | number;
  label: string;
}

export interface SelectProps extends Omit<MuiSelectProps, 'variant'> {
  options: SelectOption[];
  helperText?: string;
  variant?: 'outlined' | 'filled' | 'standard';
}

export const Select = forwardRef<HTMLDivElement, SelectProps>(
  ({ options, label, helperText, error, fullWidth = true, variant = 'outlined', ...props }, ref) => {
    return (
      <FormControl fullWidth={fullWidth} error={error} variant={variant}>
        {label && <InputLabel>{label}</InputLabel>}
        <MuiSelect ref={ref} label={label} {...props}>
          {options.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </MuiSelect>
        {helperText && <FormHelperText>{helperText}</FormHelperText>}
      </FormControl>
    );
  }
);

Select.displayName = 'Select';
