---
name: vrchat-uvcs
description:
  Use when setting up, reviewing, or migrating Unity Version Control (UVCS, Plastic SCM), or
  cleaning scoped UVCS pending changes, for a VRChat avatar or world Unity VPM project managed
  with VCC or ALCOM, including project ignore rules, source-control readiness, and templates. Do
  not use for unrelated Unity work or ordinary VRChat content tasks.
---

# VRChat UVCS project workflow

Use this workflow only for an explicitly requested VRChat VPM avatar or world project managed with
VCC or ALCOM and stored in UVCS.

1. Identify the exact project root, UVCS workspace, repository, and branch. Inspect
   `Packages/vpm-manifest.json`, `Packages/manifest.json`, `Packages/packages-lock.json`, installed
   package metadata, package sources, local bytes and modifications, ignore rules, pending changes,
   and actual tracked and ignored paths. Preserve locked versions and required sources. Do not
   update unrelated packages or expose credentials.
2. Compare the package `name`/ID, source or repository, and author/publisher metadata with the
   [current official VRChat package listing](https://vcc.docs.vrchat.com/vpm/packages/) to identify
   SDK packages. Current SDK IDs are `com.vrchat.base`, `com.vrchat.worlds`, and
   `com.vrchat.avatars`. The Resolver ID `com.vrchat.core.vpm-resolver` is not an SDK package. Do
   not infer SDK identity from the `com.vrchat.*` prefix alone. For unfamiliar or changed IDs or
   ambiguous metadata, preserve files and tracking and investigate; do not guess. **Never commit a
   VRChat SDK package, including locally modified SDK files.** If SDK files are modified, preserve
   every local byte, do not overwrite, delete, or revert them, and stop before any check-in until
   resolved. If SDK files are already tracked, inspect exact paths, hashes, and pending changes.
   Propose exact `cm remove <exact-path> --nodisk` operations only with explicit authorization, then
   verify every local file and hash remains. Never rewrite history.
3. Classify each non-SDK package. Always track the complete Resolver tree, required non-VPM content,
   and custom/local, meaningfully modified, non-restorable, or otherwise required packages with their
   associated metadata. Do not treat differences from official distributions as intentional
   modifications. Identify differences caused by Unity serialization, SDK repair, or generated
   tool settings. Exclude VPM downloads only when reproducible from manifests, sources, and
   retained settings. Preserve files and tracking if cause or reproducibility is unknown.
   Exclude generated temporary packages, including VRCFury Temp, by default. Migrate any required
   legacy settings to the current supported location, preserving content and references, before
   removing the exception. Local migration alone does not prove fresh-workspace restoration.
4. Use a project-local root `ignore.conf`. Exclude the entire Packages tree by default with explicit
   inclusions for manifests, Resolver, and required content, rather than per-package exclusions.
   Inventory existing content first; preserve unknown content and required exceptions. Merge
   existing rules; never replace global UVCS configuration. Track `Assets` and its associated metadata,
   `ProjectSettings`, `ignore.conf`,
   all three manifests, and every Resolver file and its metadata. Track metadata for other included
   content. Metadata inside intentionally excluded packages stays excluded with those packages.
   Never use a blanket `*.meta` exclusion. Exclude generated caches and outputs such as `Library`,
   `Temp`, `Obj`, `Build`, `Builds`, `Logs`, `UserSettings`, and generated IDE files.
5. For a fresh workspace, write and verify ignore rules before any tool that performs an automatic
   initial check-in. If that order cannot be verified, do not use that automatic check-in path. For
   an existing workspace, ignore rules do not untrack files already in version control. Inspect
   exact tracked paths and pending changes before proposing any removal.
6. Before an authorized removal of a known tracked non-SDK package, capture hashes for every local
   file and review pending changes. Remove only exact paths with the documented no-disk-deletion
   operation. Compare every hash and inspect local files, pending changes, and actual
   tracked/ignored sets afterward. Never remove unknown or private packages or unrelated pending
   changes.
7. For routine scoped pending-change review and cleanup, classify known reproducible platform-switch
   and build-related changes under `Assets` and `ProjectSettings` by exact diff against the tracked
   baseline, not filename alone. Reuse a documented pattern only while its installed versions and
   context still apply. The user's approval of a documented pattern is standing authorization to
   apply its stated disposition to future exact matches in their in-scope VRChat projects during
   requested scoped cleanup; do not ask for per-instance approval. If no standing approval applies,
   obtain explicit authorization. Standing approval does not cover mixed or unknown differences,
   broader scope, or new patterns; preserve those for review. Keep `Assets` and `ProjectSettings`
   tracked. Follow the README's pending-change patterns at
   [this subsection](README.md#routine-unity-generated-pending-changes) for exact limits and
   per-operation safeguards. Check in only scoped, authorized changes after verifying local bytes
   are preserved and no VRChat SDK files are included. Leave unrelated changes untouched. Aim for
   a clean workspace without broad check-ins. Verify the resulting changeset and local files. Report
   ignore-fixture verification, package restore testing, and Unity runtime verification separately.
   Claim a restore only when directly observed.
8. If the Resolver is absent, install a supported version through the in-scope VPM/VCC/ALCOM
   workflow, selecting compatibility from the project's existing Unity and VPM versions. Do not
   guess a version or change unrelated packages.
9. Keep template workflows distinct. For a VCC folder template copied from an existing project, omit
   `ProjectSettings/ProjectVersion.txt` from the template source only; this does not change ordinary
   live-project source control. For ALCOM, use its own template editor and export flow. Preserve a
   compatible Resolver dependency and project-local ignore policy. Include known required exceptions
   even when the packages are absent. In avatar and world templates, include the directories and
   descendants of `dev.hai-vr.facetra-shape-creator`, `dev.hai-vr.facetra-shape-creator.vrc`, and
   `dev.hai-vr.haimeshlib`. Verify template recognition and a generated project separately.

Use the official [VRChat source-control guidance](https://vcc.docs.vrchat.com/vpm/source-control/),
[VPM resolver documentation](https://vcc.docs.vrchat.com/vpm/resolver/),
[Unity Version Control ignore files](https://docs.unity.com/unity-version-control/ignore-files), and
[UVCS filter patterns](https://docs.unity.com/en-us/unity-version-control/config-files/filter-pattern).
Adapt the rules to inspected package metadata and project state.
