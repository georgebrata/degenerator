/**
 * User types for authentication and user management
 */

export type Platform = 'github' | 'gitlab' | 'twitter' | 'linkedin' | 'instagram' | 'facebook';

export interface ConnectedAccount {
  platform: Platform;
  userId: string;
  username: string;
  accessToken: string;
  refreshToken?: string;
  expiresAt?: Date;
}

export interface User {
  id: string;
  email: string;
  name?: string;
  avatar?: string;
  connectedAccounts: ConnectedAccount[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Session {
  accessToken: string;
  refreshToken: string;
  expiresAt: Date;
  user: User;
}
