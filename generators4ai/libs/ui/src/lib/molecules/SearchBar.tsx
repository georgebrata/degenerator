/**
 * SearchBar Component
 * Molecular component for search input with icon
 */

import { InputAdornment, IconButton } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import ClearIcon from '@mui/icons-material/Clear';
import { Input, InputProps } from '../atoms/Input';
import { forwardRef, useState } from 'react';

export interface SearchBarProps extends Omit<InputProps, 'type'> {
  onSearch?: (value: string) => void;
  onClear?: () => void;
}

export const SearchBar = forwardRef<HTMLDivElement, SearchBarProps>(
  ({ onSearch, onClear, value: controlledValue, onChange, ...props }, ref) => {
    const [internalValue, setInternalValue] = useState('');
    const value = controlledValue !== undefined ? controlledValue : internalValue;
    const isControlled = controlledValue !== undefined;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = e.target.value;
      if (!isControlled) {
        setInternalValue(newValue);
      }
      onChange?.(e);
    };

    const handleClear = () => {
      if (!isControlled) {
        setInternalValue('');
      }
      onClear?.();
    };

    const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Enter' && onSearch) {
        onSearch(String(value));
      }
    };

    return (
      <Input
        ref={ref}
        type="search"
        value={value}
        onChange={handleChange}
        onKeyPress={handleKeyPress}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon />
            </InputAdornment>
          ),
          endAdornment: value && (
            <InputAdornment position="end">
              <IconButton size="small" onClick={handleClear} edge="end">
                <ClearIcon />
              </IconButton>
            </InputAdornment>
          ),
        }}
        {...props}
      />
    );
  }
);

SearchBar.displayName = 'SearchBar';
