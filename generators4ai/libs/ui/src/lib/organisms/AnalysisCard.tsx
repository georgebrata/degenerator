/**
 * AnalysisCard Component
 * Organism component for displaying analysis information
 */

import { Box, Typography, Stack, IconButton } from '@mui/material';
import DownloadIcon from '@mui/icons-material/Download';
import DeleteIcon from '@mui/icons-material/Delete';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { forwardRef } from 'react';
import { Card } from '../molecules/Card';
import { StatusBadge } from '../molecules/StatusBadge';
import { Chip } from '../atoms/Chip';
import type { Analysis } from '@generators4ai/types';
import { formatDate } from '@generators4ai/utils';

export interface AnalysisCardProps {
  analysis: Analysis;
  onView?: (analysis: Analysis) => void;
  onDownload?: (analysis: Analysis) => void;
  onDelete?: (analysis: Analysis) => void;
}

export const AnalysisCard = forwardRef<HTMLDivElement, AnalysisCardProps>(
  ({ analysis, onView, onDownload, onDelete }, ref) => {
    const getStatusType = (status: Analysis['status']) => {
      switch (status) {
        case 'completed':
          return 'success';
        case 'failed':
          return 'error';
        case 'processing':
          return 'info';
        case 'pending':
        default:
          return 'pending';
      }
    };

    return (
      <Card
        ref={ref}
        sx={{
          transition: 'all 0.2s',
          '&:hover': {
            boxShadow: 3,
          },
        }}
      >
        <Box>
          <Stack direction="row" justifyContent="space-between" alignItems="start" mb={2}>
            <Box flex={1}>
              <Stack direction="row" spacing={1} alignItems="center" mb={1}>
                <Typography variant="h6" component="div">
                  {analysis.type === 'agents' ? 'Code Analysis' : 'Soul Analysis'}
                </Typography>
                <StatusBadge
                  status={getStatusType(analysis.status)}
                  label={analysis.status.charAt(0).toUpperCase() + analysis.status.slice(1)}
                />
              </Stack>

              <Typography variant="body2" color="text.secondary" gutterBottom>
                Created: {formatDate(analysis.createdAt)}
              </Typography>

              {analysis.completedAt && (
                <Typography variant="body2" color="text.secondary">
                  Completed: {formatDate(analysis.completedAt)}
                </Typography>
              )}
            </Box>

            {/* Actions */}
            <Stack direction="row" spacing={1}>
              {analysis.status === 'completed' && (
                <>
                  {onView && (
                    <IconButton
                      size="small"
                      onClick={(e) => {
                        e.stopPropagation();
                        onView(analysis);
                      }}
                      title="View"
                    >
                      <VisibilityIcon />
                    </IconButton>
                  )}
                  {onDownload && (
                    <IconButton
                      size="small"
                      onClick={(e) => {
                        e.stopPropagation();
                        onDownload(analysis);
                      }}
                      title="Download"
                    >
                      <DownloadIcon />
                    </IconButton>
                  )}
                </>
              )}
              {onDelete && (
                <IconButton
                  size="small"
                  color="error"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete(analysis);
                  }}
                  title="Delete"
                >
                  <DeleteIcon />
                </IconButton>
              )}
            </Stack>
          </Stack>

          {/* Input Data Summary */}
          {analysis.inputData && (
            <Box mb={2}>
              <Stack direction="row" spacing={1} flexWrap="wrap">
                {Object.entries(analysis.inputData).slice(0, 3).map(([key, value]) => (
                  <Chip
                    key={key}
                    label={`${key}: ${String(value).substring(0, 30)}`}
                    size="small"
                    variant="outlined"
                  />
                ))}
              </Stack>
            </Box>
          )}

          {/* Error Message */}
          {analysis.error && (
            <Typography variant="body2" color="error" sx={{ mt: 1 }}>
              Error: {analysis.error}
            </Typography>
          )}
        </Box>
      </Card>
    );
  }
);

AnalysisCard.displayName = 'AnalysisCard';
