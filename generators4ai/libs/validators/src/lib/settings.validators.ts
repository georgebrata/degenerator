/**
 * Settings validation schemas
 */

import * as Yup from 'yup';
import { emailSchema } from './auth.validators';

/**
 * Email settings validation schema
 */
export const emailSettingsSchema = Yup.object({
  email: emailSchema,
  notificationsEnabled: Yup.boolean().required(),
  analysisCompleteEmail: Yup.boolean().optional(),
  weeklyDigestEmail: Yup.boolean().optional(),
});

/**
 * Notification settings validation schema
 */
export const notificationSchema = Yup.object({
  emailNotifications: Yup.boolean().required(),
  pushNotifications: Yup.boolean().required(),
  analysisComplete: Yup.boolean().optional(),
  newFeatures: Yup.boolean().optional(),
  weeklyDigest: Yup.boolean().optional(),
});

/**
 * Profile settings validation schema
 */
export const profileSettingsSchema = Yup.object({
  name: Yup.string().min(2, 'Name must be at least 2 characters').optional(),
  bio: Yup.string().max(500, 'Bio must be less than 500 characters').optional(),
  avatarUrl: Yup.string().url('Invalid URL').optional(),
  website: Yup.string().url('Invalid URL').optional(),
  twitter: Yup.string()
    .matches(/^@?[A-Za-z0-9_]{1,15}$/, 'Invalid Twitter handle')
    .optional(),
  github: Yup.string()
    .matches(/^[A-Za-z0-9_-]+$/, 'Invalid GitHub username')
    .optional(),
});

/**
 * Privacy settings validation schema
 */
export const privacySettingsSchema = Yup.object({
  publicProfile: Yup.boolean().required(),
  showEmail: Yup.boolean().required(),
  showAnalyses: Yup.boolean().required(),
  dataRetentionDays: Yup.number()
    .min(30, 'Data retention must be at least 30 days')
    .max(365, 'Data retention cannot exceed 365 days')
    .required(),
});
