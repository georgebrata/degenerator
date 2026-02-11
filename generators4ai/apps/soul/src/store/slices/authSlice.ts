/**
 * Auth Slice for Soul App
 * Manages authentication state with social media platforms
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

export const initializeAuth = createAsyncThunk('auth/initialize', async () => {
  const user = await authService.getCurrentUser();
  return user;
});

export const signInWithTwitter = createAsyncThunk('auth/signInTwitter', async () => {
  const user = await authService.signInWithTwitter();
  return user;
});

export const signInWithLinkedIn = createAsyncThunk('auth/signInLinkedIn', async () => {
  const user = await authService.signInWithLinkedIn();
  return user;
});

export const signInWithInstagram = createAsyncThunk('auth/signInInstagram', async () => {
  const user = await authService.signInWithInstagram();
  return user;
});

export const signOut = createAsyncThunk('auth/signOut', async () => {
  await authService.signOut();
});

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
      .addCase(initializeAuth.pending, (state) => {
        state.loading = true;
      })
      .addCase(initializeAuth.fulfilled, (state, action) => {
        state.user = action.payload;
        state.loading = false;
      })
      .addCase(initializeAuth.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to initialize auth';
      })
      .addCase(signInWithTwitter.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(signInWithTwitter.fulfilled, (state, action) => {
        state.user = action.payload;
        state.loading = false;
      })
      .addCase(signInWithTwitter.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to sign in';
      })
      .addCase(signInWithLinkedIn.fulfilled, (state, action) => {
        state.user = action.payload;
        state.loading = false;
      })
      .addCase(signInWithInstagram.fulfilled, (state, action) => {
        state.user = action.payload;
        state.loading = false;
      })
      .addCase(signOut.fulfilled, (state) => {
        state.user = null;
        state.loading = false;
      });
  },
});

export const { setUser, clearError } = authSlice.actions;
export default authSlice.reducer;
