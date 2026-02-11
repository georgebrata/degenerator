/**
 * Repository Slice
 * Manages repository selection and browsing
 */

import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { RepositoryService } from '@generators4ai/services';
import type { Repository } from '@generators4ai/types';

interface RepositoryState {
  repositories: Repository[];
  selectedRepository: Repository | null;
  loading: boolean;
  error: string | null;
  filters: {
    language: string;
    searchQuery: string;
  };
}

const initialState: RepositoryState = {
  repositories: [],
  selectedRepository: null,
  loading: false,
  error: null,
  filters: {
    language: '',
    searchQuery: '',
  },
};

export const fetchRepositories = createAsyncThunk(
  'repository/fetchRepositories',
  async ({ platform, userId, accessToken }: { platform: 'github' | 'gitlab'; userId: string; accessToken: string }) => {
    const service = new RepositoryService(accessToken);
    if (platform === 'github') {
      return await service.fetchGitHubRepos(userId);
    } else {
      return await service.fetchGitLabRepos(userId);
    }
  }
);

const repositorySlice = createSlice({
  name: 'repository',
  initialState,
  reducers: {
    selectRepository: (state, action: PayloadAction<Repository>) => {
      state.selectedRepository = action.payload;
    },
    clearSelectedRepository: (state) => {
      state.selectedRepository = null;
    },
    setLanguageFilter: (state, action: PayloadAction<string>) => {
      state.filters.language = action.payload;
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.filters.searchQuery = action.payload;
    },
    clearFilters: (state) => {
      state.filters = { language: '', searchQuery: '' };
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchRepositories.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchRepositories.fulfilled, (state, action) => {
        state.repositories = action.payload;
        state.loading = false;
      })
      .addCase(fetchRepositories.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch repositories';
      });
  },
});

export const {
  selectRepository,
  clearSelectedRepository,
  setLanguageFilter,
  setSearchQuery,
  clearFilters,
} = repositorySlice.actions;

export default repositorySlice.reducer;
