/**
 * Supabase Service
 * Handles database and storage operations with Supabase
 */

import { createClient, SupabaseClient } from '@supabase/supabase-js';
import type { Analysis, AnalysisType, AnalysisStatus } from '@generators4ai/types';

export class SupabaseService {
  private supabase: SupabaseClient;

  constructor(supabaseUrl: string, supabaseKey: string) {
    this.supabase = createClient(supabaseUrl, supabaseKey);
  }

  /**
   * Save analysis to database
   */
  async saveAnalysis(analysis: Omit<Analysis, 'id' | 'createdAt'>): Promise<Analysis> {
    const { data, error } = await this.supabase
      .from('analyses')
      .insert({
        user_id: analysis.userId,
        type: analysis.type,
        status: analysis.status,
        input_data: analysis.inputData,
        output_content: analysis.outputContent,
        file_url: analysis.fileUrl,
        error: analysis.error,
        completed_at: analysis.completedAt?.toISOString(),
      })
      .select()
      .single();

    if (error) {
      throw new Error(`Failed to save analysis: ${error.message}`);
    }

    return this.mapDatabaseRowToAnalysis(data);
  }

  /**
   * Update analysis
   */
  async updateAnalysis(
    analysisId: string,
    updates: Partial<Omit<Analysis, 'id' | 'userId' | 'createdAt'>>
  ): Promise<Analysis> {
    const { data, error } = await this.supabase
      .from('analyses')
      .update({
        status: updates.status,
        output_content: updates.outputContent,
        file_url: updates.fileUrl,
        error: updates.error,
        completed_at: updates.completedAt?.toISOString(),
      })
      .eq('id', analysisId)
      .select()
      .single();

    if (error) {
      throw new Error(`Failed to update analysis: ${error.message}`);
    }

    return this.mapDatabaseRowToAnalysis(data);
  }

