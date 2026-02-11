/**
 * Social Media Service
 * Handles API integration for Twitter, LinkedIn, Instagram, and Facebook
 */

import type { Post, PostEngagement, Platform } from '@generators4ai/types';
import { retryRequest, withTimeout } from '@generators4ai/utils';

export class SocialMediaService {
  private tokens: Map<Platform, string> = new Map();

  constructor(tokens?: Partial<Record<Platform, string>>) {
    if (tokens) {
      Object.entries(tokens).forEach(([platform, token]) => {
        if (token) {
          this.tokens.set(platform as Platform, token);
        }
      });
    }
  }

  /**
   * Set access token for a platform
   */
  setToken(platform: Platform, token: string): void {
    this.tokens.set(platform, token);
  }

  /**
   * Fetch Twitter posts for the last N days
   */
  async fetchTwitterPosts(userId: string, days = 365): Promise<Post[]> {
    const token = this.tokens.get('twitter');
    if (!token) {
      throw new Error('Twitter token not set');
    }

    const startTime = new Date();
    startTime.setDate(startTime.getDate() - days);

    // Twitter API v2 endpoint
    const url = `https://api.twitter.com/2/users/${userId}/tweets?` +
      `max_results=100&` +
      `tweet.fields=created_at,public_metrics,entities&` +
      `start_time=${startTime.toISOString()}`;

    const headers = {
      Authorization: `Bearer ${token}`,
    };

    const response = await this.makeRequest<{
      data: Array<{
        id: string;
        text: string;
        created_at: string;
        public_metrics: {
          like_count: number;
          retweet_count: number;
          reply_count: number;
          impression_count: number;
        };
        entities?: {
          hashtags?: Array<{ tag: string }>;
          mentions?: Array<{ username: string }>;
        };
      }>;
      meta: { next_token?: string };
    }>(url, { headers });

    return response.data.map((tweet) => ({
      id: `twitter-${tweet.id}`,
      platform: 'twitter' as Platform,
      content: tweet.text,
      createdAt: new Date(tweet.created_at),
      authorId: userId,
      authorUsername: '', // Would need separate API call
      engagement: {
        likes: tweet.public_metrics.like_count,
        comments: tweet.public_metrics.reply_count,
        shares: tweet.public_metrics.retweet_count,
        views: tweet.public_metrics.impression_count,
      },
      hashtags: tweet.entities?.hashtags?.map((h) => h.tag),
      mentions: tweet.entities?.mentions?.map((m) => m.username),
      url: `https://twitter.com/i/status/${tweet.id}`,
    }));
  }

  /**
   * Fetch LinkedIn posts for the last N days
   */
  async fetchLinkedInPosts(userId: string, days = 365): Promise<Post[]> {
    const token = this.tokens.get('linkedin');
    if (!token) {
      throw new Error('LinkedIn token not set');
    }

    // LinkedIn API endpoint for user posts
    const url = `https://api.linkedin.com/v2/shares?` +
      `q=owners&owners=urn:li:person:${userId}&` +
      `count=100&` +
      `sortBy=LAST_MODIFIED`;

    const headers = {
      Authorization: `Bearer ${token}`,
      'X-Restli-Protocol-Version': '2.0.0',
    };

    const response = await this.makeRequest<{
      elements: Array<{
        id: string;
        text: { text: string };
        created: { time: number };
        owner: string;
        activity: string;
      }>;
    }>(url, { headers });

    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - days);

