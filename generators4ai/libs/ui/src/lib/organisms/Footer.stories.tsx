import type { Meta, StoryObj } from '@storybook/react';
import { Footer } from './Footer';
import { BrowserRouter } from 'react-router-dom';

const meta: Meta<typeof Footer> = {
  title: 'Organisms/Footer',
  component: Footer,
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
type Story = StoryObj<typeof Footer>;

const links = [
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms of Service', href: '/terms' },
  { label: 'Contact', href: '/contact' },
];

export const Default: Story = {
  args: {
    links,
  },
};

export const WithSocialLinks: Story = {
  args: {
    links,
  },
};
