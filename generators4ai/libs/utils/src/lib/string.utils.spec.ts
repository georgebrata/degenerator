import { describe, it, expect } from 'vitest';
import { truncate, slugify, capitalize } from './string.utils';

describe('string.utils', () => {
  describe('truncate', () => {
    it('should truncate long strings', () => {
      const text = 'This is a very long string that needs to be truncated';
      const result = truncate(text, 20);
      expect(result).toBe('This is a very lo...');
      expect(result.length).toBeLessThanOrEqual(23); // 20 + '...'
    });

    it('should not truncate short strings', () => {
      const text = 'Short text';
      const result = truncate(text, 20);
      expect(result).toBe('Short text');
    });

    it('should handle empty strings', () => {
      const result = truncate('', 10);
      expect(result).toBe('');
    });
  });

  describe('slugify', () => {
    it('should convert text to slug format', () => {
      const text = 'Hello World! This is a Test';
      const result = slugify(text);
      expect(result).toBe('hello-world-this-is-a-test');
    });

    it('should remove special characters', () => {
      const text = 'Test@#$%^&*()String';
      const result = slugify(text);
      expect(result).toMatch(/^[a-z0-9-]+$/);
    });

    it('should handle empty strings', () => {
      const result = slugify('');
      expect(result).toBe('');
    });
  });

  describe('capitalize', () => {
    it('should capitalize first letter', () => {
      const text = 'hello world';
      const result = capitalize(text);
      expect(result).toBe('Hello world');
    });

    it('should handle single character', () => {
      const result = capitalize('a');
      expect(result).toBe('A');
    });

    it('should handle empty strings', () => {
      const result = capitalize('');
      expect(result).toBe('');
    });
  });
});
