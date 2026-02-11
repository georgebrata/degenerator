/**
 * HistoryPage
 * Analysis history with actions
 */

import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { DataTable, DataTableColumn, Spinner, Alert, EmptyState } from '@generators4ai/ui';
import { useAppSelector } from '../hooks/useAppSelector';
import { useAppDispatch } from '../hooks/useAppDispatch';
import { fetchAnalysisHistory, deleteAnalysis } from '../store/slices/analysisSlice';
import { StatusBadge } from '@generators4ai/ui';
import type { Analysis } from '@generators4ai/types';
import { formatDate } from '@generators4ai/utils';
import HistoryIcon from '@mui/icons-material/History';
import VisibilityIcon from '@mui/icons-material/Visibility';
import DeleteIcon from '@mui/icons-material/Delete';
import { IconButton } from '@mui/material';

export const HistoryPage = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { t } = useTranslation();
  const { user } = useAppSelector((state) => state.auth);
  const { analysisHistory, loading } = useAppSelector((state) => state.analysis);

  useEffect(() => {
    if (user) {
      dispatch(fetchAnalysisHistory(user.id));
    }
  }, [user, dispatch]);

  const handleView = (analysis: Analysis) => {
    navigate(`/preview/${analysis.id}`);
  };

  const handleDelete = async (analysis: Analysis) => {
    if (confirm('Are you sure you want to delete this analysis?')) {
      await dispatch(deleteAnalysis(analysis.id));
    }
  };

  const columns: DataTableColumn<Analysis>[] = [
    {
      id: 'repository',
      label: t('agents.history.columns.repository'),
      render: (row) => (row.inputData as any)?.repositoryName || 'Unknown',
    },
    {
      id: 'createdAt',
      label: t('agents.history.columns.date'),
      sortable: true,
      render: (row) => formatDate(row.createdAt),
    },
    {
      id: 'status',
      label: t('agents.history.columns.status'),
      render: (row) => (
        <StatusBadge
          status={row.status === 'completed' ? 'success' : row.status === 'failed' ? 'error' : 'pending'}
          label={row.status}
        />
      ),
    },
    {
      id: 'actions',
      label: t('agents.history.columns.actions'),
      align: 'right',
      render: (row) => (
        <Box display="flex" gap={1} justifyContent="flex-end">
          {row.status === 'completed' && (
            <IconButton size="small" onClick={() => handleView(row)} title={t('agents.history.view')}>
              <VisibilityIcon />
            </IconButton>
          )}
          <IconButton size="small" color="error" onClick={() => handleDelete(row)} title={t('agents.history.delete')}>
            <DeleteIcon />
          </IconButton>
        </Box>
      ),
    },
  ];

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        {t('agents.history.title')}
      </Typography>

      {loading ? (
        <Spinner center />
      ) : analysisHistory.length > 0 ? (
        <DataTable
          columns={columns}
          rows={analysisHistory}
          defaultOrderBy="createdAt"
          defaultOrder="desc"
        />
      ) : (
        <EmptyState
          icon={<HistoryIcon sx={{ fontSize: 64 }} />}
          title={t('agents.history.empty')}
          description="Start analyzing repositories to see your history"
        />
      )}
    </Box>
  );
};
