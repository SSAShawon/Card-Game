# ITALY — The Classic Card Battle

A four-player, two-team trick-taking card game built for the web. Call a contract, choose a hidden physical Trump card, and play your team to **42 points**—against AI opponents or with friends in a private room.

## Features

- **Single player:** Play with an AI partner against two AI opponents, with four difficulty levels. Games can be resumed on the same browser.
- **Name-only accounts:** Create a player account with just a display name (no email or password) and an emblem. Entering the same name on another device resumes the account.
- **Private multiplayer rooms:** The host creates a room and shares its five-character code or invite link with up to three friends. Hosts can fill empty seats with AI players; players can reconnect by using the same account name.
- **Responsive game table:** A fanned hand on the felt, live team scores, trick and contract progress, and compact controls for short landscape screens.
- **Profile and preferences:** Edit your account name and emblem, adjust animation and AI speed, and select supported rule variants.
- **Match history:** Review completed matches and scores tied to your account.
- **In-app rules:** Open **How to Play** from the main menu for the full rules.

## How the game works

- Four players form two opposing teams: **Team A** sits in seats 1 and 3; **Team B** sits in seats 2 and 4. Aces are high.
- Each round deals **5, then 4, then 4 cards** to each player, with a calling stage after each deal. The standard minimums are 7 for the first call, 10 for the team call, and 10 for a Single Hand declaration.
- The caller chooses one of their cards as a face-down Trump indicator. Trump is revealed when needed; the selected card returns to the caller's hand when revealed under the default rule.
- Players follow the leading suit when able. After Trump is revealed, the highest Trump wins; otherwise, the highest card in the leading suit wins.
- A round has 13 tricks. Callers score their call if they meet it, or lose that amount if they fall short. Defenders need 5 tricks to avoid a SHOT. A successful Single Hand earns a 3-point bonus.
- The first team to reach **42 points** wins.

## Tech stack

- Next.js App Router, React, and TypeScript
- Tailwind CSS v4
- Supabase (PostgreSQL) with Drizzle ORM
- A shared TypeScript game engine and AI opponents

Single-player gameplay, settings, and resumable games are stored in the browser. Player accounts, multiplayer rooms, and match history live in Supabase Postgres and are accessed only through the Next.js server (server-authoritative game logic).

## Run locally

### Requirements

- Node.js 20.9 or newer
- npm
- A Supabase project for accounts, multiplayer rooms, match history, and the health endpoint

### 1. Install dependencies

```bash
npm ci
```

### 2. Configure Supabase (for server-backed features)

1. Create a project at [supabase.com](https://supabase.com).
2. Open **SQL Editor -> New query**, paste the contents of [`supabase/schema.sql`](./supabase/schema.sql), and run it. This creates `players`, `rooms`, and `match_history` with Row Level Security enabled (no public policies — only the server's direct connection can access them).
3. In **Project Settings -> Database -> Connection string**, copy the **Session pooler** connection string (port `5432`). It looks like:

   ```dotenv
   DATABASE_URL=postgresql://postgres.YOUR_PROJECT_REF:YOUR_PASSWORD@aws-0-YOUR_REGION.pooler.supabase.com:5432/postgres?sslmode=require
   ```

4. Copy `.env.example` to `.env.local` and set `DATABASE_URL` to that string (URL-encode any special characters in the password). The server connects with TLS automatically for `*.supabase.co` / `*.supabase.com` hosts.

Optional: if you prefer Drizzle Kit over the SQL editor, run `npx drizzle-kit push` after the environment is set.

Supabase is optional if you only want to play single-player against the AI. Accounts, multiplayer rooms, saved match history, and `/api/health` require a working `DATABASE_URL` and the schema above.

### 3. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Useful commands

```bash
npm run dev                         # Start the development server
npm run typecheck                   # TypeScript check
npm run lint                        # ESLint
npx tsx scripts/test-engine.ts      # Game engine, scoring, AI, and privacy tests
npm run build                       # Create a production build
npm run start                       # Serve the production build
```

For the multiplayer API integration test, start the app with a configured database, then run this in another terminal:

```bash
BASE=http://localhost:3000 npx tsx scripts/test-multiplayer.ts
```

The multiplayer test creates test rooms and writes data; run it against a development/test database, not production.

## Pages and API

| Path | Description |
| --- | --- |
| `/` | Main menu |
| `/single` | Single-player game setup and saved match resume |
| `/multiplayer` | Create or join a private room |
| `/room/[code]` | Room lobby and multiplayer match |
| `/how-to-play` | Full game rules |
| `/profile` | Display name, emblem, and match stats |
| `/settings` | Animation, AI speed, play confirmation, and rule variants |
| `/history` | Completed match history |

Server endpoints:

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Checks the database connection |
| `GET`, `POST`, `PATCH` | `/api/account` | Read, create/resume (by name), or update a player account |
| `GET`, `POST` | `/api/history` | Read recent matches or record a single-player result |
| `POST` | `/api/rooms` | Create a private room (host) |
| `GET` | `/api/rooms/[code]` | Read a room and the requesting player's view |
| `POST` | `/api/rooms/[code]/join` | Join a room |
| `POST` | `/api/rooms/[code]/action` | Send a lobby or game action |

Accounts are name-only: `POST /api/account` with a display name creates the player or resumes the existing account with that name, returning a player UUID. The browser API helper stores the account locally and sends its ID as the `x-player-id` header on every request.

## Project structure

```text
src/app/               Next.js pages and API routes
src/components/game/   Shared table and hand layout
src/lib/game/          Rules, card engine, scoring, and AI
src/lib/server/        Account, multiplayer room, and request handling
src/db/                Supabase Postgres connection and Drizzle schema
supabase/schema.sql    One-time Supabase table setup
scripts/               Engine and multiplayer test scripts
```

## Deployment notes

Set `DATABASE_URL` (Supabase connection string) in the hosting provider's environment variables and run `supabase/schema.sql` before using accounts, multiplayer, or history features. The production build uses `next/font/google` for Cinzel, Cormorant Garamond, and Inter, so the build environment needs access to Google Fonts; alternatively, the font setup can be changed to use locally hosted font files.
