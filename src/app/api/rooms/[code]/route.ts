import { errorResponse, playerIdFrom } from "@/lib/server/http";
import { getRoom } from "@/lib/server/rooms";

export const dynamic = "force-dynamic";

export async function GET(req: Request, ctx: { params: Promise<{ code: string }> }) {
  try {
    const { code } = await ctx.params;
    const pid = playerIdFrom(req);
    return Response.json(await getRoom(code, pid), { headers: { "cache-control": "no-store" } });
  } catch (e) {
    return errorResponse(e);
  }
}
