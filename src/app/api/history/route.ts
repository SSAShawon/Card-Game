import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { matchHistory } from "@/db/schema";
import { requireAccount } from "@/lib/server/accounts";
import { errorResponse, playerIdFrom, readJson } from "@/lib/server/http";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  try {
    const pid = playerIdFrom(req);
    const rows = await db
      .select()
      .from(matchHistory)
      .where(eq(matchHistory.playerId, pid))
      .orderBy(desc(matchHistory.createdAt))
      .limit(50);
    return Response.json({ matches: rows });
  } catch (e) {
    return errorResponse(e);
  }
}

const int = (v: unknown, lo: number, hi: number) => {
  const n = Math.round(Number(v));
  return Number.isFinite(n) ? Math.max(lo, Math.min(hi, n)) : 0;
};

/** Records a completed single-player match (single-player runs locally in the browser). */
export async function POST(req: Request) {
  try {
    const player = await requireAccount(playerIdFrom(req));
    const b = await readJson(req);
    const diff = ["easy", "medium", "hard", "expert"].includes(String(b.difficulty)) ? String(b.difficulty) : null;
    await db.insert(matchHistory).values({
      playerId: player.id,
      mode: "single",
      difficulty: diff,
      won: !!b.won,
      teamScore: int(b.teamScore, -500, 500),
      oppScore: int(b.oppScore, -500, 500),
      rounds: int(b.rounds, 0, 200),
      partner: typeof b.partner === "string" ? b.partner.slice(0, 20) : null,
    });
    return Response.json({ ok: true });
  } catch (e) {
    return errorResponse(e);
  }
}
