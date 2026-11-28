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

`npm ci` installs the staged-file-only pre-commit hook where Git permits. If a shared or read-only
worktree prevents hook installation, run the full `npm run verify` manually before each commit. The
verification command checks formatting, Markdown, frontmatter shape, contract tests, composed
instruction freshness, and dependency vulnerabilities. CodeQL runs separately in GitHub Actions on
pushes and pull requests to `main`. Local checks do not test UVCS behavior, package restoration, or
Unity runtime behavior.

For security concerns, follow [SECURITY.md](SECURITY.md) for the current private contact route. Do
not include technical details, credentials, private project files, or other sensitive information in
a public issue. If the private contact route is unavailable, use only the contact-channel request
fallback described there.
