---
'@ryanatkn/eslint-config': patch
---

feat: warn on `@typescript-eslint/no-import-type-side-effects`, whose autofix rewrites `import {type A} from 'x'` to `import type {A} from 'x'`, so the import is erased whole
