# Personal website

Personal website of Björn Steenbeek, built with [Next.js](https://nextjs.org) (App Router, TypeScript) and [Chakra UI](https://chakra-ui.com).

The design lives in `design/` and is synced from a Claude artifact with the `design` skill.

## Prerequisites

- [Node.js](https://nodejs.org) 26, on its latest release so all security fixes are included. `npm install` refuses older major versions.
- npm (installed together with Node.js)

## Getting started

Install the dependencies:

```bash
npm install
```

Start the development server and open [http://localhost:3000](http://localhost:3000):

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Run the production build locally:

```bash
npm run start
```

Lint and check the formatting with [Biome](https://biomejs.dev):

```bash
npm run lint
```

Apply the fixes Biome can make on its own:

```bash
npm run lint:fix
```

Check the TypeScript types without building the app:

```bash
npm run typecheck
```

Run the tests once with [Vitest](https://vitest.dev):

```bash
npm test
```

Tests live next to the code they test as `*.test.ts` or `*.test.tsx` files. They run in jsdom, so React hooks can be tested with `renderHook` from `@testing-library/react`.

### Pre-commit hook

`npm install` turns on the git hooks in `dev/git-hooks`. Before every commit, the pre-commit hook:

1. applies the fixes Biome can make on its own to the staged files and adds those fixes to the commit;
2. checks the TypeScript types.

The commit is blocked, and the problem is shown, when Biome finds an error it cannot fix or the type check fails.

### Pull request checks

Every pull request runs the `Pull request checks` GitHub Actions workflow (`.github/workflows/pull-request.yml`). It lints with Biome, checks the types and runs the tests, without building the app. The check fails when any of these fail.

## Working with issues

Work is tracked as GitHub issues that follow the issue template (`## Context` and `## Acceptance criteria`). Each issue goes through the same flow:

1. `/refine #<number>` clarifies the issue in its comments: every question or suggestion is its own comment that you answer with Quote reply. Once everything is answered, it posts a summary, and only after you accept it does it rewrite the issue's Context and Acceptance criteria.
2. `/create #<number>` builds the issue on branch `PW-<number>` in atomic commits and opens a pull request.
