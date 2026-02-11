/**
 * Auth Slice
 * Manages authentication state
 */

import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { AuthService } from '@generators4ai/services';
import type { User } from '@supabase/supabase-js';

interface AuthState {
  user: User | null;
  loading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  user: null,
  loading: true,
  error: null,
};

const authService = new AuthService();

export const initializeAuth = createAsyncThunk(
  'auth/initialize',
  async () => {
    const user = await authService.getCurrentUser();
    return user;
  }
);

export const signInWithGitHub = createAsyncThunk(
  'auth/signInGitHub',
  async () => {
    const user = await authService.signInWithGitHub();
    return user;
  }
);

export const signInWithGitLab = createAsyncThunk(
  'auth/signInGitLab',
  async () => {
    const user = await authService.signInWithGitLab();
    return user;
  }
);

export const signOut = createAsyncThunk(
  'auth/signOut',
  async () => {
    await authService.signOut();
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<User | null>) => {
      state.user = action.payload;
      state.loading = false;
      state.error = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Initialize
      .addCase(initializeAuth.pending, (state) => {
        state.loading = true;
      })
      .addCase(initializeAuth.fulfilled, (state, action) => {
        state.user = action.payload;
        state.loading = false;
        state.error = null;
      })
      .addCase(initializeAuth.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to initialize auth';
      })
      // Sign in GitHub
      .addCase(signInWithGitHub.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(signInWithGitHub.fulfilled, (state, action) => {
        state.user = action.payload;
        state.loading = false;
      })
      .addCase(signInWithGitHub.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to sign in';
      })
      // Sign in GitLab
      .addCase(signInWithGitLab.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(signInWithGitLab.fulfilled, (state, action) => {
        state.user = action.payload;
        state.loading = false;
      })
      .addCase(signInWithGitLab.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to sign in';
      })
      // Sign out
      .addCase(signOut.fulfilled, (state) => {
        state.user = null;
        state.loading = false;
        state.error = null;
      });
  },
});

export const { setUser, clearError } = authSlice.actions;
export default authSlice.reducer;
