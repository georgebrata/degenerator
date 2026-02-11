/**
 * Authentication Service
 * Handles OAuth flows and user authentication with Supabase
 */

import { createClient, SupabaseClient, User as SupabaseUser, Session } from '@supabase/supabase-js';
import type { User, ConnectedAccount, Platform } from '@generators4ai/types';

export class AuthService {
  private supabase: SupabaseClient;

  constructor(supabaseUrl: string, supabaseKey: string) {
    this.supabase = createClient(supabaseUrl, supabaseKey);
  }

  /**
   * Sign in with GitHub OAuth
   */
  async signInWithGitHub(redirectTo?: string): Promise<{ url: string }> {
    const { data, error } = await this.supabase.auth.signInWithOAuth({
      provider: 'github',
      options: {
        redirectTo: redirectTo || `${window.location.origin}/auth/callback`,
        scopes: 'read:user repo',
      },
    });

    if (error) {
      throw new Error(`GitHub authentication failed: ${error.message}`);
    }

    if (!data.url) {
      throw new Error('No OAuth URL returned');
    }

    return { url: data.url };
  }

  /**
   * Sign in with GitLab OAuth
   */
  async signInWithGitLab(redirectTo?: string): Promise<{ url: string }> {
    const { data, error } = await this.supabase.auth.signInWithOAuth({
      provider: 'gitlab',
      options: {
        redirectTo: redirectTo || `${window.location.origin}/auth/callback`,
        scopes: 'read_api read_user read_repository',
      },
    });

    if (error) {
      throw new Error(`GitLab authentication failed: ${error.message}`);
    }

    if (!data.url) {
      throw new Error('No OAuth URL returned');
    }

    return { url: data.url };
  }

  /**
   * Sign in with Twitter OAuth
   */
  async signInWithTwitter(redirectTo?: string): Promise<{ url: string }> {
    const { data, error } = await this.supabase.auth.signInWithOAuth({
      provider: 'twitter',
      options: {
        redirectTo: redirectTo || `${window.location.origin}/auth/callback`,
      },
    });

    if (error) {
      throw new Error(`Twitter authentication failed: ${error.message}`);
    }

    if (!data.url) {
      throw new Error('No OAuth URL returned');
    }

    return { url: data.url };
  }

  /**
   * Sign in with LinkedIn OAuth
   */
  async signInWithLinkedIn(redirectTo?: string): Promise<{ url: string }> {
    const { data, error } = await this.supabase.auth.signInWithOAuth({
      provider: 'linkedin',
      options: {
        redirectTo: redirectTo || `${window.location.origin}/auth/callback`,
        scopes: 'r_liteprofile r_emailaddress',
      },
    });

    if (error) {
      throw new Error(`LinkedIn authentication failed: ${error.message}`);
    }

    if (!data.url) {
      throw new Error('No OAuth URL returned');
    }

    return { url: data.url };
  }

  /**
   * Sign in with Facebook/Instagram OAuth
   */
  async signInWithFacebook(redirectTo?: string): Promise<{ url: string }> {
    const { data, error } = await this.supabase.auth.signInWithOAuth({
      provider: 'facebook',
      options: {
        redirectTo: redirectTo || `${window.location.origin}/auth/callback`,
        scopes: 'email public_profile instagram_basic',
      },
    });

    if (error) {
      throw new Error(`Facebook authentication failed: ${error.message}`);
    }

    if (!data.url) {
      throw new Error('No OAuth URL returned');
    }

    return { url: data.url };
  }

  /**
   * Sign out current user
   */
  async signOut(): Promise<void> {
    const { error } = await this.supabase.auth.signOut();
    if (error) {
      throw new Error(`Sign out failed: ${error.message}`);
    }
  }

  /**
   * Get current user
   */
  async getCurrentUser(): Promise<User | null> {
    const { data: { user }, error } = await this.supabase.auth.getUser();

    if (error || !user) {
      return null;
    }

    return this.mapSupabaseUserToUser(user);
  }

  /**
   * Get current session
   */
  async getSession(): Promise<Session | null> {
    const { data: { session }, error } = await this.supabase.auth.getSession();

    if (error || !session) {
      return null;
    }

    return session;
  }

  /**
   * Refresh session
   */
  async refreshSession(): Promise<Session> {
    const { data, error } = await this.supabase.auth.refreshSession();

    if (error || !data.session) {
      throw new Error(`Session refresh failed: ${error?.message || 'Unknown error'}`);
    }

    return data.session;
  }

  /**
   * Handle OAuth callback
   */
  async handleOAuthCallback(url: string): Promise<User> {
    const { data, error } = await this.supabase.auth.exchangeCodeForSession(
      new URL(url).searchParams.get('code') || ''
    );

    if (error || !data.session) {
      throw new Error(`OAuth callback failed: ${error?.message || 'No session'}`);
    }

    // Get connected accounts for this user
    const connectedAccounts = await this.getConnectedAccounts(data.session.user.id);

    return {
      ...this.mapSupabaseUserToUser(data.session.user),
      connectedAccounts,
    };
  }

  /**
   * Get connected accounts for a user
   */
  async getConnectedAccounts(userId: string): Promise<ConnectedAccount[]> {
    const { data, error } = await this.supabase
      .from('connected_accounts')
      .select('*')
      .eq('user_id', userId);

    if (error) {
      console.error('Error fetching connected accounts:', error);
      return [];
    }

    return (data || []).map((account) => ({
      platform: account.platform as Platform,
      userId: account.platform_user_id,
      username: account.username || '',
      accessToken: account.access_token,
      refreshToken: account.refresh_token,
      expiresAt: account.expires_at ? new Date(account.expires_at) : undefined,
    }));
  }

  /**
   * Save connected account
   */
  async saveConnectedAccount(
    userId: string,
    account: Omit<ConnectedAccount, 'userId'>
  ): Promise<void> {
    const { error } = await this.supabase.from('connected_accounts').upsert({
      user_id: userId,
      platform: account.platform,
      platform_user_id: account.userId,
      username: account.username,
      access_token: account.accessToken,
      refresh_token: account.refreshToken,
      expires_at: account.expiresAt?.toISOString(),
    });

    if (error) {
      throw new Error(`Failed to save connected account: ${error.message}`);
    }
  }

  /**
   * Disconnect account
   */
  async disconnectAccount(userId: string, platform: Platform): Promise<void> {
    const { error } = await this.supabase
      .from('connected_accounts')
      .delete()
      .eq('user_id', userId)
      .eq('platform', platform);

    if (error) {
      throw new Error(`Failed to disconnect account: ${error.message}`);
    }
  }

  /**
   * Listen to auth state changes
   */
  onAuthStateChange(callback: (user: User | null) => void): () => void {
    const { data } = this.supabase.auth.onAuthStateChange(async (event, session) => {
      if (event === 'SIGNED_IN' && session) {
        const user = await this.getCurrentUser();
        callback(user);
      } else if (event === 'SIGNED_OUT') {
        callback(null);
      }
    });

    return () => {
      data.subscription.unsubscribe();
    };
  }

  /**
   * Map Supabase user to application User type
   */
  private mapSupabaseUserToUser(supabaseUser: SupabaseUser): User {
    return {
      id: supabaseUser.id,
      email: supabaseUser.email || '',
      name: supabaseUser.user_metadata?.full_name || supabaseUser.user_metadata?.name,
      avatar: supabaseUser.user_metadata?.avatar_url,
      connectedAccounts: [],
      createdAt: new Date(supabaseUser.created_at),
      updatedAt: new Date(supabaseUser.updated_at || supabaseUser.created_at),
    };
  }
}
