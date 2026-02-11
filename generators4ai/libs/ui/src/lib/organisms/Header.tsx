/**
 * Header Component
 * Organism component for application header/navigation
 */

import { AppBar, Toolbar, Box, IconButton, Menu, MenuItem, useMediaQuery, useTheme } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { forwardRef, useState, ReactNode } from 'react';
import { Button } from '../atoms/Button';
import { Avatar } from '../atoms/Avatar';

export interface HeaderLink {
  label: string;
  href: string;
  onClick?: () => void;
}

export interface HeaderProps {
  logo: ReactNode;
  links?: HeaderLink[];
  user?: {
    name: string;
    avatar?: string;
  };
  onLoginClick?: () => void;
  onLogoutClick?: () => void;
  onLogoClick?: () => void;
}

export const Header = forwardRef<HTMLDivElement, HeaderProps>(
  ({ logo, links = [], user, onLoginClick, onLogoutClick, onLogoClick }, ref) => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));
    const [mobileMenuAnchor, setMobileMenuAnchor] = useState<null | HTMLElement>(null);
    const [userMenuAnchor, setUserMenuAnchor] = useState<null | HTMLElement>(null);

    const handleMobileMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
      setMobileMenuAnchor(event.currentTarget);
    };

    const handleMobileMenuClose = () => {
      setMobileMenuAnchor(null);
    };

    const handleUserMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
      setUserMenuAnchor(event.currentTarget);
    };

    const handleUserMenuClose = () => {
      setUserMenuAnchor(null);
    };

    return (
      <AppBar ref={ref} position="sticky" elevation={0} sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Toolbar>
          {/* Logo */}
          <Box
            sx={{ cursor: 'pointer', display: 'flex', alignItems: 'center' }}
            onClick={onLogoClick}
          >
            {logo}
          </Box>

          {/* Desktop Navigation */}
          {!isMobile && (
            <Box sx={{ display: 'flex', gap: 2, ml: 4 }}>
              {links.map((link) => (
                <Button
                  key={link.href}
                  variant="text"
                  onClick={link.onClick}
                  href={link.href}
                >
                  {link.label}
                </Button>
              ))}
            </Box>
          )}

          {/* Spacer */}
          <Box sx={{ flexGrow: 1 }} />

          {/* User Section */}
          {!isMobile && (
            <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
              {user ? (
                <>
                  <IconButton onClick={handleUserMenuOpen}>
                    <Avatar name={user.name} src={user.avatar} />
                  </IconButton>
                  <Menu
                    anchorEl={userMenuAnchor}
                    open={Boolean(userMenuAnchor)}
                    onClose={handleUserMenuClose}
                  >
                    <MenuItem onClick={onLogoutClick}>Logout</MenuItem>
                  </Menu>
                </>
              ) : (
                <Button variant="primary" onClick={onLoginClick}>
                  Login
                </Button>
              )}
            </Box>
          )}

          {/* Mobile Menu */}
          {isMobile && (
            <>
              <IconButton color="inherit" onClick={handleMobileMenuOpen}>
                <MenuIcon />
              </IconButton>
              <Menu
                anchorEl={mobileMenuAnchor}
                open={Boolean(mobileMenuAnchor)}
                onClose={handleMobileMenuClose}
              >
                {links.map((link) => (
                  <MenuItem
                    key={link.href}
                    onClick={() => {
                      link.onClick?.();
                      handleMobileMenuClose();
                    }}
                  >
                    {link.label}
                  </MenuItem>
                ))}
                {user ? (
                  <MenuItem onClick={onLogoutClick}>Logout</MenuItem>
                ) : (
                  <MenuItem onClick={onLoginClick}>Login</MenuItem>
                )}
              </Menu>
            </>
          )}
        </Toolbar>
      </AppBar>
    );
  }
);

Header.displayName = 'Header';
