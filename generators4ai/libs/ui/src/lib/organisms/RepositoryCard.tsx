/**
 * RepositoryCard Component
 * Organism component for displaying repository information
 */

import { Box, Typography, Stack, Link } from '@mui/material';
import StarIcon from '@mui/icons-material/Star';
import ForkRightIcon from '@mui/icons-material/ForkRight';
import { forwardRef } from 'react';
import { Card } from '../molecules/Card';
import { Chip } from '../atoms/Chip';
import type { Repository } from '@generators4ai/types';

export interface RepositoryCardProps {
  repository: Repository;
  onClick?: (repository: Repository) => void;
  selected?: boolean;
}

export const RepositoryCard = forwardRef<HTMLDivElement, RepositoryCardProps>(
  ({ repository, onClick, selected = false }, ref) => {
    return (
      <Card
        ref={ref}
        sx={{
          cursor: onClick ? 'pointer' : 'default',
          transition: 'all 0.2s',
          border: selected ? 2 : 1,
          borderColor: selected ? 'primary.main' : 'divider',
          '&:hover': onClick ? {
            transform: 'translateY(-4px)',
            boxShadow: 3,
          } : {},
        }}
        onClick={() => onClick?.(repository)}
      >
        <Box>
          <Stack direction="row" justifyContent="space-between" alignItems="start" mb={1}>
            <Box>
              <Typography variant="h6" component="div" gutterBottom>
                {repository.name}
              </Typography>
              <Link
                href={repository.url}
                target="_blank"
                rel="noopener noreferrer"
                variant="body2"
                color="text.secondary"
                onClick={(e) => e.stopPropagation()}
              >
                {repository.fullName}
              </Link>
            </Box>
            {repository.private && (
              <Chip label="Private" size="small" color="secondary" />
            )}
          </Stack>

          {repository.description && (
            <Typography variant="body2" color="text.secondary" mb={2}>
              {repository.description}
            </Typography>
          )}

          <Stack direction="row" spacing={2} alignItems="center" flexWrap="wrap">
            {repository.language && (
              <Chip label={repository.language} size="small" variant="outlined" />
            )}

            <Stack direction="row" spacing={0.5} alignItems="center">
              <StarIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
              <Typography variant="caption" color="text.secondary">
                {repository.stars}
              </Typography>
            </Stack>

            <Stack direction="row" spacing={0.5} alignItems="center">
              <ForkRightIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
              <Typography variant="caption" color="text.secondary">
                {repository.forks}
              </Typography>
            </Stack>

            <Typography variant="caption" color="text.secondary" ml="auto">
              Updated {new Date(repository.updatedAt).toLocaleDateString()}
            </Typography>
          </Stack>
        </Box>
      </Card>
    );
  }
);

RepositoryCard.displayName = 'RepositoryCard';
