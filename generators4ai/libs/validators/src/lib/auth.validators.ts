/**
 * Authentication validation schemas
 */

import * as Yup from 'yup';

/**
 * Email validation schema
 */
export const emailSchema = Yup.string()
  .email('Invalid email address')
  .required('Email is required');

/**
 * Login form validation schema
 */
export const loginSchema = Yup.object({
  email: emailSchema,
});

/**
 * Password validation schema
 */
export const passwordSchema = Yup.string()
  .min(8, 'Password must be at least 8 characters')
  .matches(/[a-z]/, 'Password must contain at least one lowercase letter')
  .matches(/[A-Z]/, 'Password must contain at least one uppercase letter')
  .matches(/[0-9]/, 'Password must contain at least one number')
  .required('Password is required');

/**
 * Registration form validation schema
 */
export const registrationSchema = Yup.object({
  email: emailSchema,
  password: passwordSchema,
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password')], 'Passwords must match')
    .required('Please confirm your password'),
  name: Yup.string().min(2, 'Name must be at least 2 characters').optional(),
});
