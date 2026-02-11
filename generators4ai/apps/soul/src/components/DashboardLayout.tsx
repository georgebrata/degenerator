import { ReactNode } from 'react';
import { Box, Container } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Header, HeaderLink } from '@generators4ai/ui';
import { useAppSelector } from '../hooks/useAppSelector';
import { useAppDispatch } from '../hooks/useAppDispatch';
import { signOut } from '../store/slices/authSlice';

interface DashboardLayoutProps {
  children: ReactNode;
}

export const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { t } = useTranslation();
  const { user } = useAppSelector((state) => state.auth);

  const headerLinks: HeaderLink[] = [
    { label: t('soul.dashboard.title'), href: '/', onClick: () => navigate('/') },
    { label: t('soul.accounts.title'), href: '/accounts', onClick: () => navigate('/accounts') },
    { label: t('soul.privacy.title'), href: '/privacy', onClick: () => navigate('/privacy') },
  ];

  const handleLogout = async () => {
    await dispatch(signOut());
    navigate('/');
  };

  const logo = (
    <Box sx={{ fontSize: '1.5rem', fontWeight: 700, color: 'secondary.main' }}>
      Soul
    </Box>
  );

  return (
    <Box display="flex" flexDirection="column" minHeight="100vh">
      <Header
        logo={logo}
        links={headerLinks}
        user={user ? {
          name: user.email || 'User',
          avatar: user.user_metadata?.avatar_url,
        } : undefined}
        onLogoClick={() => navigate('/')}
        onLogoutClick={handleLogout}
      />
      <Box component="main" flex={1} py={4}>
        <Container maxWidth="xl">
          {children}
        </Container>
      </Box>
    </Box>
  );
};
