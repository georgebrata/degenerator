/**
 * Analysis types for generated documents
 */

export type AnalysisType = 'agents' | 'soul';
export type AnalysisStatus = 'pending' | 'processing' | 'completed' | 'failed';

export interface AnalysisProgress {
  stage: string;
  progress: number; // 0-100
  message: string;
  timestamp: Date;
}

export interface Analysis {
  id: string;
  userId: string;
  type: AnalysisType;
  status: AnalysisStatus;
  progress: AnalysisProgress[];
  inputData: Record<string, unknown>;
  outputContent?: string;
  fileUrl?: string;
  error?: string;
  createdAt: Date;
  completedAt?: Date;
}

export interface AgentsAnalysisInput {
  repositoryId: string;
  repositoryName: string;
  branch?: string;
}

export interface SoulAnalysisInput {
  platforms: string[];
  dateRange: {
    start: Date;
    end: Date;
  };
}
