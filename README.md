# Personal website

Personal website of Björn Steenbeek, built with [Next.js](https://nextjs.org) (App Router, TypeScript), [Chakra UI](https://chakra-ui.com) and [Postgres](https://www.postgresql.org) with [Drizzle](https://orm.drizzle.team).

The design lives in `design/` and is synced from a Claude artifact with the `design` skill.

## Prerequisites

- [Docker](https://docs.docker.com/get-started/get-docker/) with Docker Compose
- Bash

Node.js and npm run inside Docker, so everyone uses the same versions. You don't need them on your machine.

## Getting started

1. Add the local hostname of the main checkout to `/etc/hosts` (worktrees don't need this, see [Several worktrees side by side](#several-worktrees-side-by-side)):

   ```
   127.0.0.1    bjornsteenbeek.local
   ```

2. Set up the project:

   ```bash
   ./Taskfile init
   ```

   This turns on the git hooks, builds and starts the containers, installs the npm packages, applies the database migrations and runs the pending seeders.

3. Open [http://bjornsteenbeek.local](http://bjornsteenbeek.local). Code changes show up without restarting anything.

See every available task with:

```bash
./Taskfile help
```

## Local environment

`./Taskfile start` starts the [Enrise development proxy](https://github.com/Enrise/DevelopmentProxy), the website container and Postgres, and prints the website URL and the host ports. `./Taskfile stop` stops them again; the database data is kept in a Docker volume.

Postgres is reachable from your machine on the port that `./Taskfile start` prints, by default `localhost:5433`. The connection string is in `.env.example`; use the printed port in it.

The development server is also reachable on `localhost` at the printed port, by default `3000`, so coding agents can connect to its built-in MCP endpoint (`/_next/mcp`) through the `next-devtools` MCP server.

On the first start, each checkout picks the first free port from 5433 for Postgres and from 3000 for the development server: one that nothing on your machine listens on and no other worktree has claimed. It saves them in its `.env` as `POSTGRES_HOST_PORT` and `APP_HOST_PORT`, so they stay the same on later starts. Change them there, or override them for one command, for example `POSTGRES_HOST_PORT=5440 ./Taskfile start`.

## Several worktrees side by side

Every git worktree runs its own containers, network, database and image, all named after the worktree's directory, so several worktrees can run at the same time. Every Taskfile command, including the pre-commit hook, uses the containers of the worktree it runs in.

| Checkout | Website | Docker Compose project |
| --- | --- | --- |
| Main checkout | [http://bjornsteenbeek.local](http://bjornsteenbeek.local) | `personal-site` |
| Worktree in a directory called `damselfish` | [http://damselfish.bjornsteenbeek.localhost](http://damselfish.bjornsteenbeek.localhost) | `personal-site-damselfish` |

Names ending in `.localhost` point to your own machine without an `/etc/hosts` entry.

To also reach a worktree by the ticket it is for, give it an alias:

```bash
./Taskfile alias PW-18
```

The worktree is then also served at [http://pw-18.bjornsteenbeek.localhost](http://pw-18.bjornsteenbeek.localhost), with the same containers and database. The alias is saved in `.env` as `WORKTREE_ALIAS`, `./Taskfile start` prints it, and a new alias replaces the old one. `/refine`, `/create` and `/update` set it for you.

A new worktree starts with an empty database. Set it up with:

```bash
./Taskfile init
```

Before you remove a worktree, remove its containers, network, database volume and image with:

```bash
./Taskfile remove
```

[Orca](https://orca.dev) does both for you through `orca.yaml`: it runs `./Taskfile init` when it creates a worktree and `./Taskfile remove` before it archives or removes one. Orca reads the remove script from the main checkout's `orca.yaml`, so the main checkout needs a version that has it. Run the commands yourself when you create or remove a worktree without Orca, for example with `git worktree add` and `git worktree remove`.

Common tasks:

| Task | What it does |
| --- | --- |
| `./Taskfile alias <name>` | Also serve this worktree at `<name>.bjornsteenbeek.localhost`, for example `PW-18` |
| `./Taskfile remove` | Remove the containers, network, database volume and image of this worktree |
| `./Taskfile update` | Install the npm packages, apply the database migrations and run the pending seeders |
| `./Taskfile lint` | Fix what Biome can fix and check the TypeScript types |
| `./Taskfile test` | Run the tests once with [Vitest](https://vitest.dev) |
| `./Taskfile db:generate --name <name>` | Generate a migration from changes in `src/database/schema.ts` |
| `./Taskfile db:migrate` | Apply pending migrations to the local database |
| `./Taskfile db:seed` | Run the seeders that have not run on the local database yet |
| `./Taskfile db:examples` | Fill the local database with example content, such as the three example devlog posts |
| `./Taskfile dc <command>` | Run any Docker Compose command, for example `./Taskfile dc exec app npm install <package>` |

Tests live next to the code they test as `*.test.ts` or `*.test.tsx` files. They run in jsdom, so React hooks can be tested with `renderHook` from `@testing-library/react`.

## Database

The database code lives in `src/database/`: the schema in `schema.ts`, the Drizzle client in `index.ts`. Migrations are generated into `drizzle/` with `./Taskfile db:generate` and committed together with the schema change. `seedExamples.mts` adds example content for local development only; running it again leaves existing rows alone.

### Seeders

Seeders fill the database with the data the site needs. They work like migrations: each one runs exactly once per database, in file-name order, right after the migrations.

To add one, create a file in `src/database/seeders/` whose name starts with the next number, for example `0001_add_devlog_posts.ts`. It exports a `seed` function that gets a [postgres](https://github.com/porsager/postgres) transaction:

```ts
import type { TransactionSql } from "postgres";

export async function seed(transaction: TransactionSql) {
	await transaction`insert into devlog_posts ${transaction(posts)}`;
}
```

The seeder runs in one transaction together with its row in the `seeders` table (its name and run time), which the runner creates on the first run. A seeder that is in that table is skipped, so its data is never inserted twice. When a seeder fails, its changes are rolled back, it is not recorded and it runs again next time. Seeders run with plain Node.js, so import other files with a relative path and the `.ts` extension, not with `@/`.

Never rename or change a seeder that already ran somewhere; add a new one instead.

## Pre-commit hook

`./Taskfile init` turns on the git hooks in `dev/git-hooks`. Before every commit, the pre-commit hook runs `./Taskfile lint` on the staged files, which:

1. applies the fixes Biome can make on its own and adds those fixes to the commit;
2. checks the TypeScript types.

The commit is blocked, and the problem is shown, when Biome finds an error it cannot fix or the type check fails. The hook runs inside the app container, so Docker has to be running; the hook starts the containers when they aren't.

## Pull request checks

Every pull request runs the `Pull request checks` GitHub Actions workflow (`.github/workflows/pull-request.yml`). It lints with Biome, checks the types and runs the tests, without building the app. The check fails when any of these fail.

## Release

After a merge to `main`, the `Release` workflow (`.github/workflows/release.yml`) runs the same checks. When they pass, it builds the production image from `dev/docker/Dockerfile` and pushes it to `ghcr.io/bjornsteenbeek/personal_website`, tagged `latest` and with the commit SHA. It then sends a `personal-website-released` `repository_dispatch` event to [personal_traefik_proxy](https://github.com/BjornSteenbeek/personal_traefik_proxy), which deploys the new image.

The production container reads `DATABASE_URL`, applies the pending migrations, runs the pending [seeders](#seeders) and then starts the site on port 3000. It stops with an error when `DATABASE_URL` is missing or a migration or seeder fails. Because each seeder runs only once, restarting the container or deploying a new image never inserts its data again.

The production container also needs `LEADERBOARD_IP_HASH_SECRET`: a long random string (for example from `openssl rand -hex 32`). The leaderboard stores a keyed hash of each player's IP address made with this secret, never the IP address itself, to allow one saved score per IP address every 30 seconds. Without it, saving a score fails; the rest of the site keeps working. Keep the secret the same between deploys, or the 30-second limit starts over.

The commit stats in the about section are read with a read-only token per account. Each token is optional: an account without a token is left out of the count, and without any token the stats show a dash. When a configured account can't be read, the stats show a dash too, instead of a total that is too low. The answers are cached for a day.

- `GITHUB_PERSONAL_TOKEN`: a fine-grained personal access token of `BjornSteenbeek`, so private repositories such as `space_horror_game_3d` count too. Set **Resource owner** to `BjornSteenbeek` and **Repository access** to **All repositories**; only then does GitHub show the repository permissions. Under **Permissions**, choose **Add permissions** → **Contents** → **Read-only**.
- `GITHUB_ENRISE_TOKEN`: the same kind of token for `bjornsteenbeekEnrise`, with the organisation that owns the work repositories as **Resource owner**. The organisation may have to approve the token, and a fine-grained token reaches only one organisation.
- `GITLAB_COM_TOKEN`: a fine-grained personal access token of `bjornsteenbeek` on gitlab.com. Under **Add resource permissions**, open the **User** tab and give **Event** and **User** the **Read** permission. **Group and project access** isn't needed. A legacy token with the `read_api` scope works too, but can read more.
- `GITLAB_ENRISE_TOKEN`: the same kind of token on gitlab.enrise.com. When that GitLab has no fine-grained tokens, use a legacy token with the `read_api` scope.

GitLab counts the commits in your push events, and GitLab keeps events for about three years, so older GitLab work isn't counted.

For local development, put the tokens in `.env.local`, which git ignores.

The dispatch needs the repository secret `PROXY_DEPLOY_DISPATCH_TOKEN`: a fine-grained personal access token with access to only `personal_traefik_proxy` and the **Contents: Read and write** permission, which is what GitHub requires to send `repository_dispatch` events.

## Working with issues

Work is tracked as GitHub issues that follow the issue template (`## Context` and `## Acceptance criteria`). Larger pieces of work start with a plan:

- `/plan-multiple <goal>` splits a goal into several tickets in a plan file in `.agents/plans/` (ignored by git). Change the plan by editing the file or asking in chat; run `/plan-multiple` again with a description of the plan to continue it later. Only after you accept it does it create one empty issue per ticket, with the ticket's bullets as a planning-notes comment. Add the new issues to the project board yourself.

Each issue then goes through the same flow:

1. `/refine #<number>` clarifies the issue in its comments: every question or suggestion is its own comment that you answer with Quote reply. Once everything is answered, it posts a summary, and only after you accept it does it rewrite the issue's Context and Acceptance criteria.
2. `/create #<number>` builds the issue on branch `PW-<number>` in atomic commits and opens a pull request.