  /**
   * Get analysis by ID
   */
  async getAnalysis(analysisId: string): Promise<Analysis | null> {
    const { data, error } = await this.supabase
      .from('analyses')
      .select('*')
      .eq('id', analysisId)
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        return null; // Not found
      }
      throw new Error(`Failed to get analysis: ${error.message}`);
    }

    return this.mapDatabaseRowToAnalysis(data);
  }

  /**
   * Get analysis history for user
   */
  async getAnalysisHistory(
    userId: string,
    type?: AnalysisType,
    limit = 50
  ): Promise<Analysis[]> {
    let query = this.supabase
      .from('analyses')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(limit);

    if (type) {
      query = query.eq('type', type);
    }

    const { data, error } = await query;

    if (error) {
      throw new Error(`Failed to get analysis history: ${error.message}`);
    }

    return (data || []).map(this.mapDatabaseRowToAnalysis);
  }

  /**
   * Delete analysis
   */
  async deleteAnalysis(analysisId: string): Promise<void> {
    const { error } = await this.supabase
      .from('analyses')
      .delete()
      .eq('id', analysisId);

    if (error) {
      throw new Error(`Failed to delete analysis: ${error.message}`);
    }
  }

  /**
   * Upload file to storage
   */
  async uploadFile(
    userId: string,
    fileName: string,
    content: string | Blob,
    bucket = 'analyses-files'
  ): Promise<string> {
    const filePath = `${userId}/${Date.now()}-${fileName}`;
    
    const { data, error } = await this.supabase.storage
      .from(bucket)
      .upload(filePath, content, {
        contentType: typeof content === 'string' ? 'text/markdown' : 'application/octet-stream',
        upsert: false,
      });

    if (error) {
      throw new Error(`Failed to upload file: ${error.message}`);
    }

    // Get public URL
    const { data: urlData } = this.supabase.storage
      .from(bucket)
      .getPublicUrl(filePath);

    return urlData.publicUrl;
  }

  /**
   * Delete file from storage
   */
  async deleteFile(filePath: string, bucket = 'analyses-files'): Promise<void> {
    const { error } = await this.supabase.storage
      .from(bucket)
      .remove([filePath]);

    if (error) {
      throw new Error(`Failed to delete file: ${error.message}`);
    }
  }

  /**
   * Get user profile
   */
  async getUserProfile(userId: string): Promise<{
    id: string;
    email: string;
    full_name?: string;
    avatar_url?: string;
    created_at: Date;
    updated_at: Date;
  } | null> {
    const { data, error } = await this.supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        return null; // Not found
      }
      throw new Error(`Failed to get user profile: ${error.message}`);
    }

    return {
      ...data,
      created_at: new Date(data.created_at),
      updated_at: new Date(data.updated_at),
    };
  }

  /**
   * Update user profile
   */
  async updateUserProfile(
    userId: string,
    updates: {
      full_name?: string;
      avatar_url?: string;
    }
  ): Promise<void> {
    const { error } = await this.supabase
      .from('profiles')
      .update({
        full_name: updates.full_name,
        avatar_url: updates.avatar_url,
        updated_at: new Date().toISOString(),
      })
      .eq('id', userId);

    if (error) {
      throw new Error(`Failed to update user profile: ${error.message}`);
    }
  }

  /**
   * Get analysis statistics for user
   */
  async getAnalysisStats(userId: string): Promise<{
    total: number;
    byType: Record<AnalysisType, number>;
    byStatus: Record<AnalysisStatus, number>;
  }> {
    const { data, error } = await this.supabase
      .from('analyses')
      .select('type, status')
      .eq('user_id', userId);

    if (error) {
      throw new Error(`Failed to get analysis stats: ${error.message}`);
    }

    const total = data.length;
    const byType: Record<AnalysisType, number> = {
      agents: 0,
      soul: 0,
    };
    const byStatus: Record<AnalysisStatus, number> = {
      pending: 0,
      processing: 0,
      completed: 0,
      failed: 0,
    };

    data.forEach((analysis) => {
      byType[analysis.type as AnalysisType]++;
      byStatus[analysis.status as AnalysisStatus]++;
    });

    return { total, byType, byStatus };
  }

  /**
   * Send email via Edge Function
   */
  async sendEmail(
    to: string,
    subject: string,
    content: string,
    attachmentUrl?: string
  ): Promise<void> {
    const { data, error } = await this.supabase.functions.invoke('send-email', {
      body: {
        to,
        subject,
        content,
        attachmentUrl,
      },
    });

    if (error) {
      throw new Error(`Failed to send email: ${error.message}`);
    }

    return data;
  }

  /**
   * Export all user data (GDPR compliance)
   */
  async exportUserData(userId: string): Promise<{
    profile: unknown;
    analyses: Analysis[];
    connectedAccounts: unknown[];
  }> {
    const [profile, analyses, connectedAccounts] = await Promise.all([
      this.getUserProfile(userId),
      this.getAnalysisHistory(userId, undefined, 1000),
      this.getConnectedAccounts(userId),
    ]);

    return {
      profile,
      analyses,
      connectedAccounts,
    };
  }

  /**
   * Delete all user data (GDPR compliance)
   */
  async deleteUserData(userId: string): Promise<void> {
    // Delete in order due to foreign key constraints
    const { error: analysesError } = await this.supabase
      .from('analyses')
      .delete()
      .eq('user_id', userId);

    if (analysesError) {
      throw new Error(`Failed to delete analyses: ${analysesError.message}`);
    }

    const { error: accountsError } = await this.supabase
      .from('connected_accounts')
      .delete()
      .eq('user_id', userId);

    if (accountsError) {
      throw new Error(`Failed to delete connected accounts: ${accountsError.message}`);
    }

    const { error: postsError } = await this.supabase
      .from('social_posts')
      .delete()
      .eq('user_id', userId);

    if (postsError) {
      throw new Error(`Failed to delete social posts: ${postsError.message}`);
    }

    const { error: reposError } = await this.supabase
      .from('repositories')
      .delete()
      .eq('user_id', userId);

    if (reposError) {
      throw new Error(`Failed to delete repositories: ${reposError.message}`);
    }

    const { error: profileError } = await this.supabase
      .from('profiles')
      .delete()
      .eq('id', userId);

    if (profileError) {
      throw new Error(`Failed to delete profile: ${profileError.message}`);
    }
  }

  /**
   * Get connected accounts (helper method)
   */
  private async getConnectedAccounts(userId: string): Promise<unknown[]> {
    const { data, error } = await this.supabase
      .from('connected_accounts')
      .select('*')
      .eq('user_id', userId);

    if (error) {
      console.error('Error fetching connected accounts:', error);
      return [];
    }

    return data || [];
  }

  /**
   * Map database row to Analysis type
   */
  private mapDatabaseRowToAnalysis(row: {
    id: string;
    user_id: string;
    type: string;
    status: string;
    input_data: unknown;
    output_content: string | null;
    file_url: string | null;
    error: string | null;
    created_at: string;
    completed_at: string | null;
  }): Analysis {
    return {
      id: row.id,
      userId: row.user_id,
      type: row.type as AnalysisType,
      status: row.status as AnalysisStatus,
      progress: [], // Progress updates are not stored in DB
      inputData: row.input_data as Record<string, unknown>,
      outputContent: row.output_content || undefined,
      fileUrl: row.file_url || undefined,
      error: row.error || undefined,
      createdAt: new Date(row.created_at),
      completedAt: row.completed_at ? new Date(row.completed_at) : undefined,
    };
  }
}
