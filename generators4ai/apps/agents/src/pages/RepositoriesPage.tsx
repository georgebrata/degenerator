/**
 * RepositoriesPage
 * Repository selection and browsing
 */

import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Typography, Grid } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { SearchBar, Spinner, Alert, Select, RepositoryCard, EmptyState } from '@generators4ai/ui';
import { useAppSelector } from '../hooks/useAppSelector';
import { useAppDispatch } from '../hooks/useAppDispatch';
import { fetchRepositories, selectRepository, setLanguageFilter, setSearchQuery } from '../store/slices/repositorySlice';
import type { Repository } from '@generators4ai/types';
import CodeIcon from '@mui/icons-material/Code';

export const RepositoriesPage = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { t } = useTranslation();
  const { user } = useAppSelector((state) => state.auth);
  const { repositories, loading, error, filters } = useAppSelector((state) => state.repository);
  const [platform, setPlatform] = useState<'github' | 'gitlab'>('github');

  useEffect(() => {
    if (user) {
      // Get access token from user metadata or session
      const accessToken = user.user_metadata?.provider_token || '';
      dispatch(fetchRepositories({ platform, userId: user.id, accessToken }));
    }
  }, [user, platform, dispatch]);

  const handleRepositorySelect = (repository: Repository) => {
    dispatch(selectRepository(repository));
    navigate('/analysis');
  };

  const filteredRepositories = repositories.filter((repo) => {
    const matchesLanguage = !filters.language || repo.language === filters.language;
    const matchesSearch = !filters.searchQuery || 
      repo.name.toLowerCase().includes(filters.searchQuery.toLowerCase()) ||
      repo.description?.toLowerCase().includes(filters.searchQuery.toLowerCase());
    return matchesLanguage && matchesSearch;
  });

  const languages = Array.from(new Set(repositories.map((r) => r.language).filter(Boolean)));

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        {t('agents.repositories.title')}
      </Typography>

      {/* Filters */}
      <Box mb={4}>
        <Grid container spacing={2}>
          <Grid item xs={12} md={6}>
            <SearchBar
              placeholder={t('agents.repositories.search')}
              value={filters.searchQuery}
              onChange={(e) => dispatch(setSearchQuery(e.target.value))}
              onClear={() => dispatch(setSearchQuery(''))}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <Select
              label={t('agents.repositories.filter.language')}
              value={filters.language}
              onChange={(e) => dispatch(setLanguageFilter(e.target.value as string))}
              options={[
                { value: '', label: t('agents.repositories.filter.all') },
                ...languages.map((lang) => ({ value: lang, label: lang })),
              ]}
            />
          </Grid>
        </Grid>
      </Box>

      {/* Repository List */}
      {loading ? (
        <Spinner center />
      ) : error ? (
        <Alert severity="error">{error}</Alert>
      ) : filteredRepositories.length > 0 ? (
        <Grid container spacing={3}>
          {filteredRepositories.map((repository) => (
            <Grid item xs={12} md={6} lg={4} key={repository.id}>
              <RepositoryCard
                repository={repository}
                onClick={handleRepositorySelect}
              />
            </Grid>
          ))}
        </Grid>
      ) : (
        <EmptyState
          icon={<CodeIcon sx={{ fontSize: 64 }} />}
          title={t('agents.repositories.empty')}
          description="Try adjusting your filters"
        />
      )}
    </Box>
  );
};
