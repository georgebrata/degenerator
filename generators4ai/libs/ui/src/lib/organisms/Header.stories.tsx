import type { Meta, StoryObj } from '@storybook/react';
import { Header } from './Header';
import { Box } from '@mui/material';
import { BrowserRouter } from 'react-router-dom';

const meta: Meta<typeof Header> = {
  title: 'Organisms/Header',
  component: Header,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <BrowserRouter>
        <Story />
      </BrowserRouter>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Header>;

const logo = (
  <Box sx={{ fontSize: '1.5rem', fontWeight: 700, color: 'secondary.main' }}>
    Generators4AI
  </Box>
);

const links = [
  { label: 'Home', href: '/' },
  { label: 'Agents', href: '/agents' },
  { label: 'Soul', href: '/soul' },
  { label: 'About', href: '/about' },
];

export const Default: Story = {
  args: {
    logo,
    links,
    onLogoClick: () => console.log('Logo clicked'),
  },
};

export const WithUser: Story = {
  args: {
    logo,
    links,
    user: {
      name: 'John Doe',
      avatar: 'https://i.pravatar.cc/150?img=1',
    },
    onLogoClick: () => console.log('Logo clicked'),
    onLogoutClick: () => console.log('Logout clicked'),
  },
};

export const WithSignIn: Story = {
  args: {
    logo,
    links,
    onLogoClick: () => console.log('Logo clicked'),
    signInButton: (
      <button style={{ padding: '8px 16px', background: '#7c4dff', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
        Sign In
      </button>
    ),
  },
};
