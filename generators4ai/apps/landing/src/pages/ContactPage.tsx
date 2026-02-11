/**
 * Contact Page
 * Contact form and information
 */

import { Box, Container, Typography, Grid } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Layout } from '../components/Layout';
import { Button, Input, Card } from '@generators4ai/ui';
import { FormField } from '@generators4ai/ui';
import EmailIcon from '@mui/icons-material/Email';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import PhoneIcon from '@mui/icons-material/Phone';

const contactSchema = yup.object({
  name: yup.string().required('Name is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
  subject: yup.string().required('Subject is required'),
  message: yup.string().required('Message is required'),
});

type ContactFormData = yup.InferType<typeof contactSchema>;

export const ContactPage = () => {
  const { t } = useTranslation();
  const { control, handleSubmit, formState: { isSubmitting } } = useForm<ContactFormData>({
    resolver: yupResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      subject: '',
      message: '',
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    console.log('Contact form submitted:', data);
    // TODO: Implement contact form submission
    alert(t('landing.contact.successMessage'));
  };

  return (
    <Layout>
      <Container maxWidth="lg" sx={{ py: 12 }}>
        <Typography variant="h2" textAlign="center" mb={2}>
          {t('landing.contact.title')}
        </Typography>
        <Typography variant="h5" textAlign="center" color="text.secondary" mb={8}>
          {t('landing.contact.subtitle')}
        </Typography>

        <Grid container spacing={6}>
          {/* Contact Form */}
          <Grid item xs={12} md={7}>
            <Card sx={{ p: 4 }}>
              <Box component="form" onSubmit={handleSubmit(onSubmit)}>
                <Box mb={3}>
                  <FormField
                    name="name"
                    control={control}
                    type="input"
                    inputProps={{
                      label: t('landing.contact.name'),
                      fullWidth: true,
                    }}
                  />
                </Box>
                <Box mb={3}>
                  <FormField
                    name="email"
                    control={control}
                    type="input"
                    inputProps={{
                      label: t('landing.contact.email'),
                      type: 'email',
                      fullWidth: true,
                    }}
                  />
                </Box>
                <Box mb={3}>
                  <FormField
                    name="subject"
                    control={control}
                    type="input"
                    inputProps={{
                      label: t('landing.contact.subject'),
                      fullWidth: true,
                    }}
                  />
                </Box>
                <Box mb={3}>
                  <FormField
                    name="message"
                    control={control}
                    type="input"
                    inputProps={{
                      label: t('landing.contact.message'),
                      multiline: true,
                      rows: 6,
                      fullWidth: true,
                    }}
                  />
                </Box>
                <Button
                  type="submit"
                  variant="primary"
                  fullWidth
                  loading={isSubmitting}
                >
                  {t('landing.contact.send')}
                </Button>
              </Box>
            </Card>
          </Grid>

          {/* Contact Information */}
          <Grid item xs={12} md={5}>
            <Box>
              <Card sx={{ p: 3, mb: 3 }}>
                <Box display="flex" alignItems="center" mb={2}>
                  <EmailIcon sx={{ mr: 2, color: 'primary.main' }} />
                  <Box>
                    <Typography variant="subtitle2" gutterBottom>
                      {t('landing.contact.emailLabel')}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      contact@generators4ai.com
                    </Typography>
                  </Box>
                </Box>
              </Card>

              <Card sx={{ p: 3, mb: 3 }}>
                <Box display="flex" alignItems="center" mb={2}>
                  <PhoneIcon sx={{ mr: 2, color: 'primary.main' }} />
                  <Box>
                    <Typography variant="subtitle2" gutterBottom>
                      {t('landing.contact.phoneLabel')}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      +1 (555) 123-4567
                    </Typography>
                  </Box>
                </Box>
              </Card>

              <Card sx={{ p: 3 }}>
                <Box display="flex" alignItems="center">
                  <LocationOnIcon sx={{ mr: 2, color: 'primary.main' }} />
                  <Box>
                    <Typography variant="subtitle2" gutterBottom>
                      {t('landing.contact.locationLabel')}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      San Francisco, CA
                    </Typography>
                  </Box>
                </Box>
              </Card>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Layout>
  );
};
