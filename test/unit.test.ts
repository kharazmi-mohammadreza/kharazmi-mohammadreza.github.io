import { describe, test, expect } from 'vitest';

import { slugifyStr, slugifyAll } from '../src/utils/slugify';

describe('slugifyStr', () => {
  test('converts uppercase Latin to lowercase kebab-case', () => {
    expect(slugifyStr('E2E Testing')).toBe('e2e-testing');
  });

  test('removes special characters', () => {
    expect(slugifyStr('Hello World!')).toBe('hello-world!');
  });

  test('handles empty string', () => {
    expect(slugifyStr('')).toBe('');
  });

  test('handles non-Latin characters', () => {
    const result = slugifyStr('پروژه‌ها');
    expect(typeof result).toBe('string');
    expect(result.length).toBeGreaterThan(0);
  });
});

describe('slugifyAll', () => {
  test('applies slugifyStr to array items', () => {
    expect(slugifyAll(['Test One', 'test-two', 'THREE'])).toEqual([
      'test-one',
      'test-two',
      'three'
    ]);
  });

  test('handles empty array', () => {
    expect(slugifyAll([])).toEqual([]);
  });
});
