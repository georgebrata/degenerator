/**
 * Analysis Slice for Soul App
 * Manages personality analysis workflow and results
 */

import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { AIService, SupabaseService } from '@generators4ai/services';
import type { Analysis, Post } from '@generators4ai/types';

interface AnalysisState {
  currentAnalysis: Analysis | null;
  analysisHistory: Analysis[];
  loading: boolean;
  error: string | null;
  progress: {
    stage: string;
    percentage: number;
  };
}

const initialState: AnalysisState = {
  currentAnalysis: null,
  analysisHistory: [],
  loading: false,
  error: null,
  progress: {
    stage: '',
    percentage: 0,
  },
};

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
const geminiApiKey = import.meta.env.VITE_GEMINI_API_KEY;

const aiService = new AIService(geminiApiKey);
const supabaseService = new SupabaseService(supabaseUrl, supabaseKey);

export const startAnalysis = createAsyncThunk(
  'soul/startAnalysis',
  async ({ posts, userId }: { posts: Post[]; userId: string }, { dispatch }) => {
    const analysis = await supabaseService.saveAnalysis({
      userId,
      type: 'soul',
      status: 'processing',
      inputData: {
        postsCount: posts.length,
        platforms: Array.from(new Set(posts.map((p) => p.platform))),
      },
    });

    dispatch(updateProgress({ stage: 'Analyzing personality...', percentage: 30 }));

    const postsContent = posts.map((p) => p.content).join('\n\n');
    const result = await aiService.analyzeSocialContent(postsContent, posts);

    dispatch(updateProgress({ stage: 'Generating insights...', percentage: 70 }));

    const markdownContent = aiService.generateSoulMarkdown(result, posts);

    dispatch(updateProgress({ stage: 'Saving results...', percentage: 90 }));

    const fileUrl = await supabaseService.uploadFile(
      userId,
      `soul-${Date.now()}.md`,
      markdownContent
    );

    const updatedAnalysis = await supabaseService.updateAnalysis(analysis.id, {
      status: 'completed',
      outputContent: markdownContent,
      fileUrl,
      completedAt: new Date(),
    });

    return updatedAnalysis;
  }
);

export const fetchAnalysisHistory = createAsyncThunk(
  'soul/fetchHistory',
  async (userId: string) => {
    return await supabaseService.getAnalysisHistory(userId, 'soul');
  }
);

export const deleteAnalysis = createAsyncThunk(
  'soul/delete',
  async (analysisId: string) => {
    await supabaseService.deleteAnalysis(analysisId);
    return analysisId;
  }
);

const analysisSlice = createSlice({
  name: 'soul/analysis',
  initialState,
  reducers: {
    updateProgress: (state, action: PayloadAction<{ stage: string; percentage: number }>) => {
      state.progress = action.payload;
    },
    clearCurrentAnalysis: (state) => {
      state.currentAnalysis = null;
      state.progress = { stage: '', percentage: 0 };
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(startAnalysis.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.progress = { stage: 'Initializing...', percentage: 0 };
      })
      .addCase(startAnalysis.fulfilled, (state, action) => {
        state.currentAnalysis = action.payload;
        state.loading = false;
        state.progress = { stage: 'Complete', percentage: 100 };
      })
      .addCase(startAnalysis.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Analysis failed';
        state.progress = { stage: '', percentage: 0 };
      })
      .addCase(fetchAnalysisHistory.fulfilled, (state, action) => {
        state.analysisHistory = action.payload;
      })
      .addCase(deleteAnalysis.fulfilled, (state, action) => {
        state.analysisHistory = state.analysisHistory.filter((a) => a.id !== action.payload);
      });
  },
});

export const { updateProgress, clearCurrentAnalysis, clearError } = analysisSlice.actions;
export default analysisSlice.reducer;
