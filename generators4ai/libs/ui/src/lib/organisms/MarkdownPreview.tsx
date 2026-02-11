/**
 * MarkdownPreview Component
 * Organism component for previewing markdown content
 */

import { Box, Paper, BoxProps } from '@mui/material';
import { forwardRef } from 'react';

export interface MarkdownPreviewProps extends BoxProps {
  content: string;
}

export const MarkdownPreview = forwardRef<HTMLDivElement, MarkdownPreviewProps>(
  ({ content, ...props }, ref) => {
    return (
      <Paper
        ref={ref}
        sx={{
          p: 3,
          maxHeight: '600px',
          overflow: 'auto',
          ...props.sx,
        }}
        {...props}
      >
        <Box
          sx={{
            '& h1': {
              fontSize: '2rem',
              fontWeight: 700,
              mb: 2,
            },
            '& h2': {
              fontSize: '1.5rem',
              fontWeight: 600,
              mb: 2,
              mt: 3,
            },
            '& h3': {
              fontSize: '1.25rem',
              fontWeight: 600,
              mb: 1.5,
              mt: 2,
            },
            '& p': {
              mb: 2,
              lineHeight: 1.7,
            },
            '& ul, & ol': {
              mb: 2,
              pl: 3,
            },
            '& li': {
              mb: 0.5,
            },
            '& code': {
              backgroundColor: 'rgba(0, 0, 0, 0.1)',
              padding: '2px 6px',
              borderRadius: 1,
              fontFamily: 'monospace',
            },
            '& pre': {
              backgroundColor: 'rgba(0, 0, 0, 0.05)',
              p: 2,
              borderRadius: 1,
              overflow: 'auto',
              mb: 2,
            },
            '& blockquote': {
              borderLeft: '4px solid',
              borderColor: 'primary.main',
              pl: 2,
              ml: 0,
              fontStyle: 'italic',
            },
            '& a': {
              color: 'primary.main',
              textDecoration: 'none',
              '&:hover': {
                textDecoration: 'underline',
              },
            },
          }}
          dangerouslySetInnerHTML={{ __html: content }}
        />
      </Paper>
    );
  }
);

MarkdownPreview.displayName = 'MarkdownPreview';
