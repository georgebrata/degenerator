/**
 * Accounts Slice
 * Manages connected social media accounts
 */

import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { SocialMediaService } from '@generators4ai/services';
import type { Post, Platform } from '@generators4ai/types';

interface ConnectedAccount {
  platform: Platform;
  connected: boolean;
  lastSync?: Date;
  postsCount?: number;
}

interface AccountsState {
  connectedAccounts: ConnectedAccount[];
  posts: Post[];
  loading: boolean;
  error: string | null;
}

const initialState: AccountsState = {
  connectedAccounts: [
    { platform: 'twitter', connected: false },
    { platform: 'linkedin', connected: false },
    { platform: 'instagram', connected: false },
  ],
  posts: [],
  loading: false,
  error: null,
};

export const fetchPosts = createAsyncThunk(
  'accounts/fetchPosts',
  async ({ platform, userId, accessToken }: { platform: Platform; userId: string; accessToken: string }) => {
    const service = new SocialMediaService(accessToken);
    
    switch (platform) {
      case 'twitter':
        return await service.fetchTwitterPosts(userId);
      case 'linkedin':
        return await service.fetchLinkedInPosts(userId);
      case 'instagram':
        return await service.fetchInstagramPosts(userId);
      default:
        return [];
    }
  }
);

const accountsSlice = createSlice({
  name: 'accounts',
  initialState,
  reducers: {
    connectAccount: (state, action: PayloadAction<{ platform: Platform; postsCount: number }>) => {
      const account = state.connectedAccounts.find((a) => a.platform === action.payload.platform);
      if (account) {
        account.connected = true;
        account.lastSync = new Date();
        account.postsCount = action.payload.postsCount;
      }
    },
    disconnectAccount: (state, action: PayloadAction<Platform>) => {
      const account = state.connectedAccounts.find((a) => a.platform === action.payload);
      if (account) {
        account.connected = false;
        account.lastSync = undefined;
        account.postsCount = undefined;
      }
      state.posts = state.posts.filter((p) => p.platform !== action.payload);
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.posts = [...state.posts.filter((p) => p.platform !== action.meta.arg.platform), ...action.payload];
        state.loading = false;
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch posts';
      });
  },
});

export const { connectAccount, disconnectAccount, clearError } = accountsSlice.actions;
export default accountsSlice.reducer;
