import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import test from 'node:test';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { validateSkill } from '../scripts/validate-skill.mjs';

const valid = (description = 'Use for VRChat VPM projects with UVCS.') =>
  `---\nname: vrchat-uvcs\ndescription: "${description}"\n---\n`;

function assertRejected(input) {
  let errors;
  assert.doesNotThrow(() => {
    errors = validateSkill(input);
  });
  assert.ok(errors.length > 0);
}

test('accepts the required name, exact frontmatter keys, and valid description', () => {
  assert.deepEqual(validateSkill(valid()), []);
});

test('accepts a description at the 1024-character limit and rejects 1025', () => {
  assert.deepEqual(validateSkill(valid('x'.repeat(1024))), []);
  assertRejected(valid('x'.repeat(1025)));
});

test('rejects empty and non-string descriptions', () => {
  assertRejected(valid(''));
  assertRejected('---\nname: vrchat-uvcs\n---\n');
  assertRejected('---\nname: vrchat-uvcs\ndescription: false\n---\n');
});

test('rejects missing, unterminated, non-mapping, and malformed frontmatter without throwing', () => {
  assertRejected('');
  assertRejected('---\nname: vrchat-uvcs\ndescription: missing closing fence\n');
  assertRejected('---\n- a sequence is not a mapping\n---\n');
  assertRejected('---\nname: vrchat-uvcs\ndescription: [unterminated\n---\n');
});

test('rejects duplicate keys, extra keys, and an incorrect skill name', () => {
  assertRejected('---\nname: vrchat-uvcs\nname: duplicate\ndescription: valid\n---\n');
  assertRejected(`${valid().replace('\n---\n', '\nextra: true\n---\n')}`);
  assertRejected(valid().replace('name: vrchat-uvcs', 'name: another-skill'));
});

test('CLI resolves SKILL.md relative to its module, independent of the caller working directory', () => {
  const script = fileURLToPath(new URL('../scripts/validate-skill.mjs', import.meta.url));
  const result = spawnSync(process.execPath, [script], { cwd: tmpdir(), encoding: 'utf8' });
  assert.equal(result.status, 0, result.stderr);
});

test('README broad Packages ignore block includes manifests and Resolver, never SDK exceptions', async () => {
  const readme = await readFile(new URL('../README.md', import.meta.url), 'utf8');
  const block = readme.match(/```text\r?\n(\/Packages\/\*\*[\s\S]*?)\r?\n```/)?.[1];
  assert.ok(block, 'broad Packages ignore example must be present');

  const patterns = [
    '/Packages/**',
    '!/Packages/vpm-manifest.json',
    '!/Packages/manifest.json',
    '!/Packages/packages-lock.json',
    '!/Packages/com.vrchat.core.vpm-resolver',
    '!/Packages/com.vrchat.core.vpm-resolver/**',
  ];
  const lines = block.split(/\r?\n/);
  for (const pattern of patterns) assert.ok(lines.includes(pattern), `missing ${pattern}`);

  for (const sdkId of ['com.vrchat.base', 'com.vrchat.worlds', 'com.vrchat.avatars']) {
    assert.ok(!lines.some((line) => line.startsWith(`!/Packages/${sdkId}`)));
  }
});
