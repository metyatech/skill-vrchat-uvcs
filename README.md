# skill-vrchat-uvcs

Set up or review Unity Version Control (UVCS, formerly Plastic SCM) for VRChat avatar and world
projects managed with Unity VPM through VCC or ALCOM. The skill inventories package sources and
local changes before excluding reproducible downloads, and protects project files, Resolver content,
and local packages.

## Install

```sh
npx skills add metyatech/skill-vrchat-uvcs --yes --global
```

The skill applies to VRChat VPM projects managed with VCC or ALCOM. It does not apply to unrelated
Unity work or ordinary VRChat content tasks.

## Workflow

Before changing a project, identify its exact root and UVCS workspace, repository, and branch.
Inspect the three manifests, installed package folders, package sources, modifications, ignore
rules, pending changes, and actual UVCS tracked and ignored sets. Preserve locked package versions
and required sources. Unknown reproducibility or modification state means keep the local files and
tracking until investigated.

Use a root-level, project-local `ignore.conf`. Preserve existing rules and project exceptions. Never
edit global UVCS configuration. For a fresh workspace, verify ignore rules before any client flow
that automatically performs an initial check-in. If this order cannot be verified, do not use that
flow.

The following broad VPM block is safe **only after inventory and explicit exceptions**. It excludes
downloaded packages, so add exceptions for the Resolver, every package that must remain tracked, and
any other required file under `Packages`:

```text
/Packages/**
!/Packages/manifest.json
!/Packages/packages-lock.json
!/Packages/vpm-manifest.json
!/Packages/com.vrchat.core.vpm-resolver
!/Packages/com.vrchat.core.vpm-resolver/**
```

For each additional package to keep, add both its directory and descendant exceptions after the
broad block. For example:

```text
!/Packages/com.example.local-tool
!/Packages/com.example.local-tool/**
```

Add equivalent exceptions for required individual files under `Packages`. A directory exception
alone may not include its contents. If the inventory is incomplete, use narrow exclusions for
individually confirmed restorable packages instead of the broad block.

Common generated root paths can be excluded explicitly. Adapt these to the actual project and
existing rules:

```text
/Library/
/Temp/
/Obj/
/Build/
/Builds/
/Logs/
/UserSettings/
/.vs/
/*.sln
/*.csproj
/*.user
/*.suo
```

Do not use a global `*.meta` rule. Track `Assets` and its metadata, `ProjectSettings`,
`ignore.conf`, the three manifests, the full nested Resolver directory, and local or modified
packages with their metadata.

## Review UVCS state

Run these commands from the exact project workspace root. Review the reported paths against the
inventory; the ignore file text alone does not prove the actual state.

```sh
cm status --noheader --private --short
cm status --noheader --ignored --cutignored --short
```

In an existing workspace, an ignore rule does not remove already tracked files. Only after
confirming an exact, ordinary, reproducible package path, its clean pending state, and its file
hashes, use the installed client's documented remove-without-disk-deletion operation:

```sh
cm remove <exact-path> --nodisk
```

Compare hashes and inspect local files, the actual pending change tree, and tracked/ignored sets
afterward. Never run a broad remove or check-in command. Check in only scoped, authorized paths,
then verify the remote changeset and local bytes. Do not rewrite history to remove earlier package
revisions.

## Templates

ALCOM or VCC templates should carry the same root `ignore.conf` policy and a Resolver dependency
compatible with the selected Unity and VPM versions. Check that the tool recognizes the template,
then inspect a separately generated project and its actual UVCS state. Copying template files alone
does not prove either result.

## Evidence boundaries

Record these as separate outcomes:

- **Ignore fixture:** the intended paths are included or excluded in a controlled UVCS fixture.
- **Restore test:** a clean project restores the required packages from declared manifests and
  available sources.
- **Unity runtime:** the project opens and works in the selected Unity version.
- **Remote changeset:** the authorized check-in contains the intended paths and no unrelated pending
  changes.

Do not infer a restore, runtime result, or remote change from ignore-pattern behavior.

## Official references

- [VRChat VPM source control](https://vcc.docs.vrchat.com/vpm/source-control/)
- [VRChat VPM resolver](https://vcc.docs.vrchat.com/vpm/resolver/)
- [Unity Version Control ignore files](https://docs.unity.com/unity-version-control/ignore-files)
- [UVCS filter pattern syntax](https://docs.unity.com/en-us/unity-version-control/config-files/filter-pattern)

## Development

Requires Node.js 24 or newer and npm. Run `npm ci`, then `npm run verify` for formatting, Markdown
lint, the skill frontmatter contract, automated contract tests, composed-instruction freshness, and
dependency scanning. The `pre-commit` hook formats and lints staged files only.

There is no runtime application or deployment. The canonical artifact is `SKILL.md`; changes are
reviewed through pull requests and the maintainer handles any requested tagged skill release. See
[contributing](CONTRIBUTING.md), [security](SECURITY.md), the [code of conduct](CODE_OF_CONDUCT.md),
and [changelog](CHANGELOG.md).

## License

MIT. See [LICENSE](LICENSE).