    return response.elements
      .filter((post) => new Date(post.created.time) >= cutoffDate)
      .map((post) => ({
        id: `linkedin-${post.id}`,
        platform: 'linkedin' as Platform,
        content: post.text.text,
        createdAt: new Date(post.created.time),
        authorId: userId,
        authorUsername: '', // Would need separate API call
        engagement: {
          likes: 0, // Requires additional API calls
          comments: 0,
          shares: 0,
        },
        url: `https://www.linkedin.com/feed/update/${post.activity}`,
      }));
  }

  /**
   * Fetch Instagram posts for the last N days
   */
  async fetchInstagramPosts(userId: string, days = 365): Promise<Post[]> {
    const token = this.tokens.get('instagram');
    if (!token) {
      throw new Error('Instagram token not set');
    }

    // Instagram Basic Display API
    const url = `https://graph.instagram.com/${userId}/media?` +
      `fields=id,caption,timestamp,media_type,media_url,permalink,like_count,comments_count&` +
      `access_token=${token}`;

    const response = await this.makeRequest<{
      data: Array<{
        id: string;
        caption?: string;
        timestamp: string;
        permalink: string;
        like_count?: number;
        comments_count?: number;
      }>;
      paging?: { next?: string };
    }>(url);

    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - days);

    return response.data
      .filter((post) => new Date(post.timestamp) >= cutoffDate)
      .map((post) => ({
        id: `instagram-${post.id}`,
        platform: 'instagram' as Platform,
        content: post.caption || '',
        createdAt: new Date(post.timestamp),
        authorId: userId,
        authorUsername: '', // Would need separate API call
        engagement: {
          likes: post.like_count || 0,
          comments: post.comments_count || 0,
          shares: 0, // Instagram doesn't provide shares in Basic Display API
        },
        url: post.permalink,
      }));
  }

  /**
   * Fetch Facebook posts for the last N days
   */
  async fetchFacebookPosts(userId: string, days = 365): Promise<Post[]> {
    const token = this.tokens.get('facebook');
    if (!token) {
      throw new Error('Facebook token not set');
    }

    const since = Math.floor(Date.now() / 1000) - days * 24 * 60 * 60;
    
    // Facebook Graph API
    const url = `https://graph.facebook.com/v18.0/${userId}/posts?` +
      `fields=id,message,created_time,permalink_url,reactions.summary(true),comments.summary(true),shares&` +
      `since=${since}&` +
      `access_token=${token}`;

    const response = await this.makeRequest<{
      data: Array<{
        id: string;
        message?: string;
        created_time: string;
        permalink_url: string;
        reactions?: { summary: { total_count: number } };
        comments?: { summary: { total_count: number } };
        shares?: { count: number };
      }>;
      paging?: { next?: string };
    }>(url);

    return response.data.map((post) => ({
      id: `facebook-${post.id}`,
      platform: 'facebook' as Platform,
      content: post.message || '',
      createdAt: new Date(post.created_time),
      authorId: userId,
      authorUsername: '', // Would need separate API call
      engagement: {
        likes: post.reactions?.summary.total_count || 0,
        comments: post.comments?.summary.total_count || 0,
        shares: post.shares?.count || 0,
      },
      url: post.permalink_url,
    }));
  }

  /**
   * Fetch all posts from all connected platforms
   */
  async fetchAllPosts(
    userIds: Partial<Record<Platform, string>>,
    days = 365
  ): Promise<Post[]> {
    const results: Post[] = [];

    const fetchPromises: Promise<Post[]>[] = [];

    if (userIds.twitter && this.tokens.has('twitter')) {
      fetchPromises.push(
        this.fetchTwitterPosts(userIds.twitter, days).catch((err) => {
          console.error('Error fetching Twitter posts:', err);
          return [];
        })
      );
    }

    if (userIds.linkedin && this.tokens.has('linkedin')) {
      fetchPromises.push(
        this.fetchLinkedInPosts(userIds.linkedin, days).catch((err) => {
          console.error('Error fetching LinkedIn posts:', err);
          return [];
        })
      );
    }

    if (userIds.instagram && this.tokens.has('instagram')) {
      fetchPromises.push(
        this.fetchInstagramPosts(userIds.instagram, days).catch((err) => {
          console.error('Error fetching Instagram posts:', err);
          return [];
        })
      );
    }

    if (userIds.facebook && this.tokens.has('facebook')) {
      fetchPromises.push(
        this.fetchFacebookPosts(userIds.facebook, days).catch((err) => {
          console.error('Error fetching Facebook posts:', err);
          return [];
        })
      );
    }

    const allResults = await Promise.all(fetchPromises);
    allResults.forEach((posts) => results.push(...posts));

    // Sort by date, newest first
    return results.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  /**
   * Normalize post from platform-specific format
   */
  normalizePost(rawPost: unknown, platform: Platform): Post {
    // This is a helper method for custom normalization if needed
    // The fetch methods already return normalized Post objects
    return rawPost as Post;
  }

  /**
   * Get engagement stats for multiple posts
   */
  getTotalEngagement(posts: Post[]): PostEngagement {
    return posts.reduce(
      (total, post) => ({
        likes: total.likes + post.engagement.likes,
        comments: total.comments + post.engagement.comments,
        shares: total.shares + post.engagement.shares,
        views: (total.views || 0) + (post.engagement.views || 0),
      }),
      { likes: 0, comments: 0, shares: 0, views: 0 }
    );
  }

  /**
   * Filter posts by date range
   */
  filterPostsByDateRange(posts: Post[], startDate: Date, endDate: Date): Post[] {
    return posts.filter(
      (post) => post.createdAt >= startDate && post.createdAt <= endDate
    );
  }

  /**
   * Group posts by platform
   */
  groupPostsByPlatform(posts: Post[]): Record<Platform, Post[]> {
    return posts.reduce((groups, post) => {
      if (!groups[post.platform]) {
        groups[post.platform] = [];
      }
      groups[post.platform].push(post);
      return groups;
    }, {} as Record<Platform, Post[]>);
  }

  /**
   * Make HTTP request with retry and timeout
   */
  private async makeRequest<T>(
    url: string,
    options?: { headers?: Record<string, string> }
  ): Promise<T> {
    return retryRequest(async () => {
      const response = await withTimeout(
        fetch(url, { headers: options?.headers }),
        30000 // 30 second timeout
      );

      if (!response.ok) {
        const error = await response.text();
        throw new Error(`API error: ${response.status} - ${error}`);
      }

      return response.json();
    }, 3);
  }
}
