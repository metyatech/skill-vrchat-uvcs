# Contributing

Keep the skill focused on VRChat VPM projects managed with VCC or ALCOM and stored in UVCS. Base
technical guidance on current official documentation and distinguish verified behavior from
assumptions. Do not include private project data or claim restore, runtime, or remote check-in
results without direct evidence.

## Verify changes

Use Node.js 24 or newer:

```sh
npm ci
npm run verify
```

The verification command checks formatting, Markdown, frontmatter shape, contract tests, and
generated instruction freshness. It does not test UVCS behavior, package restoration, or Unity
runtime behavior.
