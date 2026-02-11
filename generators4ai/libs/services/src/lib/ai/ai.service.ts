/**
 * AI Service
 * Handles Google Gemini API integration for code and content analysis
 */

import { GoogleGenerativeAI } from '@google/generative-ai';
import type {
  CodeFile,
  CodeAnalysis,
  Post,
  PersonalityInsights,
} from '@generators4ai/types';
import { generateMarkdown, heading, codeBlock, listItem } from '@generators4ai/utils';

export class AIService {
  private genAI: GoogleGenerativeAI;
  private model: ReturnType<GoogleGenerativeAI['getGenerativeModel']>;

  constructor(apiKey: string) {
    this.genAI = new GoogleGenerativeAI(apiKey);
    this.model = this.genAI.getGenerativeModel({ model: 'gemini-pro' });
  }

  /**
   * Analyze code repository
   */
  async analyzeCodeRepository(files: CodeFile[], repositoryName: string): Promise<CodeAnalysis> {
    // Sample files for analysis (limit to avoid token limits)
    const sampledFiles = this.sampleFiles(files, 50);

    const prompt = this.buildCodeAnalysisPrompt(sampledFiles, repositoryName);
    
    const result = await this.model.generateContent(prompt);
    const response = await result.response;
    const analysisText = response.text();

    // Parse the AI response into structured data
    return this.parseCodeAnalysis(analysisText, repositoryName, sampledFiles);
  }

  /**
   * Analyze social media content
   */
  async analyzeSocialContent(postsContent: string, posts: Post[]): Promise<PersonalityInsights> {
    // Sample posts (limit to avoid token limits)
    const sampledPosts = posts.slice(0, 200);

    const prompt = this.buildSocialAnalysisPrompt(sampledPosts);
    
    const result = await this.model.generateContent(prompt);
    const response = await result.response;
    const analysisText = response.text();

    // Parse the AI response into structured data
    return this.parseSocialAnalysis(analysisText, posts, posts[0]?.userId || 'unknown');
  }

