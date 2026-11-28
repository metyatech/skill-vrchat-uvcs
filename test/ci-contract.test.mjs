import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

test('compose-agentsmd is an exact, locally installed CI dependency', async () => {
  const manifest = JSON.parse(await readFile(new URL('../package.json', import.meta.url), 'utf8'));
  const lockfile = JSON.parse(
    await readFile(new URL('../package-lock.json', import.meta.url), 'utf8'),
  );
  const installedPackage = JSON.parse(
    await readFile(
      new URL('../node_modules/compose-agentsmd/package.json', import.meta.url),
      'utf8',
    ),
  );

  assert.equal(manifest.devDependencies['compose-agentsmd'], '7.3.0');
  assert.equal(manifest.scripts['compose:check'], 'compose-agentsmd check --root .');
  assert.equal(lockfile.packages[''].devDependencies['compose-agentsmd'], '7.3.0');
  assert.equal(lockfile.packages['node_modules/compose-agentsmd'].version, '7.3.0');
  assert.equal(installedPackage.version, '7.3.0');
});
