import type { Meta, StoryObj } from '@storybook/react';
import { Card } from './Card';
import { Typography, Box } from '@mui/material';

const meta: Meta<typeof Card> = {
  title: 'Molecules/Card',
  component: Card,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Card>;

export const Default: Story = {
  render: () => (
    <Card sx={{ p: 3 }}>
      <Typography variant="h6" gutterBottom>
        Card Title
      </Typography>
      <Typography variant="body2" color="text.secondary">
        This is a card component with some content inside it.
      </Typography>
    </Card>
  ),
};

export const WithHover: Story = {
  render: () => (
    <Card sx={{ p: 3, cursor: 'pointer', '&:hover': { transform: 'translateY(-4px)' } }}>
      <Typography variant="h6" gutterBottom>
        Hover Me
      </Typography>
      <Typography variant="body2" color="text.secondary">
        This card has a hover effect.
      </Typography>
    </Card>
  ),
};

export const WithActions: Story = {
  render: () => (
    <Card sx={{ p: 3 }}>
      <Typography variant="h6" gutterBottom>
        Repository Analysis
      </Typography>
      <Typography variant="body2" color="text.secondary" mb={2}>
        Completed on January 15, 2024
      </Typography>
      <Box display="flex" gap={2}>
        <button style={{ padding: '8px 16px', border: 'none', background: '#7c4dff', color: '#fff', borderRadius: '4px', cursor: 'pointer' }}>
          View
        </button>
        <button style={{ padding: '8px 16px', border: '1px solid #444', background: 'transparent', color: '#fff', borderRadius: '4px', cursor: 'pointer' }}>
          Download
        </button>
      </Box>
    </Card>
  ),
};
