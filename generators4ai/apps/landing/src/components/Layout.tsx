/**
 * Layout Component
 * Main layout wrapper for landing pages
 */

import { Box } from '@mui/material';
import { ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header, Footer, HeaderLink, FooterSection } from '@generators4ai/ui';
import { useTranslation } from 'react-i18next';

interface LayoutProps {
  children: ReactNode;
}

export const Layout = ({ children }: LayoutProps) => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const headerLinks: HeaderLink[] = [
    { label: t('landing.nav.agents'), href: '/agents', onClick: () => navigate('/agents') },
    { label: t('landing.nav.soul'), href: '/soul', onClick: () => navigate('/soul') },
    { label: t('landing.nav.about'), href: '/about', onClick: () => navigate('/about') },
    { label: t('landing.nav.pricing'), href: '/pricing', onClick: () => navigate('/pricing') },
    { label: t('landing.nav.contact'), href: '/contact', onClick: () => navigate('/contact') },
  ];

  const footerSections: FooterSection[] = [
    {
      title: t('landing.footer.product'),
      links: [
        { label: t('landing.nav.agents'), href: '/agents' },
        { label: t('landing.nav.soul'), href: '/soul' },
        { label: t('landing.nav.pricing'), href: '/pricing' },
      ],
    },
    {
      title: t('landing.footer.company'),
      links: [
        { label: t('landing.nav.about'), href: '/about' },
        { label: t('landing.nav.contact'), href: '/contact' },
      ],
    },
    {
      title: t('landing.footer.legal'),
      links: [
        { label: t('landing.footer.privacy'), href: '/privacy' },
        { label: t('landing.footer.terms'), href: '/terms' },
      ],
    },
  ];

  const logo = (
    <Box sx={{ fontSize: '1.5rem', fontWeight: 700, color: 'primary.main' }}>
      Generators4AI
    </Box>
  );

  return (
    <Box display="flex" flexDirection="column" minHeight="100vh">
      <Header
        logo={logo}
        links={headerLinks}
        onLogoClick={() => navigate('/')}
        onLoginClick={() => window.location.href = 'https://agents.generators4ai.com'}
      />
      <Box component="main" flex={1}>
        {children}
      </Box>
      <Footer logo={logo} sections={footerSections} />
    </Box>
  );
};
