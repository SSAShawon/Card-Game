import { requireAccount } from "@/lib/server/accounts";
import { errorResponse, playerIdFrom, readJson } from "@/lib/server/http";
import { createRoom } from "@/lib/server/rooms";
import type { RulesConfig } from "@/lib/game/types";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const player = await requireAccount(playerIdFrom(req));
    const body = await readJson(req);
    const view = await createRoom(player, body.difficulty, body.config as Partial<RulesConfig>);
    return Response.json(view);
  } catch (e) {
    return errorResponse(e);
  }
}
