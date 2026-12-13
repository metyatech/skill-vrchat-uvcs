# skill-vrchat-uvcs

Set up or review Unity Version Control (UVCS, formerly Plastic SCM) for VRChat avatar and world
projects managed with Unity VPM through VCC or ALCOM. The skill inventories package sources and
local changes before excluding reproducible downloads, and protects project files, Resolver content,
and local packages.

**Never commit a VRChat SDK package.** If SDK files are locally modified, preserve their bytes and
stop before check-in until the situation is resolved. Current SDK IDs are `com.vrchat.base`,
`com.vrchat.worlds`, and `com.vrchat.avatars`; Resolver ID `com.vrchat.core.vpm-resolver` is not an
SDK package. Compare package name, source/repository, and author/publisher metadata with the
[official VRChat package listing](https://vcc.docs.vrchat.com/vpm/packages/). Do not infer SDK
identity from the `com.vrchat.*` prefix alone. For unfamiliar IDs or ambiguous metadata, preserve
and investigate rather than guess.

## Install

```sh
npx skills add metyatech/skill-vrchat-uvcs --yes --global
```

The skill applies to VRChat VPM projects managed with VCC or ALCOM, including routine scoped
cleanup of UVCS pending changes. It does not apply to unrelated Unity work or ordinary VRChat
content tasks.

## Workflow

Before changing a project, identify its exact root and UVCS workspace, repository, and branch.
Inspect the three manifests, installed package metadata, package sources, local bytes,
modifications, ignore rules, pending changes, and actual UVCS tracked and ignored sets. Identify SDK
packages using the current official listing, package IDs, source/repository, and author/publisher
metadata. Do not infer SDK identity from the `com.vrchat.*` prefix alone. Investigate unfamiliar IDs
or ambiguous metadata and preserve files and tracking until resolved. Preserve locked versions and
required sources.

For every VRChat SDK package, **never check in its files, even when locally modified**. Modified SDK
files must remain byte-for-byte on disk; do not overwrite, delete, or revert them, and stop before
check-in until resolved. If SDK files are already tracked, inspect exact paths, hashes, and pending
changes. Propose an exact `cm remove <exact-path> --nodisk` only with explicit authorization, then
verify every local byte and hash. Never rewrite history.

For other packages, always include the complete Resolver tree. Track required non-VPM content and
custom/local, meaningfully modified, non-restorable, or otherwise required packages with their
metadata. Differences from official archives are not necessarily intentional changes. Identify
Unity serialization, SDK repairs, and generated tool settings; exclude VPM downloads only when
reproducible from manifests, sources, and retained settings. Preserve files and tracking if cause
or reproducibility is unknown.

Exclude generated temporary packages such as `Packages/com.vrcfury.temp` by default. Migrate
required legacy settings (for example XR settings) to the current supported location, preserving
content and references before removing the exception. Local migration alone does not prove
fresh-workspace restoration.

## Decision flow

```mermaid
flowchart TD
 A[Explicit VRChat VPM + UVCS request] --> B[Inspect project, manifests, package metadata, sources, local bytes, tracked and ignored state]
 B --> C{Official VRChat SDK package?}
 C -- Yes, modified --> D[Preserve bytes; never check in; stop and report]
 C -- Yes, unmodified and tracked --> E[Inspect exact paths, hashes, pending changes; require explicit authorization]
 E --> F[Only if authorized: remove from VCS with --nodisk; verify local hashes]
 C -- Yes, unmodified and untracked --> G[Ignore; never add exception]
 C -- No --> H{Resolver or required/non-VPM/local/meaningfully modified/non-restorable?}
 H -- Yes --> I[Track with associated metadata]
 H -- Unknown --> J[Preserve files and tracking; investigate]
 H -- No, reproducible download or generated temporary package --> K[Exclude]
 F --> L[Project-local ignore rules + actual UVCS status verification]
 G --> L
 I --> L
 J --> L
 K --> L
 L --> M{Fresh workspace?}
 M -- Yes --> N[Verify ignore rules before automatic initial check-in]
 M -- No --> O[Review exact tracked exclusions and pending changes]
 N --> P{Authorized and local bytes preserved?}
 O --> P
 P -- No --> Q[No check-in; correct or report]
 P -- Yes --> R[Scoped check-in only; verify changeset and local files]
```

Use a root-level, project-local `ignore.conf`. Preserve existing rules and project exceptions. Never
edit global UVCS configuration. For a fresh workspace, verify ignore rules before any client flow
that automatically performs an initial check-in. If this order cannot be verified, do not use that
flow.

Prefer a broad Packages exclusion with explicit inclusions over per-package download exclusions.
The following block is safe **only after inventory and explicit non-SDK exceptions**. It
excludes downloaded packages and generated temporary packages. The Resolver and other required
non-SDK package content need explicit exceptions. **Never add a VRChat SDK package as an exception, even when locally modified.** If an
SDK package is modified, preserve it locally and stop before check-in.

```text
/Packages/**
!/Packages/vpm-manifest.json
!/Packages/manifest.json
!/Packages/packages-lock.json
!/Packages/com.vrchat.core.vpm-resolver
!/Packages/com.vrchat.core.vpm-resolver/**
!/Packages/dev.hai-vr.facetra-shape-creator
!/Packages/dev.hai-vr.facetra-shape-creator/**
!/Packages/dev.hai-vr.facetra-shape-creator.vrc
!/Packages/dev.hai-vr.facetra-shape-creator.vrc/**
!/Packages/dev.hai-vr.haimeshlib
!/Packages/dev.hai-vr.haimeshlib/**
```

The three FaceTra exceptions preserve known local non-VPM packages and their metadata. They
remain harmless when the packages are absent.

Unity's documented pattern hierarchy gives exact absolute-path matches and the most specific
absolute-path directory-structure rules priority over broad wildcard matches. These exceptions
reflect that documented precedence; no local UVCS fixture was run to verify actual matching here.

For each additional non-SDK package that must remain tracked, add both its directory and descendant
exceptions after the broad block. For example:

```text
!/Packages/com.example.local-tool
!/Packages/com.example.local-tool/**
```

Add equivalent exceptions for required individual non-SDK files under `Packages`. A directory
exception alone may not include its contents. Metadata belonging to excluded packages stays excluded
with those packages; metadata for included content remains included. If the inventory is
incomplete, preserve existing tracking and resolve unknown content before applying the broad block.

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

Do not use a blanket `*.meta` rule. Include `Assets` and its associated metadata, `ProjectSettings`,
`ignore.conf`, the three manifests, the complete nested Resolver directory and its metadata, and
metadata belonging to other included content. Metadata inside intentionally excluded packages stays
excluded with those packages. Never check in VRChat SDK files; preserve modified SDK bytes and stop
before check-in.

## Review UVCS state

Run these commands from the exact project workspace root. Review the reported paths against the
inventory; the ignore file text alone does not prove the actual state.

```sh
cm status --noheader --private
cm status --noheader --ignored --cutignored
```

In an existing workspace, an ignore rule does not remove already tracked files. Only after
confirming an exact, reproducible download or generated package path, its clean pending state,
and its file hashes, use the installed client's documented remove-without-disk-deletion operation:

```sh
cm remove <exact-path> --nodisk
```

Compare hashes and inspect local files, the actual pending change tree, and tracked/ignored sets
afterward. Never run a broad remove or check-in command. Check in only scoped, authorized paths,
including confirmed legitimate automatic project-setting changes when in scope and authorized.
Leave unrelated pending changes untouched. Verify the remote changeset and local bytes.
Do not rewrite history to remove earlier package revisions.

### Routine Unity-generated pending changes

Keep `Assets` and `ProjectSettings` tracked. During routine scoped review and cleanup, compare each
pending platform-switch or build-related diff with the tracked baseline and classify by exact
changed fields and values, never by filename alone. Reuse a pattern below, rather than
re-investigating its cause, only when its SDK/Unity versions and project context still apply. These
are known patterns, not proof that another diff is safe. Mixed or unknown changes stay untouched
until they are separated and verified.

The user's approval of these documented patterns is standing authorization to apply their stated
disposition to future exact matches in the user's in-scope VRChat projects during requested scoped
UVCS cleanup; do not ask for per-instance approval. This standing authorization covers only the
listed patterns and their documented scope. If a listed pattern has no applicable standing
approval, obtain explicit authorization. It does not cover mixed or unknown changes, broader file
scopes, or new patterns; preserve those for review and authorization.

- **`ProjectSettings/AudioManager.asset`:** discard only when the entire diff is the SDK platform
  switch of virtual/real voice counts: PC `64/32` to mobile `32/24`, or the reverse. For SDK
  3.10.7, `EnvConfig.cs` `SetAudioSettings` sets `32/24` for Android/iOS and `64/32` otherwise.
  Preserve any other AudioManager change.
- **`ProjectSettings/QualitySettings.asset`:** discard only when the entire diff changes
  `m_CurrentQuality` between values already configured as the relevant platform defaults. For
  example, `2` to `3` matches existing `Standalone: 2`, `Android: 3`, and `iPhone: 3`. Preserve
  quality definitions and all per-platform defaults.
- **`ProjectSettings/ProjectSettings.asset`:** retain confirmed durable SDK-required project
  settings, such as Graphics Jobs, when in scope and covered by applicable authorization. In SDK
  3.10.7, `EnvConfig.cs` `SetPlayerSettings` sets `PlayerSettings.graphicsJobs = true` unless the
  `VRC_DISABLE_GRAPHICS_JOBS` preprocessor symbol is defined. Review exact fields and values; neither
  discard nor check in this file wholesale.
- **Scene files:** discard only a confirmed reproducible FaceTra editor-preview mesh/weights diff
  together with SDK-recomputed `animationHashSet`/`fallbackStatus` values, when there are no
  intentional overrides or other edits. Preserve actual avatar and scene settings, including
  blueprint and conversion configuration. A matching filename or generated field by itself is not
  sufficient.

Before a discard, confirm the pattern has applicable standing authorization; if it does not, obtain
explicit authorization. Close the relevant Unity project, confirm the exact paths and that the
reviewed diff has not changed, discard only that matching scope, then verify the resulting UVCS
state. Do not broadly discard these files or add ignore exceptions for them. Do not create or use an
automatic cleanup tool for these patterns.

## Templates

Keep VCC and ALCOM template workflows separate. For a VCC user template built from a copied project
folder, omit `ProjectSettings/ProjectVersion.txt` from the **template source**. This template rule
does not mean deleting that file from a live project; ordinary project source control still includes
`ProjectSettings`.

For ALCOM, use its own template editor and export flow; current
[ALCOM release history](https://github.com/vrc-get/vrc-get/releases) uses the `.alcomtemplate`
export extension. Do not treat that export as a VCC folder template. In both workflows, preserve a
Resolver dependency compatible with the selected Unity/VPM version and the project-local ignore
policy. Include the three known FaceTra exceptions shown above in avatar and world templates,
even when those packages are absent. Verify template recognition and a separately generated
project's UVCS state independently.

References: [VCC user templates](https://vcc.docs.vrchat.com/vpm/templates/) and the
[ALCOM project](https://github.com/vrc-get/vrc-get).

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

## Maintenance

Keep `SKILL.md` and the examples above consistent with current official documentation.
Validate changes with the existing Agent Skills validator and composed-instruction freshness
check. Local document checks do not establish UVCS behavior, package restoration, or Unity
runtime behavior.

## Versioning

The skill is distributed from the repository's default branch. If skill tags are created, use
`vMAJOR.MINOR.PATCH`: increment **MAJOR** for incompatible changes to scope, triggers, safety
invariants, or default workflow; **MINOR** for additive non-breaking guidance; and **PATCH** for
factual or clarity corrections that do not change existing behavior.

## License

MIT. See [LICENSE](LICENSE).
