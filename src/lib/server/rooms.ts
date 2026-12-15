import { eq } from "drizzle-orm";
import { db } from "@/db";
import { matchHistory, rooms } from "@/db/schema";
import { aiDecide } from "@/lib/game/ai";
import { applyActionMut, createGame, GameError, getActor, getView } from "@/lib/game/engine";
import { normalizeRules } from "@/lib/game/rules";
import type { Action, Difficulty, GameState, PlayerView, RulesConfig, Seat } from "@/lib/game/types";

export interface RoomPlayer {
  clientId: string;
  name: string;
  avatar: string;
  ready: boolean;
  isBot: boolean;
  lastSeen: number;
}

export interface RoomState {
  code: string;
  hostId: string;
  players: (RoomPlayer | null)[];
  status: "lobby" | "playing" | "finished";
  game: GameState | null;
  config: RulesConfig;
  botDifficulty: Difficulty;
  recorded: boolean;
  createdAt: number;
}

export interface RoomSeatView {
  name: string;
  avatar: string;
  ready: boolean;
  isBot: boolean;
  connected: boolean;
  isHost: boolean;
  isYou: boolean;
}

export interface RoomView {
  code: string;
  status: RoomState["status"];
  you: Seat | null;
  isHost: boolean;
  players: (RoomSeatView | null)[];
  botDifficulty: Difficulty;
  config: RulesConfig;
  game: PlayerView | null;
  version: number;
  serverTime: number;
}

export type RoomAction =
  | { type: "sit"; seat: Seat }
  | { type: "ready"; ready: boolean }
  | { type: "addBot"; seat: Seat }
  | { type: "removeBot"; seat: Seat }
  | { type: "setDifficulty"; difficulty: Difficulty }
  | { type: "start" }
  | { type: "rematch" }
  | { type: "leave" }
  | { type: "game"; action: Action };

const BOT_NAMES = ["Marco", "Giulia", "Luca", "Sofia", "Matteo", "Chiara"];
const DIFFS: Difficulty[] = ["easy", "medium", "hard", "expert"];
const TRICK_PAUSE = 1500;
const ROUND_AUTO_NEXT = 20000;
const CONNECTED_MS = 8000;

export class RoomError extends Error {
  status: number;
  constructor(msg: string, status = 400) {
    super(msg);
    this.status = status;
  }
}

function cleanName(n: unknown): string {
  const s = typeof n === "string" ? n.trim().replace(/\s+/g, " ").slice(0, 18) : "";
  return s || "Player";
}
function cleanAvatar(a: unknown): string {
  return typeof a === "string" && /^[SHDC]-[a-z]{2,10}$/.test(a) ? a : "S-gold";
}

function genCode(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let c = "";
  for (let i = 0; i < 5; i++) c += chars[Math.floor(Math.random() * chars.length)];
  return c;
}

function seatOf(room: RoomState, clientId: string): Seat | null {
  const i = room.players.findIndex((p) => p && !p.isBot && p.clientId === clientId);
  return i < 0 ? null : (i as Seat);
}

export function toView(room: RoomState, clientId: string, version: number): RoomView {
  const now = Date.now();
  const you = seatOf(room, clientId);
  return {
    code: room.code,
    status: room.status,
    you,
    isHost: room.hostId === clientId,
    players: room.players.map((p, i) =>
      p
        ? {
            name: p.name,
            avatar: p.avatar,
            ready: p.ready,
            isBot: p.isBot,
            connected: p.isBot || now - p.lastSeen < CONNECTED_MS,
            isHost: !p.isBot && p.clientId === room.hostId,
            isYou: you === i,
          }
        : null,
    ),
    botDifficulty: room.botDifficulty,
    config: room.config,
    game: room.game && you !== null ? getView(room.game, you) : room.game ? spectatorSafe(room.game) : null,
    version,
    serverTime: now,
  };
}

/** Non-seated visitors get no private data at all. */
function spectatorSafe(g: GameState): PlayerView {
  const v = getView(g, 0);
  return {
    ...v,
    hand: [],
    trump: v.trump ? { ...v.trump, card: g.trump?.revealed ? v.trump.card : null } : null,
    legal: { bid: null, play: null, selectTrump: false },
  };
}

