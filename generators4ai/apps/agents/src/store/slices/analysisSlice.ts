/**
 * Analysis Slice
 * Manages code analysis workflow and results
 */

import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { AIService, SupabaseService } from '@generators4ai/services';
import type { Analysis, Repository } from '@generators4ai/types';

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
  'analysis/start',
  async ({ repository, userId, codeContent }: { repository: Repository; userId: string; codeContent: string }, { dispatch }) => {
    // Create initial analysis record
    const analysis = await supabaseService.saveAnalysis({
      userId,
      type: 'agents',
      status: 'processing',
      inputData: {
        repositoryId: repository.id,
        repositoryName: repository.fullName,
      },
    });

    dispatch(updateProgress({ stage: 'Analyzing code patterns...', percentage: 30 }));

    // Perform AI analysis
    const result = await aiService.analyzeCode(codeContent, repository.language || 'Unknown');

    dispatch(updateProgress({ stage: 'Generating documentation...', percentage: 70 }));

    // Generate markdown content
    const markdownContent = aiService.generateAgentsMarkdown(result, repository);

    dispatch(updateProgress({ stage: 'Saving results...', percentage: 90 }));

    // Upload to storage
    const fileUrl = await supabaseService.uploadFile(
      userId,
      `agents-${repository.name}-${Date.now()}.md`,
      markdownContent
    );

    // Update analysis with results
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
  'analysis/fetchHistory',
  async (userId: string) => {
    return await supabaseService.getAnalysisHistory(userId, 'agents');
  }
);

export const deleteAnalysis = createAsyncThunk(
  'analysis/delete',
  async (analysisId: string) => {
    await supabaseService.deleteAnalysis(analysisId);
    return analysisId;
  }
);

const analysisSlice = createSlice({
  name: 'analysis',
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
      // Start analysis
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
      // Fetch history
      .addCase(fetchAnalysisHistory.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchAnalysisHistory.fulfilled, (state, action) => {
        state.analysisHistory = action.payload;
        state.loading = false;
      })
      .addCase(fetchAnalysisHistory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch history';
      })
      // Delete analysis
      .addCase(deleteAnalysis.fulfilled, (state, action) => {
        state.analysisHistory = state.analysisHistory.filter(
          (analysis) => analysis.id !== action.payload
        );
      });
  },
});

export const { updateProgress, clearCurrentAnalysis, clearError } = analysisSlice.actions;
export default analysisSlice.reducer;
