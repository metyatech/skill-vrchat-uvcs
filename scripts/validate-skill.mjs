import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseDocument } from 'yaml';

export function validateSkill(text) {
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  if (!match) return ['SKILL.md must start with a YAML frontmatter block.'];

  const document = parseDocument(match[1], { uniqueKeys: true });
  if (document.errors.length) {
    return document.errors.map((error) => `Invalid YAML frontmatter: ${error.message}`);
  }

  const frontmatter = document.toJS();
  if (!frontmatter || typeof frontmatter !== 'object' || Array.isArray(frontmatter)) {
    return ['Frontmatter must be a mapping.'];
  }

  const errors = [];
  const keys = Object.keys(frontmatter).sort();
  if (keys.join(',') !== 'description,name') {
    errors.push('Frontmatter keys must be exactly name and description.');
  }
  if (frontmatter.name !== 'vrchat-uvcs') {
    errors.push('name must be vrchat-uvcs.');
  }
  if (typeof frontmatter.name !== 'string' || !/^[a-z0-9-]{1,64}$/.test(frontmatter.name)) {
    errors.push('name must be lowercase alphanumeric with hyphens and at most 64 characters.');
  }
  if (typeof frontmatter.description !== 'string' || frontmatter.description.trim().length === 0) {
    errors.push('description must be a non-empty string.');
  } else if (frontmatter.description.length > 1024) {
    errors.push('description must be at most 1024 characters.');
  }
  return errors;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const text = await readFile(new URL('../SKILL.md', import.meta.url), 'utf8');
  const errors = validateSkill(text);
  if (errors.length) {
    console.error(errors.join('\n'));
    process.exitCode = 1;
  } else {
    console.log('SKILL.md frontmatter contract passed.');
  }
}
