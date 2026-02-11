import { useState } from 'react';
import { Box, Typography, Grid, Switch, FormControlLabel } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { Button, Card, Alert } from '@generators4ai/ui';
import { useAppSelector } from '../hooks/useAppSelector';
import { SupabaseService } from '@generators4ai/services';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
const supabaseService = new SupabaseService(supabaseUrl, supabaseKey);

export const PrivacyPage = () => {
  const { t } = useTranslation();
  const { user } = useAppSelector((state) => state.auth);
  const [profileVisibility, setProfileVisibility] = useState<'public' | 'private'>('private');
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleExportData = async () => {
    if (!user) return;

    try {
      const data = await supabaseService.exportUserData(user.id);
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `soul-data-${Date.now()}.json`;
      a.click();
      URL.revokeObjectURL(url);
      setSuccessMessage('Data exported successfully!');
      setTimeout(() => setSuccessMessage(null), 3000);
    } catch (error) {
      console.error('Export failed:', error);
    }
  };

  const handleDeleteData = async () => {
    if (!user) return;

    if (confirm('Are you sure you want to delete all your data? This action cannot be undone.')) {
      try {
        await supabaseService.deleteUserData(user.id);
        alert('Your data has been deleted. You will be logged out.');
        window.location.href = '/';
      } catch (error) {
        console.error('Delete failed:', error);
      }
    }
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        {t('soul.privacy.title')}
      </Typography>

      {successMessage && (
        <Alert severity="success" sx={{ mb: 3 }}>
          {successMessage}
        </Alert>
      )}

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              {t('soul.privacy.gdpr.title')}
            </Typography>
            <Typography variant="body2" color="text.secondary" mb={2}>
              {t('soul.privacy.gdpr.description')}
            </Typography>
            <Box display="flex" flexDirection="column" gap={2}>
              <Button variant="outlined" onClick={handleExportData}>
                {t('soul.privacy.gdpr.exportData')}
              </Button>
              <Button variant="outlined" color="error" onClick={handleDeleteData}>
                {t('soul.privacy.gdpr.deleteData')}
              </Button>
            </Box>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              {t('soul.privacy.visibility.title')}
            </Typography>
            <FormControlLabel
              control={
                <Switch
                  checked={profileVisibility === 'public'}
                  onChange={(e) => setProfileVisibility(e.target.checked ? 'public' : 'private')}
                />
              }
              label={profileVisibility === 'public' ? t('soul.privacy.visibility.public') : t('soul.privacy.visibility.private')}
            />
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};
