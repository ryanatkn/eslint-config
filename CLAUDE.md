# eslint-config

Shared ESLint config (`@ryanatkn/eslint-config`): `index.js`, with hand-written
types in `index.d.ts`.

There is no build, test, or CI here. Check a change by linting a project that
uses the config: copy `index.js` over the one in its
`node_modules/@ryanatkn/eslint-config/`, run its lint, then `npm ci` there to
restore the published one. This doesn't test a changed dependency or peer range.
Copy rather than use the README's `npm link`, which `gro lint` refuses unless
the machine trusts the linked directory.

- **A warning still fails a project's lint.** Every enabled rule ends up a
  warning, and `gro lint` runs ESLint with `--max-warnings 0`, so a new or
  stricter rule can fail a project's CI when it upgrades.
- **Projects override rules by mutating `ts_config.rules`**, so `configs`,
  `ts_config`, and `svelte_config` are the public API.
- **Releases are the maintainer's**: the version, `CHANGELOG.md`, and the
  commands in the README's Publish section. A change that projects would notice
  adds a changeset file to `.changeset/`, written by hand.
