/**
 * Markdown utility functions
 */

/**
 * Escapes markdown special characters
 */
export const escapeMarkdown = (text: string): string => {
  const specialChars = /([\\`*_{}[\]()#+\-.!])/g;
  return text.replace(specialChars, '\\$1');
};

/**
 * Generates a markdown heading
 */
export const heading = (level: number, text: string): string => {
  return `${'#'.repeat(Math.min(Math.max(level, 1), 6))} ${text}\n\n`;
};

/**
 * Generates a markdown list item
 */
export const listItem = (text: string, ordered = false, indent = 0): string => {
  const prefix = '  '.repeat(indent) + (ordered ? '1. ' : '- ');
  return `${prefix}${text}\n`;
};

/**
 * Generates a markdown code block
 */
export const codeBlock = (code: string, language = ''): string => {
  return `\`\`\`${language}\n${code}\n\`\`\`\n\n`;
};

/**
 * Generates a markdown link
 */
export const link = (text: string, url: string): string => {
  return `[${text}](${url})`;
};

/**
 * Generates a markdown image
 */
export const image = (alt: string, url: string, title?: string): string => {
  return title ? `![${alt}](${url} "${title}")` : `![${alt}](${url})`;
};

/**
 * Generates a markdown table
 */
export const table = (headers: string[], rows: string[][]): string => {
  const headerRow = `| ${headers.join(' | ')} |\n`;
  const separator = `| ${headers.map(() => '---').join(' | ')} |\n`;
  const dataRows = rows.map((row) => `| ${row.join(' | ')} |\n`).join('');
  return `${headerRow}${separator}${dataRows}\n`;
};

/**
 * Generates a markdown blockquote
 */
export const blockquote = (text: string): string => {
  return `> ${text.split('\n').join('\n> ')}\n\n`;
};

/**
 * Generates a markdown horizontal rule
 */
export const horizontalRule = (): string => {
  return '---\n\n';
};

/**
 * Strips markdown syntax from text
 */
export const stripMarkdown = (markdown: string): string => {
  return markdown
    .replace(/#{1,6}\s/g, '') // Remove headings
    .replace(/\*\*(.+?)\*\*/g, '$1') // Remove bold
    .replace(/\*(.+?)\*/g, '$1') // Remove italic
    .replace(/\[(.+?)\]\(.+?\)/g, '$1') // Remove links
    .replace(/`(.+?)`/g, '$1') // Remove inline code
    .replace(/```[\s\S]*?```/g, '') // Remove code blocks
    .replace(/^>\s/gm, '') // Remove blockquotes
    .replace(/^[-*+]\s/gm, '') // Remove list markers
    .trim();
};

interface MarkdownSection {
  title: string;
  content: string;
  level: number;
}

/**
 * Generates a complete markdown document from sections
 */
export const generateMarkdown = (sections: MarkdownSection[]): string => {
  return sections
    .map((section) => {
      return `${heading(section.level, section.title)}${section.content}`;
    })
    .join('\n');
};
