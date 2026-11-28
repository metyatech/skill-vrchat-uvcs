---
name: vrchat-uvcs
description:
  Use when setting up, reviewing, or migrating Unity Version Control (UVCS, Plastic SCM) for a
  VRChat avatar or world Unity VPM project managed with VCC or ALCOM, including project ignore
  rules, source-control readiness, and project templates. Do not use for unrelated Unity work or
  ordinary VRChat content tasks.
---

# VRChat UVCS project workflow

Use this workflow only for a VRChat VPM avatar or world project managed with VCC or ALCOM and stored
in Unity Version Control (UVCS, formerly Plastic SCM).

1. Identify the exact project root and UVCS workspace, repository, and branch. Confirm the requested
   project is in scope before changing it. Existing projects are in scope only when the requester
   explicitly names them.
2. Inspect `Packages/vpm-manifest.json`, `Packages/manifest.json`, `Packages/packages-lock.json`,
   installed package folders, package sources, local modifications, current ignore rules, pending
   changes, and actual tracked and ignored paths. Preserve locked versions and required sources. Do
   not update unrelated packages or expose credentials.
3. Classify each package. Track the Resolver, required non-VPM content, modified content,
   non-restorable content, and anything whose reproducibility is unknown. Exclude only ordinary
   downloaded VPM packages confirmed unmodified and reproducible from the manifests and available
   sources. This can include the VRChat SDK and lilToon when confirmed. Uncertainty means
   investigate and preserve the files and tracking.
4. Use a project-local root `ignore.conf`. Merge existing rules and exceptions; never replace global
   UVCS configuration. Track `Assets` and every `.meta` file, `ProjectSettings`, `ignore.conf`, all
   three package manifests, the complete `Packages/com.vrchat.core.vpm-resolver` tree including
   nested files and metadata, and local, modified, non-restorable, or other required package
   content. Keep other legitimate required files. Exclude generated caches and outputs such as
   `Library`, `Temp`, `Obj`, `Build`, `Builds`, `Logs`, `UserSettings`, and generated IDE files.
   Never add a global `*.meta` exclusion.
5. For a fresh setup, write and verify ignore rules before any tool that performs an automatic
   initial check-in. If this order cannot be verified, do not use that automatic check-in path. For
   an existing workspace, ignore rules do not untrack files already in version control. Inspect
   pending changes and exact tracked paths before removing any package.
6. Before untracking a known, reproducible, unmodified package, capture hashes for its local files
   and verify pending changes. Use the documented remove-without-disk-deletion operation on exact
   package paths only, then compare all hashes and inspect local files, pending changes, and
   tracked/ignored sets. Never remove unknown or private packages or unrelated pending changes.
   Historical package revisions remain in repository history; do not rewrite history.
7. Check in only scoped, authorized changes. Verify the resulting changeset and local files. Report
   ignore-fixture verification, package restore testing, and Unity runtime verification separately.
   Claim a restore only when directly observed.
8. If the Resolver is absent, install a supported version through the in-scope VPM/VCC/ALCOM
   workflow, selecting compatibility from the project's existing Unity and VPM versions. Do not
   guess a version or change unrelated packages.
9. For ALCOM/VCC templates, include the same project-local ignore rules and a Resolver dependency
   compatible with the selected Unity/VPM version. Verify template recognition and a generated
   project independently; do not assume that copying files works.

Use the official [VRChat source-control guidance](https://vcc.docs.vrchat.com/vpm/source-control/),
[VPM resolver documentation](https://vcc.docs.vrchat.com/vpm/resolver/),
[Unity Version Control ignore files](https://docs.unity.com/unity-version-control/ignore-files), and
[UVCS filter patterns](https://docs.unity.com/en-us/unity-version-control/config-files/filter-pattern).
Adapt guidance to the inspected project's actual package state.