/** Advance timed transitions: trick collection, bot turns, auto next round. Returns true if changed. */
function advance(room: RoomState, now: number): boolean {
  const g = room.game;
  if (!g || room.status !== "playing") return false;
  let changed = false;
  for (let i = 0; i < 12; i++) {
    if (g.phase === "play" && g.trick.winner !== null) {
      if (now - (g.trick.completedAt ?? 0) >= TRICK_PAUSE) {
        applyActionMut(g, null, { type: "collect" });
        changed = true;
        continue;
      }
      break;
    }
    if (g.phase === "roundEnd") {
      if (now - g.lastActionAt >= ROUND_AUTO_NEXT) {
        applyActionMut(g, null, { type: "nextRound" });
        changed = true;
        continue;
      }
      break;
    }
    if (g.phase === "gameOver") break;
    const actor = getActor(g);
    if (actor === null) break;
    const p = room.players[actor];
    if (!p?.isBot) break;
    const delay = 850 + (g.seq % 4) * 180;
    if (now - g.lastActionAt < delay) break;
    const a = aiDecide(getView(g, actor), room.botDifficulty);
    if (!a) break;
    applyActionMut(g, actor, a);
    changed = true;
    // only one bot move per tick so players can follow the action
    break;
  }
  if (g.phase === "gameOver" && room.status === "playing") {
    room.status = "finished";
    changed = true;
  }
  return changed;
}

async function recordHistory(room: RoomState) {
  const g = room.game;
  if (!g || g.winner === null) return;
  const rowsToInsert = room.players
    .map((p, i) => ({ p, i }))
    .filter(({ p }) => p && !p.isBot)
    .map(({ p, i }) => {
      const team = i % 2;
      const partner = room.players[(i + 2) % 4];
      return {
        clientId: p!.clientId,
        mode: "multi",
        difficulty: null,
        won: g.winner === team,
        teamScore: g.scores[team],
        oppScore: g.scores[1 - team],
        rounds: g.round,
        partner: partner?.name ?? null,
        roomCode: room.code,
      };
    });
  if (rowsToInsert.length) await db.insert(matchHistory).values(rowsToInsert);
}

export async function createRoom(
  clientId: string,
  name: unknown,
  avatar: unknown,
  difficulty: unknown,
  config: Partial<RulesConfig> | undefined,
): Promise<RoomView> {
  const now = Date.now();
  for (let attempt = 0; attempt < 8; attempt++) {
    const code = genCode();
    const room: RoomState = {
      code,
      hostId: clientId,
      players: [
        { clientId, name: cleanName(name), avatar: cleanAvatar(avatar), ready: false, isBot: false, lastSeen: now },
        null,
        null,
        null,
      ],
      status: "lobby",
      game: null,
      config: normalizeRules(config),
      botDifficulty: DIFFS.includes(difficulty as Difficulty) ? (difficulty as Difficulty) : "medium",
      recorded: false,
      createdAt: now,
    };
    const inserted = await db
      .insert(rooms)
      .values({ code, state: room, version: 1 })
      .onConflictDoNothing()
      .returning({ code: rooms.code });
    if (inserted.length) return toView(room, clientId, 1);
  }
  throw new RoomError("Could not create a room, please retry.", 500);
}

async function withRoom<T>(
  code: string,
  fn: (room: RoomState) => { changed: boolean; result?: T },
): Promise<{ room: RoomState; version: number; result?: T }> {
  const normalized = code.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 8);
  const rec: { room: RoomState | null } = { room: null };
  const out = await db.transaction(async (tx) => {
    const rows = await tx.select().from(rooms).where(eq(rooms.code, normalized)).for("update");
    if (!rows.length) throw new RoomError("Room not found. Check the code and try again.", 404);
    const room = rows[0].state as RoomState;
    let version = rows[0].version;
    const { changed, result } = fn(room);
    const advanced = advance(room, Date.now());
    if (room.status === "finished" && !room.recorded && room.game?.winner !== null && room.game) {
      room.recorded = true;
      rec.room = room;
    }
    if (changed || advanced || rec.room) {
      version += 1;
      await tx.update(rooms).set({ state: room, version, updatedAt: new Date() }).where(eq(rooms.code, normalized));
    }
    return { room, version, result };
  });
  if (rec.room) await recordHistory(rec.room).catch(() => undefined);
  return out;
}

export async function getRoom(code: string, clientId: string): Promise<RoomView> {
  const { room, version } = await withRoom(code, (room) => {
    const s = seatOf(room, clientId);
    if (s !== null) {
      const p = room.players[s]!;
      const stale = Date.now() - p.lastSeen > 3000;
      p.lastSeen = Date.now();
      return { changed: stale };
    }
    return { changed: false };
  });
  return toView(room, clientId, version);
}

export async function joinRoom(code: string, clientId: string, name: unknown, avatar: unknown): Promise<RoomView> {
  const { room, version } = await withRoom(code, (room) => {
    const existing = seatOf(room, clientId);
    if (existing !== null) {
      const p = room.players[existing]!;
      p.lastSeen = Date.now();
      p.name = cleanName(name);
      p.avatar = cleanAvatar(avatar);
      return { changed: true };
    }
    if (room.status !== "lobby") throw new RoomError("This match has already started.", 409);
    const free = room.players.findIndex((p) => p === null);
    if (free < 0) throw new RoomError("Room is full.", 409);
    room.players[free] = {
      clientId,
      name: cleanName(name),
      avatar: cleanAvatar(avatar),
      ready: false,
      isBot: false,
      lastSeen: Date.now(),
    };
    return { changed: true };
  });
  return toView(room, clientId, version);
}