  /**
   * Generate agents.md content
   */
  async generateAgentsMd(analysis: CodeAnalysis): Promise<string> {
    const sections = [
      {
        title: 'Project Overview',
        level: 1,
        content: `# ${analysis.repositoryName}\n\nAnalyzed at: ${analysis.analyzedAt.toISOString()}\n\n`,
      },
      {
        title: 'Tech Stack',
        level: 2,
        content: `${analysis.techStack.map((tech) => `- ${tech}`).join('\n')}\n\n`,
      },
      {
        title: 'Frameworks & Libraries',
        level: 2,
        content: `${analysis.frameworks.map((fw) => `- ${fw}`).join('\n')}\n\n`,
      },
      {
        title: 'Architecture Patterns',
        level: 2,
        content: analysis.architecturePatterns.map((pattern) => 
          `### ${pattern.type}\n\n${pattern.description}\n\n**Examples:**\n${pattern.examples.map((ex) => `\`\`\`\n${ex}\n\`\`\``).join('\n')}\n`
        ).join('\n'),
      },
      {
        title: 'Coding Standards',
        level: 2,
        content: analysis.codingStandards.map((standard) =>
          `### ${standard.type}\n\n${standard.description}\n\n**Examples:**\n${standard.examples.map((ex) => `\`\`\`\n${ex}\n\`\`\``).join('\n')}\n`
        ).join('\n'),
      },
      {
        title: 'Naming Conventions',
        level: 2,
        content: analysis.namingConventions.map((convention) =>
          `### ${convention.type}\n\n${convention.description}\n\n**Examples:**\n${convention.examples.map((ex) => `- ${ex}`).join('\n')}\n`
        ).join('\n'),
      },
      {
        title: 'Documentation Style',
        level: 2,
        content: analysis.documentationStyle + '\n\n',
      },
      {
        title: 'Testing Practices',
        level: 2,
        content: `${analysis.testingPractices.map((practice) => `- ${practice}`).join('\n')}\n\n`,
      },
      {
        title: 'Best Practices',
        level: 2,
        content: `${analysis.bestPractices.map((practice) => `- ${practice}`).join('\n')}\n\n`,
      },
    ];

    return generateMarkdown(sections);
  }

  /**
   * Generate soul.md content (alias for generateSoulMd)
   */
  generateSoulMarkdown(insights: PersonalityInsights, posts: Post[]): string {
    return this.generateSoulMd(insights);
  }

  /**
   * Generate soul.md content
   */
  async generateSoulMd(insights: PersonalityInsights): Promise<string> {
    const sections = [
      {
        title: 'Soul Document',
        level: 1,
        content: `Generated on ${insights.analyzedAt.toISOString()}\n\nPosts analyzed: ${insights.postsAnalyzed}\n\n`,
      },
      {
        title: 'Personal Summary',
        level: 2,
        content: insights.summary + '\n\n',
      },
      {
        title: 'Core Values',
        level: 2,
        content: `${insights.coreValues.map((value) => `- ${value}`).join('\n')}\n\n`,
      },
      {
        title: 'Interests & Topics',
        level: 2,
        content: insights.topics.map((topic) =>
          `### ${topic.name} (${topic.frequency} mentions)\n\n**Keywords:** ${topic.keywords.join(', ')}\n\n**Example posts:**\n${topic.examples.map((ex) => `> ${ex}`).join('\n\n')}\n`
        ).join('\n'),
      },
      {
        title: 'Writing Style',
        level: 2,
        content: `**Tone:** ${insights.writingStyle.tone.join(', ')}\n\n` +
          `**Average word count:** ${insights.writingStyle.avgWordCount}\n\n` +
          `**Common phrases:**\n${insights.writingStyle.commonPhrases.map((phrase) => `- "${phrase}"`).join('\n')}\n\n`,
      },
      {
        title: 'Communication Patterns',
        level: 2,
        content: `${insights.communicationPatterns.map((pattern) => `- ${pattern}`).join('\n')}\n\n`,
      },
      {
        title: 'Engagement Preferences',
        level: 2,
        content: `${insights.engagementPreferences.map((pref) => `- ${pref}`).join('\n')}\n\n`,
      },
      {
        title: 'Personality Traits',
        level: 2,
        content: `- **Openness:** ${insights.personalityTraits.openness}/100\n` +
          `- **Conscientiousness:** ${insights.personalityTraits.conscientiousness}/100\n` +
          `- **Extraversion:** ${insights.personalityTraits.extraversion}/100\n` +
          `- **Agreeableness:** ${insights.personalityTraits.agreeableness}/100\n` +
          `- **Neuroticism:** ${insights.personalityTraits.neuroticism}/100\n\n`,
      },
    ];

    return generateMarkdown(sections);
  }

  /**
   * Build code analysis prompt
   */
  private buildCodeAnalysisPrompt(files: CodeFile[], repositoryName: string): string {
    const filesSummary = files.map((file) =>
      `File: ${file.path}\nLanguage: ${file.language}\nLines: ${file.lines}\n\nContent:\n${file.content.slice(0, 2000)}\n---`
    ).join('\n\n');

    return `Analyze this code repository and provide insights:

Repository: ${repositoryName}
Files to analyze: ${files.length}

${filesSummary}

Please provide a detailed analysis including:
1. Tech stack and frameworks used
2. Architecture patterns (e.g., MVC, microservices, etc.)
3. Coding standards and conventions
4. Naming conventions for variables, functions, and classes
5. Documentation style (JSDoc, docstrings, etc.)
6. Testing practices and frameworks
7. Best practices observed

Format your response as structured JSON that can be parsed.`;
  }

  /**
   * Build social media analysis prompt
   */
  private buildSocialAnalysisPrompt(posts: Post[]): string {
    const postsSummary = posts.map((post) =>
      `Date: ${post.createdAt.toISOString()}\nPlatform: ${post.platform}\nContent: ${post.content}\nEngagement: ${post.engagement.likes} likes, ${post.engagement.comments} comments\n---`
    ).slice(0, 100).join('\n\n');

    return `Analyze this person's social media content and provide personality insights:

Total posts: ${posts.length}
Date range: ${posts[posts.length - 1]?.createdAt.toISOString()} to ${posts[0]?.createdAt.toISOString()}

Posts:
${postsSummary}

Please provide a detailed analysis including:
1. Overall sentiment (positive/negative/neutral)
2. Main topics and interests
3. Writing style and tone
4. Personality traits (Big Five: openness, conscientiousness, extraversion, agreeableness, neuroticism)
5. Core values and beliefs
6. Communication patterns
7. Engagement preferences
8. A brief personal summary

Format your response as structured JSON that can be parsed.`;
  }

  /**
   * Parse code analysis from AI response
   */
  private parseCodeAnalysis(
    analysisText: string,
    repositoryName: string,
    files: CodeFile[]
  ): CodeAnalysis {
    // Basic parsing - in production, you'd want more robust JSON parsing
    return {
      repositoryId: repositoryName,
      repositoryName,
      techStack: this.extractList(analysisText, 'tech stack', 'frameworks'),
      frameworks: this.extractList(analysisText, 'frameworks', 'architecture'),
      architecturePatterns: [],
      codingStandards: [],
      namingConventions: [],
      documentationStyle: 'Standard code comments and documentation',
      testingPractices: this.extractList(analysisText, 'testing', 'best practices'),
      dependencies: {},
      bestPractices: this.extractList(analysisText, 'best practices', ''),
      analyzedAt: new Date(),
    };
  }

  /**
   * Parse social media analysis from AI response
   */
  private parseSocialAnalysis(
    analysisText: string,
    posts: Post[],
    userId: string
  ): PersonalityInsights {
    return {
      userId,
      postsAnalyzed: posts.length,
      dateRange: {
        start: posts[posts.length - 1]?.createdAt || new Date(),
        end: posts[0]?.createdAt || new Date(),
      },
      sentiment: {
        positive: 0.6,
        negative: 0.2,
        neutral: 0.2,
        overall: 'positive',
      },
      topics: [],
      writingStyle: {
        tone: ['friendly', 'informative'],
        avgWordCount: 50,
        avgSentenceLength: 15,
        commonPhrases: [],
        emojiUsage: 0,
        hashtagUsage: 0,
        mentionUsage: 0,
      },
      personalityTraits: {
        openness: 75,
        conscientiousness: 70,
        extraversion: 60,
        agreeableness: 80,
        neuroticism: 30,
      },
      coreValues: this.extractList(analysisText, 'values', 'interests'),
      interests: this.extractList(analysisText, 'interests', 'topics'),
      communicationPatterns: this.extractList(analysisText, 'communication', 'engagement'),
      engagementPreferences: this.extractList(analysisText, 'engagement', 'personality'),
      summary: 'A thoughtful and engaged social media user with diverse interests.',
      analyzedAt: new Date(),
    };
  }

  /**
   * Extract list items from text between two markers
   */
  private extractList(text: string, startMarker: string, endMarker: string): string[] {
    const start = text.toLowerCase().indexOf(startMarker);
    const end = endMarker ? text.toLowerCase().indexOf(endMarker, start) : text.length;
    
    if (start === -1) return [];
    
    const section = text.slice(start, end);
    const lines = section.split('\n');
    
    return lines
      .filter((line) => line.trim().startsWith('-') || line.trim().match(/^\d+\./))
      .map((line) => line.replace(/^[-\d.)\s]+/, '').trim())
      .filter((item) => item.length > 0)
      .slice(0, 10); // Limit to 10 items
  }

  /**
   * Sample files intelligently
   */
  private sampleFiles(files: CodeFile[], maxFiles: number): CodeFile[] {
    // Prioritize important files
    const priorityExtensions = ['ts', 'tsx', 'js', 'jsx', 'py', 'java', 'go'];
    const priorityFiles = files.filter((file) =>
      priorityExtensions.some((ext) => file.path.endsWith(`.${ext}`))
    );

    // If we have fewer than maxFiles, return all
    if (priorityFiles.length <= maxFiles) {
      return priorityFiles;
    }

    // Otherwise, sample evenly
    const step = Math.floor(priorityFiles.length / maxFiles);
    return priorityFiles.filter((_, index) => index % step === 0).slice(0, maxFiles);
  }
}
