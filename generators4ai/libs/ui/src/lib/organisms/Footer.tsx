/**
 * Footer Component
 * Organism component for application footer
 */

import { Box, Container, Grid, Typography, Link, Stack } from '@mui/material';
import { forwardRef, ReactNode } from 'react';

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterSection {
  title: string;
  links: FooterLink[];
}

export interface FooterProps {
  logo?: ReactNode;
  sections?: FooterSection[];
  copyright?: string;
  socialLinks?: FooterLink[];
}

export const Footer = forwardRef<HTMLDivElement, FooterProps>(
  ({ logo, sections = [], copyright, socialLinks = [] }, ref) => {
    return (
      <Box
        ref={ref}
        component="footer"
        sx={{
          py: 6,
          px: 2,
          mt: 'auto',
          backgroundColor: (theme) => theme.palette.background.paper,
          borderTop: 1,
          borderColor: 'divider',
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={4}>
            {/* Logo & Description */}
            {logo && (
              <Grid item xs={12} md={4}>
                <Box mb={2}>{logo}</Box>
                <Typography variant="body2" color="text.secondary">
                  Transform your code and content into intelligent AI documentation.
                </Typography>
              </Grid>
            )}

            {/* Footer Sections */}
            {sections.map((section) => (
              <Grid item xs={6} md={2} key={section.title}>
                <Typography variant="subtitle2" gutterBottom fontWeight={600}>
                  {section.title}
                </Typography>
                <Stack spacing={1}>
                  {section.links.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      color="text.secondary"
                      underline="hover"
                      variant="body2"
                    >
                      {link.label}
                    </Link>
                  ))}
                </Stack>
              </Grid>
            ))}
          </Grid>

          {/* Bottom Bar */}
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              mt: 4,
              pt: 4,
              borderTop: 1,
              borderColor: 'divider',
              flexWrap: 'wrap',
              gap: 2,
            }}
          >
            <Typography variant="body2" color="text.secondary">
              {copyright || '© 2026 Generators4AI. All rights reserved.'}
            </Typography>

            {socialLinks.length > 0 && (
              <Stack direction="row" spacing={2}>
                {socialLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    color="text.secondary"
                    underline="hover"
                    variant="body2"
                  >
                    {link.label}
                  </Link>
                ))}
              </Stack>
            )}
          </Box>
        </Container>
      </Box>
    );
  }
);

Footer.displayName = 'Footer';
