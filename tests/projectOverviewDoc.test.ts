import { describe, expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';

const projectDoc = readFileSync(new URL('../PROJECT.md', import.meta.url), 'utf8').trim();

describe('PROJECT.md root project overview', () => {
  test('contains a title and a single overview paragraph', () => {
    const blocks = projectDoc
      .split(/\r?\n\s*\r?\n/)
      .map((block) => block.trim())
      .filter(Boolean);

    expect(blocks).toHaveLength(2);
    expect(blocks[0]).toBe('# CLI Proxy API Management Center');
    expect(blocks[1].startsWith('#')).toBe(false);
    expect(blocks[1]).not.toMatch(/^[-*+]\s/m);
    expect(blocks[1].length).toBeGreaterThan(80);
  });

  test('accurately summarizes the project scope, stack, and deployment', () => {
    const paragraph = projectDoc.split(/\r?\n\s*\r?\n/)[1];

    expect(paragraph).toContain('React');
    expect(paragraph).toContain('TypeScript');
    expect(paragraph).toContain('Vite');
    expect(paragraph).toContain('/v8/management');
    expect(paragraph).toContain('management.html');
    expect(paragraph).toMatch(/providers/i);
    expect(paragraph).toMatch(/auth files/i);
    expect(paragraph).toMatch(/quotas/i);
    expect(paragraph).toMatch(/logs/i);
  });
});
