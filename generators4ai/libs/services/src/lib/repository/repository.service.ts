/**
 * Repository Service
 * Handles GitHub and GitLab API integration for repository operations
 */

import type {
  Repository,
  FileTree,
  CodeFile,
  FileNode,
  CodeLanguage,
} from '@generators4ai/types';
import { retryRequest, withTimeout } from '@generators4ai/utils';

interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  html_url: string;
  private: boolean;
  default_branch: string;
  owner: {
    login: string;
    avatar_url: string;
  };
}

interface GitLabRepo {
  id: number;
  name: string;
  path_with_namespace: string;
  description: string | null;
  star_count: number;
  forks_count: number;
  last_activity_at: string;
  web_url: string;
  visibility: string;
  default_branch: string;
  namespace: {
    name: string;
    avatar_url: string;
  };
}

export class RepositoryService {
  private githubToken?: string;
  private gitlabToken?: string;
  private readonly githubApiUrl = 'https://api.github.com';
  private readonly gitlabApiUrl = 'https://gitlab.com/api/v4';

  constructor(tokens?: { github?: string; gitlab?: string }) {
    this.githubToken = tokens?.github;
    this.gitlabToken = tokens?.gitlab;
  }

  /**
   * Set GitHub access token
   */
  setGitHubToken(token: string): void {
    this.githubToken = token;
  }

  /**
   * Set GitLab access token
   */
  setGitLabToken(token: string): void {
    this.gitlabToken = token;
  }

  /**
   * Fetch user's GitHub repositories
   */
  async fetchGitHubRepos(): Promise<Repository[]> {
    if (!this.githubToken) {
      throw new Error('GitHub token not set');
    }

    const url = `${this.githubApiUrl}/user/repos?per_page=100&sort=updated&affiliation=owner,collaborator`;
    
    const response = await this.makeGitHubRequest<GitHubRepo[]>(url);
    return response.map(this.mapGitHubRepoToRepository);
  }

  /**
   * Fetch user's GitLab repositories
   */
  async fetchGitLabRepos(): Promise<Repository[]> {
    if (!this.gitlabToken) {
      throw new Error('GitLab token not set');
    }

    const url = `${this.gitlabApiUrl}/projects?membership=true&per_page=100&order_by=last_activity_at`;
    
    const response = await this.makeGitLabRequest<GitLabRepo[]>(url);
    return response.map(this.mapGitLabRepoToRepository);
  }

  /**
   * Get repository contents (file tree)
   */
  async getRepositoryContents(
    platform: 'github' | 'gitlab',
    repoFullName: string,
    branch?: string
  ): Promise<FileTree> {
    if (platform === 'github') {
      return this.getGitHubRepositoryContents(repoFullName, branch);
    } else {
      return this.getGitLabRepositoryContents(repoFullName, branch);
    }
  }

  /**
   * Get file content
   */
  async getFileContent(
    platform: 'github' | 'gitlab',
    repoFullName: string,
    path: string,
    branch?: string
  ): Promise<CodeFile> {
    if (platform === 'github') {
      return this.getGitHubFileContent(repoFullName, path, branch);
    } else {
      return this.getGitLabFileContent(repoFullName, path, branch);
    }
  }

  /**
   * Get GitHub repository contents
   */
  private async getGitHubRepositoryContents(
    repoFullName: string,
    branch = 'main'
  ): Promise<FileTree> {
    if (!this.githubToken) {
      throw new Error('GitHub token not set');
    }

    const url = `${this.githubApiUrl}/repos/${repoFullName}/git/trees/${branch}?recursive=1`;
    const response = await this.makeGitHubRequest<{ tree: Array<{ path: string; type: string; size?: number; sha: string }> }>(url);

    const files: FileNode[] = response.tree
      .filter((item) => item.type === 'blob') // Only files, not directories
      .map((item) => ({
        path: item.path,
        type: 'file' as const,
        size: item.size,
        sha: item.sha,
      }));

    const totalSize = files.reduce((sum, file) => sum + (file.size || 0), 0);

    return {
      root: repoFullName,
      files,
      totalSize,
      fileCount: files.length,
    };
  }

  /**
   * Get GitLab repository contents
   */
  private async getGitLabRepositoryContents(
    repoFullName: string,
    branch = 'main'
  ): Promise<FileTree> {
    if (!this.gitlabToken) {
      throw new Error('GitLab token not set');
    }

    const projectId = encodeURIComponent(repoFullName);
    const url = `${this.gitlabApiUrl}/projects/${projectId}/repository/tree?recursive=true&ref=${branch}&per_page=100`;
    
    const response = await this.makeGitLabRequest<Array<{ path: string; type: string; name: string }>>(url);

    const files: FileNode[] = response
      .filter((item) => item.type === 'blob')
      .map((item) => ({
        path: item.path,
        type: 'file' as const,
      }));

    return {
      root: repoFullName,
      files,
      totalSize: 0, // GitLab doesn't provide size in tree API
      fileCount: files.length,
    };
  }

