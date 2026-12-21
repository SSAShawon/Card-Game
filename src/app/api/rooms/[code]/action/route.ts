import { RoomError } from "@/lib/server/errors";
import { errorResponse, playerIdFrom, readJson } from "@/lib/server/http";
import { roomAction, type RoomAction } from "@/lib/server/rooms";

export const dynamic = "force-dynamic";

export async function POST(req: Request, ctx: { params: Promise<{ code: string }> }) {
  try {
    const { code } = await ctx.params;
    const pid = playerIdFrom(req);
    const body = await readJson(req);
    if (typeof body.type !== "string") throw new RoomError("Invalid action.");
    return Response.json(await roomAction(code, pid, body as unknown as RoomAction));
  } catch (e) {
    return errorResponse(e);
  }
}
