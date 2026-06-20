import { formatDate, formatDateDistance, daysBetween } from 'src/libs/date';

describe('formatDate', () => {
  it('returns empty string for null', () => {
    expect(formatDate(null)).toBe('');
  });

  it('returns empty string for undefined', () => {
    expect(formatDate(undefined)).toBe('');
  });

  it('returns empty string for empty string', () => {
    expect(formatDate('')).toBe('');
  });

  it('formats a valid date string with default format', () => {
    const result = formatDate('2024-01-15');
    expect(result).toMatch(/15\/01\/2024/);
  });

  it('formats a Date object', () => {
    const date = new Date(2024, 0, 15, 10, 30);
    const result = formatDate(date);
    expect(result).toMatch(/15\/01\/2024/);
  });

  it('formats with custom format string', () => {
    const result = formatDate('2024-06-15', 'yyyy-MM-dd');
    expect(result).toBe('2024-06-15');
  });
});

describe('formatDateDistance', () => {
  it('returns empty string for undefined', () => {
    expect(formatDateDistance(undefined)).toBe('');
  });

  it('returns empty string for empty string', () => {
    expect(formatDateDistance('')).toBe('');
  });

  it('returns a relative time string for a valid date', () => {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const result = formatDateDistance(yesterday.toISOString());
    expect(result).toContain('ago');
  });
});

describe('daysBetween', () => {
  it('returns 0 for today', () => {
    const today = new Date().toISOString();
    expect(daysBetween(today)).toBe(0);
  });

  it('returns positive number for past dates', () => {
    const pastDate = new Date();
    pastDate.setDate(pastDate.getDate() - 5);
    expect(daysBetween(pastDate.toISOString())).toBe(5);
  });

  it('returns negative number for future dates', () => {
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + 3);
    expect(daysBetween(futureDate.toISOString())).toBe(-3);
  });
});
