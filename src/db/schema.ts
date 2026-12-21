import { boolean, integer, jsonb, pgTable, serial, text, timestamp, uuid, varchar } from "drizzle-orm/pg-core";

export const players = pgTable("players", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: varchar("name", { length: 24 }).notNull(),
  nameKey: varchar("name_key", { length: 24 }).notNull().unique(),
  avatar: varchar("avatar", { length: 16 }).notNull().default("S-gold"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const rooms = pgTable("rooms", {
  code: varchar("code", { length: 8 }).primaryKey(),
  state: jsonb("state").notNull(),
  version: integer("version").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const matchHistory = pgTable("match_history", {
  id: serial("id").primaryKey(),
  playerId: uuid("player_id")
    .notNull()
    .references(() => players.id, { onDelete: "cascade" }),
  mode: varchar("mode", { length: 16 }).notNull(),
  difficulty: varchar("difficulty", { length: 16 }),
  won: boolean("won").notNull(),
  teamScore: integer("team_score").notNull(),
  oppScore: integer("opp_score").notNull(),
  rounds: integer("rounds").notNull(),
  partner: text("partner"),
  roomCode: varchar("room_code", { length: 8 }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});
