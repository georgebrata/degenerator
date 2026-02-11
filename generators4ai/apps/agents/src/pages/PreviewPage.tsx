/**
 * PreviewPage
 * Preview and edit agents.md with export options
 */

import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Box, Typography, Tabs, Tab, Stack } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { Button, Input, Alert, MarkdownPreview, Spinner } from '@generators4ai/ui';
import { useAppSelector } from '../hooks/useAppSelector';
import { SupabaseService } from '@generators4ai/services';
import DownloadIcon from '@mui/icons-material/Download';
import EmailIcon from '@mui/icons-material/Email';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import SaveIcon from '@mui/icons-material/Save';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
const supabaseService = new SupabaseService(supabaseUrl, supabaseKey);

export const PreviewPage = () => {
  const { analysisId } = useParams<{ analysisId: string }>();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { user } = useAppSelector((state) => state.auth);
  const [analysis, setAnalysis] = useState<any>(null);
  const [content, setContent] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'edit' | 'preview'>('preview');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  useEffect(() => {
    const loadAnalysis = async () => {
      if (!analysisId) return;

      try {
        const data = await supabaseService.getAnalysis(analysisId);
        if (data) {
          setAnalysis(data);
          setContent(data.outputContent || '');
        }
      } catch (err) {
        setError('Failed to load analysis');
      } finally {
        setLoading(false);
      }
    };

    loadAnalysis();
  }, [analysisId]);

  const handleDownload = () => {
    const blob = new Blob([content], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'agents.md';
    a.click();
    URL.revokeObjectURL(url);
    setSuccessMessage(t('agents.preview.saved'));
    setTimeout(() => setSuccessMessage(null), 3000);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content);
      setSuccessMessage('Copied to clipboard!');
      setTimeout(() => setSuccessMessage(null), 3000);
    } catch (err) {
      setError('Failed to copy');
    }
  };

  const handleSave = async () => {
    if (!analysisId || !user) return;

    setSaving(true);
    try {
      await supabaseService.updateAnalysis(analysisId, {
        outputContent: content,
      });
      setSuccessMessage(t('agents.preview.saved'));
      setTimeout(() => setSuccessMessage(null), 3000);
    } catch (err) {
      setError('Failed to save');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <Spinner center />;
  }

  if (!analysis) {
    return (
      <Box>
        <Alert severity="error">Analysis not found</Alert>
        <Button onClick={() => navigate('/')} sx={{ mt: 2 }}>
          Back to Dashboard
        </Button>
      </Box>
    );
  }

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4">
          {t('agents.preview.title')}
        </Typography>
        <Stack direction="row" spacing={2}>
          <Button
            variant="outlined"
            startIcon={<ContentCopyIcon />}
            onClick={handleCopy}
          >
            {t('agents.preview.export.copy')}
          </Button>
          <Button
            variant="outlined"
            startIcon={<DownloadIcon />}
            onClick={handleDownload}
          >
            {t('agents.preview.export.download')}
          </Button>
          <Button
            variant="primary"
            startIcon={<SaveIcon />}
            onClick={handleSave}
            loading={saving}
          >
            {t('agents.preview.export.save')}
          </Button>
        </Stack>
      </Box>

      {successMessage && (
        <Alert severity="success" sx={{ mb: 2 }}>
          {successMessage}
        </Alert>
      )}

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <Tabs value={activeTab} onChange={(_, v) => setActiveTab(v)} sx={{ mb: 2 }}>
        <Tab label={t('agents.preview.tabs.preview')} value="preview" />
        <Tab label={t('agents.preview.tabs.edit')} value="edit" />
      </Tabs>

      {activeTab === 'edit' ? (
        <Input
          multiline
          rows={20}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          fullWidth
        />
      ) : (
        <MarkdownPreview content={content} />
      )}
    </Box>
  );
};
