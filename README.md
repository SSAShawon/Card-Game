# ITALY — The Classic Card Battle

A four-player, two-team trick-taking card game built for the web. Call a contract, choose a hidden physical Trump card, and play your team to **42 points**—against AI opponents or with friends in a private room.

## Features

- **Single player:** Play with an AI partner against two AI opponents, with four difficulty levels. Games can be resumed on the same browser.
- **Private multiplayer rooms:** Create a room and share its five-character code or invite link. Hosts can fill empty seats with AI players; human players can reconnect from the same device.
- **Responsive game table:** A fanned hand on the felt, live team scores, trick and contract progress, and compact controls for short landscape screens.
- **Profile and preferences:** Choose a display name and emblem, adjust animation and AI speed, and select supported rule variants.
- **Match history:** Review completed matches and scores.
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
- PostgreSQL with Drizzle ORM
- A shared TypeScript game engine and AI opponents

Single-player gameplay, profile, settings, and resumable games are stored in the browser. Multiplayer rooms and match history use PostgreSQL.

## Run locally

### Requirements

- Node.js 20.9 or newer
- npm
- PostgreSQL for multiplayer rooms, match history, and the health endpoint

### 1. Install dependencies

```bash
npm ci
```

### 2. Configure PostgreSQL (for server-backed features)

Create a local database, for example:

```bash
createdb app_db
```

Create `.env.local` in the project root and set its connection string:

```dotenv
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/app_db
```

Apply the initial schema. The Drizzle schema is defined in `src/db/schema.ts`; this repository does not currently include a migration script, so the following SQL creates the required tables:

```bash
# Load DATABASE_URL from .env.local into this shell before running psql.
set -a
. ./.env.local
set +a
psql "$DATABASE_URL" <<'SQL'
CREATE TABLE IF NOT EXISTS rooms (
  code varchar(8) PRIMARY KEY,
  state jsonb NOT NULL,
  version integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS match_history (
  id serial PRIMARY KEY,
  client_id varchar(64) NOT NULL,
  mode varchar(16) NOT NULL,
  difficulty varchar(16),
  won boolean NOT NULL,
  team_score integer NOT NULL,
  opp_score integer NOT NULL,
  rounds integer NOT NULL,
  partner text,
  room_code varchar(8),
  created_at timestamptz NOT NULL DEFAULT now()
);
SQL
```

PostgreSQL is optional if you only want to play locally against the AI. Multiplayer rooms, saved match history, and `/api/health` require a working `DATABASE_URL` and the tables above.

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
| `GET`, `POST` | `/api/history` | Read recent matches or record a single-player result |
| `POST` | `/api/rooms` | Create a private room |
| `GET` | `/api/rooms/[code]` | Read a room and the requesting player's view |
| `POST` | `/api/rooms/[code]/join` | Join a room |
| `POST` | `/api/rooms/[code]/action` | Send a lobby or game action |

The browser API helper adds the device's client ID to room requests automatically.

## Project structure

```text
src/app/               Next.js pages and API routes
src/components/game/   Shared table and hand layout
src/lib/game/          Rules, card engine, scoring, and AI
src/lib/server/        Multiplayer room and request handling
src/db/                PostgreSQL connection and Drizzle schema
scripts/               Engine and multiplayer test scripts
```

## Deployment notes

Set `DATABASE_URL` in the hosting provider's environment variables and make sure the PostgreSQL tables have been created before using multiplayer or history features. The production build uses `next/font/google` for Cinzel, Cormorant Garamond, and Inter, so the build environment needs access to Google Fonts; alternatively, the font setup can be changed to use locally hosted font files.
