import { Box, Typography, Grid, Stack } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { Button, Card, Chip } from '@generators4ai/ui';
import { useAppSelector } from '../hooks/useAppSelector';
import { useAppDispatch } from '../hooks/useAppDispatch';
import { connectAccount, disconnectAccount, fetchPosts } from '../store/slices/accountsSlice';
import TwitterIcon from '@mui/icons-material/Twitter';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import InstagramIcon from '@mui/icons-material/Instagram';
import type { Platform } from '@generators4ai/types';

const platformIcons: Record<Platform, any> = {
  twitter: TwitterIcon,
  linkedin: LinkedInIcon,
  instagram: InstagramIcon,
  unknown: null,
};

export const AccountsPage = () => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);
  const { connectedAccounts, loading } = useAppSelector((state) => state.accounts);

  const handleConnect = async (platform: Platform) => {
    if (!user) return;
    
    try {
      const accessToken = user.user_metadata?.provider_token || '';
      await dispatch(fetchPosts({ platform, userId: user.id, accessToken })).unwrap();
      dispatch(connectAccount({ platform, postsCount: 50 }));
    } catch (error) {
      console.error('Failed to connect account:', error);
    }
  };

  const handleDisconnect = (platform: Platform) => {
    if (confirm(`Disconnect ${platform}?`)) {
      dispatch(disconnectAccount(platform));
    }
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        {t('soul.accounts.title')}
      </Typography>
      <Typography variant="body1" color="text.secondary" mb={4}>
        {t('soul.accounts.subtitle')}
      </Typography>

      <Grid container spacing={3}>
        {connectedAccounts.map((account) => {
          const Icon = platformIcons[account.platform];
          
          return (
            <Grid item xs={12} md={4} key={account.platform}>
              <Card sx={{ p: 3 }}>
                <Stack spacing={2}>
                  <Box display="flex" alignItems="center" justifyContent="space-between">
                    {Icon && <Icon sx={{ fontSize: 40, color: 'secondary.main' }} />}
                    {account.connected ? (
                      <Chip label={t('soul.accounts.connected')} color="success" size="small" />
                    ) : (
                      <Chip label={t('soul.accounts.notConnected')} size="small" />
                    )}
                  </Box>

                  <Typography variant="h6" sx={{ textTransform: 'capitalize' }}>
                    {account.platform}
                  </Typography>

                  {account.connected && account.postsCount && (
                    <Typography variant="body2" color="text.secondary">
                      {account.postsCount} posts analyzed
                    </Typography>
                  )}

                  {account.connected ? (
                    <Button
                      variant="outlined"
                      color="error"
                      onClick={() => handleDisconnect(account.platform)}
                      disabled={loading}
                    >
                      {t('soul.accounts.disconnect')}
                    </Button>
                  ) : (
                    <Button
                      variant="primary"
                      onClick={() => handleConnect(account.platform)}
                      loading={loading}
                    >
                      {t('soul.accounts.connect')}
                    </Button>
                  )}
                </Stack>
              </Card>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
};
