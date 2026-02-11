/**
 * Analysis validation schemas
 */

import * as Yup from 'yup';

/**
 * Agents analysis input validation schema
 */
export const agentsAnalysisSchema = Yup.object({
  repositoryId: Yup.string().required('Repository ID is required'),
  repositoryName: Yup.string().required('Repository name is required'),
  branch: Yup.string().optional(),
});

/**
 * Soul analysis input validation schema
 */
export const soulAnalysisSchema = Yup.object({
  platforms: Yup.array()
    .of(
      Yup.string().oneOf(
        ['twitter', 'linkedin', 'instagram', 'facebook'],
        'Invalid platform'
      )
    )
    .min(1, 'At least one platform is required')
    .required('Platforms are required'),
  dateRange: Yup.object({
    start: Yup.date().required('Start date is required'),
    end: Yup.date()
      .min(Yup.ref('start'), 'End date must be after start date')
      .max(new Date(), 'End date cannot be in the future')
      .required('End date is required'),
  }).required(),
});

/**
 * Export options validation schema
 */
export const exportOptionsSchema = Yup.object({
  format: Yup.string().oneOf(['md', 'pdf', 'json'], 'Invalid export format').required(),
  includeMetadata: Yup.boolean().optional(),
  email: Yup.string().email('Invalid email address').optional(),
  fileName: Yup.string()
    .matches(/^[a-zA-Z0-9_-]+$/, 'Invalid filename')
    .optional(),
});