  /**
   * Get GitHub file content
   */
  private async getGitHubFileContent(
    repoFullName: string,
    path: string,
    branch = 'main'
  ): Promise<CodeFile> {
    if (!this.githubToken) {
      throw new Error('GitHub token not set');
    }

    const url = `${this.githubApiUrl}/repos/${repoFullName}/contents/${path}?ref=${branch}`;
    const response = await this.makeGitHubRequest<{ content: string; size: number; encoding: string }>(url);

    const content = response.encoding === 'base64' 
      ? atob(response.content.replace(/\n/g, ''))
      : response.content;

    return {
      path,
      content,
      language: this.detectLanguage(path),
      size: response.size,
      lines: content.split('\n').length,
    };
  }

  /**
   * Get GitLab file content
   */
  private async getGitLabFileContent(
    repoFullName: string,
    path: string,
    branch = 'main'
  ): Promise<CodeFile> {
    if (!this.gitlabToken) {
      throw new Error('GitLab token not set');
    }

    const projectId = encodeURIComponent(repoFullName);
    const filePath = encodeURIComponent(path);
    const url = `${this.gitlabApiUrl}/projects/${projectId}/repository/files/${filePath}/raw?ref=${branch}`;
    
    const content = await this.makeGitLabRequest<string>(url);

    return {
      path,
      content,
      language: this.detectLanguage(path),
      size: content.length,
      lines: content.split('\n').length,
    };
  }

  /**
   * Make GitHub API request with retry and timeout
   */
  private async makeGitHubRequest<T>(url: string): Promise<T> {
    const headers = {
      Authorization: `Bearer ${this.githubToken}`,
      Accept: 'application/vnd.github.v3+json',
    };

    return retryRequest(async () => {
      const response = await withTimeout(
        fetch(url, { headers }),
        30000 // 30 second timeout
      );

      if (!response.ok) {
        const error = await response.text();
        throw new Error(`GitHub API error: ${response.status} - ${error}`);
      }

      return response.json();
    }, 3);
  }

  /**
   * Make GitLab API request with retry and timeout
   */
  private async makeGitLabRequest<T>(url: string): Promise<T> {
    const headers = {
      Authorization: `Bearer ${this.gitlabToken}`,
    };

    return retryRequest(async () => {
      const response = await withTimeout(
        fetch(url, { headers }),
        30000 // 30 second timeout
      );

      if (!response.ok) {
        const error = await response.text();
        throw new Error(`GitLab API error: ${response.status} - ${error}`);
      }

      // GitLab raw file endpoint returns plain text
      const contentType = response.headers.get('content-type');
      if (contentType?.includes('application/json')) {
        return response.json();
      }
      return response.text() as unknown as T;
    }, 3);
  }

  /**
   * Detect programming language from file extension
   */
  private detectLanguage(path: string): CodeLanguage {
    const ext = path.split('.').pop()?.toLowerCase();
    
    const languageMap: Record<string, CodeLanguage> = {
      ts: 'typescript',
      tsx: 'typescript',
      js: 'javascript',
      jsx: 'javascript',
      py: 'python',
      java: 'java',
      go: 'go',
      rs: 'rust',
      rb: 'ruby',
      php: 'php',
      cs: 'csharp',
      cpp: 'cpp',
      cc: 'cpp',
      cxx: 'cpp',
      c: 'cpp',
      h: 'cpp',
      hpp: 'cpp',
    };

    return languageMap[ext || ''] || 'other';
  }

  /**
   * Map GitHub repository to common Repository type
   */
  private mapGitHubRepoToRepository(repo: GitHubRepo): Repository {
    return {
      id: `github-${repo.id}`,
      name: repo.name,
      fullName: repo.full_name,
      description: repo.description || undefined,
      language: repo.language || 'Unknown',
      stars: repo.stargazers_count,
      forks: repo.forks_count,
      updatedAt: new Date(repo.updated_at),
      url: repo.html_url,
      private: repo.private,
      defaultBranch: repo.default_branch,
      owner: {
        login: repo.owner.login,
        avatarUrl: repo.owner.avatar_url,
      },
    };
  }

  /**
   * Map GitLab repository to common Repository type
   */
  private mapGitLabRepoToRepository(repo: GitLabRepo): Repository {
    return {
      id: `gitlab-${repo.id}`,
      name: repo.name,
      fullName: repo.path_with_namespace,
      description: repo.description || undefined,
      language: 'Unknown', // GitLab doesn't provide primary language in list endpoint
      stars: repo.star_count,
      forks: repo.forks_count,
      updatedAt: new Date(repo.last_activity_at),
      url: repo.web_url,
      private: repo.visibility !== 'public',
      defaultBranch: repo.default_branch,
      owner: {
        login: repo.namespace.name,
        avatarUrl: repo.namespace.avatar_url || '',
      },
    };
  }
}
