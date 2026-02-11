/**
 * Repository types for code analysis
 */

export type RepositoryVisibility = 'public' | 'private';
export type CodeLanguage = 'typescript' | 'javascript' | 'python' | 'java' | 'go' | 'rust' | 'ruby' | 'php' | 'csharp' | 'cpp' | 'other';

export interface Repository {
  id: string;
  name: string;
  fullName: string;
  description?: string;
  language: string;
  stars: number;
  forks: number;
  updatedAt: Date;
  url: string;
  private: boolean;
  defaultBranch: string;
  owner: {
    login: string;
    avatarUrl: string;
  };
}

export interface FileNode {
  path: string;
  type: 'file' | 'directory';
  size?: number;
  sha?: string;
}

export interface FileTree {
  root: string;
  files: FileNode[];
  totalSize: number;
  fileCount: number;
}

export interface CodeFile {
  path: string;
  content: string;
  language: CodeLanguage;
  size: number;
  lines: number;
}

export interface CodePattern {
  type: string;
  description: string;
  examples: string[];
  frequency: number;
}

export interface CodeAnalysis {
  repositoryId: string;
  repositoryName: string;
  techStack: string[];
  frameworks: string[];
  architecturePatterns: CodePattern[];
  codingStandards: CodePattern[];
  namingConventions: CodePattern[];
  documentationStyle: string;
  testingPractices: string[];
  dependencies: Record<string, string>;
  bestPractices: string[];
  analyzedAt: Date;
}
