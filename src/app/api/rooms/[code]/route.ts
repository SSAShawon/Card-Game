import { clientIdFrom, errorResponse } from "@/lib/server/http";
import { getRoom } from "@/lib/server/rooms";

export const dynamic = "force-dynamic";

export async function GET(req: Request, ctx: { params: Promise<{ code: string }> }) {
  try {
    const { code } = await ctx.params;
    const cid = clientIdFrom(req);
    return Response.json(await getRoom(code, cid), { headers: { "cache-control": "no-store" } });
  } catch (e) {
    return errorResponse(e);
  }
}
