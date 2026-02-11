/**
 * Social media types for content analysis
 */

import { Platform } from './user.types';

export interface Post {
  id: string;
  platform: Platform;
  content: string;
  createdAt: Date;
  authorId: string;
  authorUsername: string;
  engagement: PostEngagement;
  mediaUrls?: string[];
  hashtags?: string[];
  mentions?: string[];
  url: string;
}

export interface PostEngagement {
  likes: number;
  comments: number;
  shares: number;
  views?: number;
}

export interface SentimentScore {
  positive: number;
  negative: number;
  neutral: number;
  overall: 'positive' | 'negative' | 'neutral';
}

export interface TopicCategory {
  name: string;
  frequency: number;
  keywords: string[];
  examples: string[];
}

export interface WritingStyle {
  tone: string[];
  avgWordCount: number;
  avgSentenceLength: number;
  commonPhrases: string[];
  emojiUsage: number;
  hashtagUsage: number;
  mentionUsage: number;
}

export interface PersonalityTraits {
  openness: number;
  conscientiousness: number;
  extraversion: number;
  agreeableness: number;
  neuroticism: number;
}

export interface PersonalityInsights {
  userId: string;
  postsAnalyzed: number;
  dateRange: {
    start: Date;
    end: Date;
  };
  sentiment: SentimentScore;
  topics: TopicCategory[];
  writingStyle: WritingStyle;
  personalityTraits: PersonalityTraits;
  coreValues: string[];
  interests: string[];
  communicationPatterns: string[];
  engagementPreferences: string[];
  summary: string;
  analyzedAt: Date;
}
