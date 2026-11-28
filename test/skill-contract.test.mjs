import test from 'node:test';
import assert from 'node:assert/strict';
import { validateSkill } from '../scripts/validate-skill.mjs';

const valid = (extra = '') =>
  `---\nname: vrchat-uvcs\ndescription: Use for VRChat VPM projects with UVCS.${extra}\n---\n`;

test('accepts the skill frontmatter contract', () => {
  assert.deepEqual(validateSkill(valid()), []);
});

test('rejects extra keys and incorrect skill names', () => {
  const withExtraKey = valid().replace('\n---\n', '\nextra: true\n---\n');
  assert.ok(
    validateSkill(withExtraKey).some((error) => /exactly name and description/.test(error)),
  );
  assert.ok(
    validateSkill(valid().replace('vrchat-uvcs', 'bad-name')).some((error) =>
      /name must be vrchat-uvcs/.test(error),
    ),
  );
});

test('rejects malformed YAML and oversized descriptions', () => {
  assert.ok(
    validateSkill('---\nname: [unterminated\n---\n').some((error) => /Invalid YAML/.test(error)),
  );
  const oversized = `---\nname: vrchat-uvcs\ndescription: ${'x'.repeat(1025)}\n---\n`;
  assert.ok(validateSkill(oversized).some((error) => /at most 1024/.test(error)));
});