export async function roomAction(code: string, clientId: string, action: RoomAction): Promise<RoomView> {
  const { room, version } = await withRoom(code, (room) => {
    const me = seatOf(room, clientId);
    const isHost = room.hostId === clientId;
    if (me !== null) room.players[me]!.lastSeen = Date.now();
    const lobbyOnly = () => {
      if (room.status !== "lobby") throw new RoomError("Only available in the lobby.");
    };
    const validSeat = (s: unknown): Seat => {
      if (s !== 0 && s !== 1 && s !== 2 && s !== 3) throw new RoomError("Invalid seat.");
      return s;
    };
    switch (action.type) {
      case "sit": {
        lobbyOnly();
        const s = validSeat(action.seat);
        if (me === null) throw new RoomError("Join the room first.");
        const target = room.players[s];
        if (target && !target.isBot) throw new RoomError("Seat is taken.");
        const mine = room.players[me]!;
        room.players[me] = null;
        mine.ready = false;
        room.players[s] = mine;
        return { changed: true };
      }
      case "ready": {
        lobbyOnly();
        if (me === null) throw new RoomError("You are not seated.");
        room.players[me]!.ready = !!action.ready;
        return { changed: true };
      }
      case "addBot": {
        lobbyOnly();
        if (!isHost) throw new RoomError("Only the host can add bots.", 403);
        const s = validSeat(action.seat);
        if (room.players[s]) throw new RoomError("Seat is taken.");
        const used = new Set(room.players.map((p) => p?.name));
        const name = BOT_NAMES.find((n) => !used.has(n)) ?? "Bot";
        room.players[s] = { clientId: `bot-${s}`, name, avatar: ["S-ivory", "H-ruby", "C-emerald", "D-gold"][s], ready: true, isBot: true, lastSeen: Date.now() };
        return { changed: true };
      }
      case "removeBot": {
        lobbyOnly();
        if (!isHost) throw new RoomError("Only the host can remove bots.", 403);
        const s = validSeat(action.seat);
        if (!room.players[s]?.isBot) throw new RoomError("No bot in that seat.");
        room.players[s] = null;
        return { changed: true };
      }
      case "setDifficulty": {
        lobbyOnly();
        if (!isHost) throw new RoomError("Only the host can change bot difficulty.", 403);
        if (!DIFFS.includes(action.difficulty)) throw new RoomError("Invalid difficulty.");
        room.botDifficulty = action.difficulty;
        return { changed: true };
      }
      case "start": {
        lobbyOnly();
        if (!isHost) throw new RoomError("Only the host can start the match.", 403);
        if (room.players.some((p) => !p)) throw new RoomError("All four seats must be filled.");
        if (room.players.some((p) => p && !p.isBot && !p.ready)) throw new RoomError("All players must be ready.");
        room.game = createGame(room.players.map((p) => p!.name), room.config);
        room.status = "playing";
        room.recorded = false;
        return { changed: true };
      }
      case "rematch": {
        if (room.status !== "finished") throw new RoomError("The match is not finished.");
        if (!isHost) throw new RoomError("Only the host can start a rematch.", 403);
        room.status = "lobby";
        room.game = null;
        room.players.forEach((p) => p && !p.isBot && (p.ready = false));
        return { changed: true };
      }
      case "leave": {
        if (me === null) return { changed: false };
        if (room.status === "playing") throw new RoomError("You cannot leave a seat during a match — you can reconnect any time.");
        room.players[me] = null;
        if (isHost) {
          const nextHost = room.players.find((p) => p && !p.isBot);
          if (nextHost) room.hostId = nextHost.clientId;
        }
        return { changed: true };
      }
      case "game": {
        if (room.status === "lobby" || !room.game) throw new RoomError("The match has not started.");
        if (me === null) throw new RoomError("You are not seated in this match.", 403);
        const a = action.action;
        const allowed = ["bid", "pass", "selectTrump", "play", "reveal", "nextRound"];
        if (!a || !allowed.includes(a.type)) throw new RoomError("Invalid action.");
        try {
          applyActionMut(room.game, a.type === "nextRound" ? null : me, sanitizeAction(a));
        } catch (e) {
          if (e instanceof GameError) throw new RoomError(e.message, 422);
          throw e;
        }
        return { changed: true };
      }
      default:
        throw new RoomError("Unknown action.");
    }
  });
  return toView(room, clientId, version);
}

function sanitizeAction(a: Action): Action {
  switch (a.type) {
    case "bid":
      return { type: "bid", value: Number(a.value) };
    case "selectTrump":
      return { type: "selectTrump", cardId: String(a.cardId) };
    case "play":
      return { type: "play", cardId: String(a.cardId) };
    default:
      return { type: a.type } as Action;
  }
}
