import { describe, it, expect } from 'vitest';
import { formatDate, getRelativeTime, getDaysAgo } from './date.utils';

describe('date.utils', () => {
  describe('formatDate', () => {
    it('should format date with default format', () => {
      const date = new Date('2024-01-15T10:30:00Z');
      const result = formatDate(date);
      expect(result).toBe('Jan 15, 2024');
    });

    it('should format date with custom format', () => {
      const date = new Date('2024-01-15T10:30:00Z');
      const result = formatDate(date, 'yyyy-MM-dd');
      expect(result).toMatch(/2024-01-15/);
    });

    it('should handle invalid dates gracefully', () => {
      const result = formatDate(new Date('invalid'));
      expect(result).toBe('Invalid Date');
    });
  });

  describe('getRelativeTime', () => {
    it('should return "just now" for recent dates', () => {
      const date = new Date();
      const result = getRelativeTime(date);
      expect(result).toBe('just now');
    });

    it('should return relative time for past dates', () => {
      const date = new Date(Date.now() - 2 * 60 * 60 * 1000); // 2 hours ago
      const result = getRelativeTime(date);
      expect(result).toContain('hour');
    });
  });

  describe('getDaysAgo', () => {
    it('should calculate days difference correctly', () => {
      const date = new Date(Date.now() - 5 * 24 * 60 * 60 * 1000); // 5 days ago
      const result = getDaysAgo(date);
      expect(result).toBe(5);
    });

    it('should return 0 for today', () => {
      const date = new Date();
      const result = getDaysAgo(date);
      expect(result).toBe(0);
    });
  });
});
