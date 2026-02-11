/**
 * Avatar Component
 * Atomic component for user avatars
 */

import { Avatar as MuiAvatar, AvatarProps as MuiAvatarProps } from '@mui/material';
import { forwardRef } from 'react';
import { getInitials } from '@generators4ai/utils';

export interface AvatarProps extends MuiAvatarProps {
  name?: string;
}

export const Avatar = forwardRef<HTMLDivElement, AvatarProps>(
  ({ name, alt, src, children, ...props }, ref) => {
    const displayContent = children || (name ? getInitials(name) : alt?.charAt(0) || '?');

    return (
      <MuiAvatar ref={ref} alt={alt || name} src={src} {...props}>
        {!src && displayContent}
      </MuiAvatar>
    );
  }
);

Avatar.displayName = 'Avatar';
