/**
 * Repository validation schemas
 */

import * as Yup from 'yup';

/**
 * Repository selection validation schema
 */
export const repositorySelectionSchema = Yup.object({
  repositoryId: Yup.string().required('Please select a repository'),
  branch: Yup.string().optional(),
});

/**
 * Repository search validation schema
 */
export const repositorySearchSchema = Yup.object({
  search: Yup.string().min(1, 'Search query must be at least 1 character').optional(),
  language: Yup.string().optional(),
  visibility: Yup.string().oneOf(['public', 'private', 'all'], 'Invalid visibility option').optional(),
});

/**
 * Repository filter validation schema
 */
export const repositoryFilterSchema = Yup.object({
  languages: Yup.array().of(Yup.string()).optional(),
  minStars: Yup.number().min(0, 'Minimum stars must be non-negative').optional(),
  maxStars: Yup.number()
    .min(Yup.ref('minStars'), 'Maximum stars must be greater than minimum stars')
    .optional(),
  updatedAfter: Yup.date().optional(),
  updatedBefore: Yup.date()
    .min(Yup.ref('updatedAfter'), 'End date must be after start date')
    .optional(),
});
