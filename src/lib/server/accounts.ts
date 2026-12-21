import { eq } from "drizzle-orm";
import { db } from "@/db";
import { players } from "@/db/schema";
import { RoomError } from "./errors";

export interface Account {
  id: string;
  name: string;
  avatar: string;
}

const NAME_MIN = 2;
const NAME_MAX = 18;
const AVATAR_RE = /^[SHDC]-[a-z]{2,10}$/;
const NAME_RE = /^[\p{L}\p{N} _.'-]+$/u;

export function cleanAccountName(input: unknown): string {
  const name = typeof input === "string" ? input.trim().replace(/\s+/g, " ") : "";
  if (name.length < NAME_MIN) throw new RoomError("Name must be at least 2 characters.", 400);
  if (name.length > NAME_MAX) throw new RoomError("Name must be at most 18 characters.", 400);
  if (!NAME_RE.test(name)) throw new RoomError("Name can only contain letters, numbers, spaces, and simple punctuation.", 400);
  return name;
}

export function cleanAvatar(input: unknown, fallback = "S-gold"): string {
  return typeof input === "string" && AVATAR_RE.test(input) ? input : fallback;
}

const nameKey = (name: string) => name.toLocaleLowerCase("en-US");

function toAccount(row: typeof players.$inferSelect): Account {
  return { id: row.id, name: row.name, avatar: row.avatar };
}

/**
 * Name-only accounts: the display name is the whole credential.
 * Submitting an existing name resumes that account; a new name creates one.
 */
export async function createOrResumeAccount(nameInput: unknown, avatarInput?: unknown): Promise<Account> {
  const name = cleanAccountName(nameInput);
  const key = nameKey(name);
  const avatar = typeof avatarInput === "string" ? cleanAvatar(avatarInput) : null;

  const existing = await db.select().from(players).where(eq(players.nameKey, key)).limit(1);
  if (existing.length) {
    let row = existing[0];
    if (avatar && avatar !== row.avatar) {
      const updated = await db
        .update(players)
        .set({ avatar, updatedAt: new Date() })
        .where(eq(players.id, row.id))
        .returning();
      row = updated[0] ?? row;
    }
    return toAccount(row);
  }

  try {
    const inserted = await db
      .insert(players)
      .values({ name, nameKey: key, avatar: avatar ?? "S-gold" })
      .returning();
    return toAccount(inserted[0]);
  } catch (e) {
    // Two requests raced to create the same name: resume the winner.
    const again = await db.select().from(players).where(eq(players.nameKey, key)).limit(1);
    if (again.length) return toAccount(again[0]);
    throw e;
  }
}

export async function getAccount(id: string): Promise<Account | null> {
  const rows = await db.select().from(players).where(eq(players.id, id)).limit(1);
  return rows.length ? toAccount(rows[0]) : null;
}

export async function requireAccount(id: string): Promise<Account> {
  const account = await getAccount(id);
  if (!account) throw new RoomError("Account not found. Create your account again.", 401);
  return account;
}

export async function updateAccount(id: string, input: { name?: unknown; avatar?: unknown }): Promise<Account> {
  const rows = await db.select().from(players).where(eq(players.id, id)).limit(1);
  if (!rows.length) throw new RoomError("Account not found. Create your account again.", 404);
  const current = rows[0];

  const name = input.name !== undefined ? cleanAccountName(input.name) : current.name;
  const key = nameKey(name);
  if (key !== current.nameKey) {
    const taken = await db.select({ id: players.id }).from(players).where(eq(players.nameKey, key)).limit(1);
    if (taken.length && taken[0].id !== id) throw new RoomError("That name is already taken.", 409);
  }
  const avatar = input.avatar !== undefined ? cleanAvatar(input.avatar, current.avatar) : current.avatar;

  try {
    const updated = await db
      .update(players)
      .set({ name, nameKey: key, avatar, updatedAt: new Date() })
      .where(eq(players.id, id))
      .returning();
    return toAccount(updated[0]);
  } catch (e) {
    const taken = await db.select({ id: players.id }).from(players).where(eq(players.nameKey, key)).limit(1);
    if (taken.length && taken[0].id !== id) throw new RoomError("That name is already taken.", 409);
    throw e;
  }
}
