import { clientIdFrom, errorResponse, readJson } from "@/lib/server/http";
import { joinRoom } from "@/lib/server/rooms";

export const dynamic = "force-dynamic";

export async function POST(req: Request, ctx: { params: Promise<{ code: string }> }) {
  try {
    const { code } = await ctx.params;
    const cid = clientIdFrom(req);
    const body = await readJson(req);
    return Response.json(await joinRoom(code, cid, body.name, body.avatar));
  } catch (e) {
    return errorResponse(e);
  }
}
