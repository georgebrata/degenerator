/**
 * FormField Component
 * Molecular component for form fields with React Hook Form integration
 */

import { Controller, Control, FieldValues, Path } from 'react-hook-form';
import { Input, InputProps } from '../atoms/Input';
import { Select, SelectProps } from '../atoms/Select';
import { Checkbox, CheckboxProps } from '../atoms/Checkbox';

type BaseFormFieldProps<T extends FieldValues> = {
  name: Path<T>;
  control: Control<T>;
};

export type FormFieldInputProps<T extends FieldValues> = BaseFormFieldProps<T> & {
  type: 'input';
  inputProps?: Omit<InputProps, 'name' | 'value' | 'onChange' | 'error' | 'helperText'>;
};

export type FormFieldSelectProps<T extends FieldValues> = BaseFormFieldProps<T> & {
  type: 'select';
  selectProps?: Omit<SelectProps, 'name' | 'value' | 'onChange' | 'error' | 'helperText'>;
};

export type FormFieldCheckboxProps<T extends FieldValues> = BaseFormFieldProps<T> & {
  type: 'checkbox';
  checkboxProps?: Omit<CheckboxProps, 'name' | 'checked' | 'onChange'>;
};

export type FormFieldProps<T extends FieldValues> =
  | FormFieldInputProps<T>
  | FormFieldSelectProps<T>
  | FormFieldCheckboxProps<T>;

export const FormField = <T extends FieldValues>({ name, control, type, ...props }: FormFieldProps<T>) => {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => {
        if (type === 'input') {
          const inputProps = (props as FormFieldInputProps<T>).inputProps || {};
          return (
            <Input
              {...field}
              {...inputProps}
              error={!!fieldState.error}
              helperText={fieldState.error?.message}
            />
          );
        }

        if (type === 'select') {
          const selectProps = (props as FormFieldSelectProps<T>).selectProps || {};
          return (
            <Select
              {...field}
              {...selectProps}
              error={!!fieldState.error}
              helperText={fieldState.error?.message}
            />
          );
        }

        if (type === 'checkbox') {
          const checkboxProps = (props as FormFieldCheckboxProps<T>).checkboxProps || {};
          return (
            <Checkbox
              {...field}
              {...checkboxProps}
              checked={!!field.value}
            />
          );
        }

        return null;
      }}
    />
  );
};
