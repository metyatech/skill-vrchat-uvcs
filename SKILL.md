---
name: vrchat-uvcs
description: Use when setting up, reviewing, or migrating Unity Version Control (UVCS, Plastic SCM) for a VRChat avatar or world using VRChat Package Manager (VPM), VCC, or ALCOM.
---

# VRChat UVCS

Follow the official [VRChat source-control guidance](https://vcc.docs.vrchat.com/vpm/source-control/).
Track the package manifests, VPM Resolver, project source and Unity metadata.
Exclude restorable downloaded VPM packages and generated Unity caches using
project-local UVCS ignore configuration. Preserve locally modified or
non-restorable packages and existing project-specific exceptions.
Verify actual included and ignored files before checking in.
