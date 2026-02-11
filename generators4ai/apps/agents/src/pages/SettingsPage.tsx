/**
 * SettingsPage
 * User settings and preferences
 */

import { useState } from 'react';
import { Box, Typography, Grid, Switch, FormControlLabel } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { Button, Card, Alert } from '@generators4ai/ui';
import { useAppSelector } from '../hooks/useAppSelector';

export const SettingsPage = () => {
  const { t } = useTranslation();
  const { user } = useAppSelector((state) => state.auth);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleSaveSettings = () => {
    // TODO: Implement settings save
    setSuccessMessage('Settings saved successfully!');
    setTimeout(() => setSuccessMessage(null), 3000);
  };

  const handleExportData = () => {
    // TODO: Implement data export
    alert('Data export feature coming soon!');
  };

  const handleDeleteAccount = () => {
    if (confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
      // TODO: Implement account deletion
      alert('Account deletion feature coming soon!');
    }
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        {t('agents.settings.title')}
      </Typography>

      {successMessage && (
        <Alert severity="success" sx={{ mb: 3 }}>
          {successMessage}
        </Alert>
      )}

      <Grid container spacing={3}>
        {/* Email Notifications */}
        <Grid item xs={12} md={6}>
          <Card sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              {t('agents.settings.email.title')}
            </Typography>
            <Typography variant="body2" color="text.secondary" mb={2}>
              {t('agents.settings.email.description')}
            </Typography>
            <FormControlLabel
              control={
                <Switch
                  checked={emailNotifications}
                  onChange={(e) => setEmailNotifications(e.target.checked)}
                />
              }
              label={emailNotifications ? t('agents.settings.email.enabled') : t('agents.settings.email.disabled')}
            />
            <Box mt={2}>
              <Button variant="primary" onClick={handleSaveSettings}>
                {t('common.actions.save')}
              </Button>
            </Box>
          </Card>
        </Grid>

        {/* Data Management */}
        <Grid item xs={12} md={6}>
          <Card sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              {t('agents.settings.data.title')}
            </Typography>
            <Box display="flex" flexDirection="column" gap={2}>
              <Button variant="outlined" onClick={handleExportData}>
                {t('agents.settings.data.export')}
              </Button>
              <Button variant="outlined" color="error" onClick={handleDeleteAccount}>
                {t('agents.settings.data.delete')}
              </Button>
            </Box>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};
