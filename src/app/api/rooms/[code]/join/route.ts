import { requireAccount } from "@/lib/server/accounts";
import { errorResponse, playerIdFrom } from "@/lib/server/http";
import { joinRoom } from "@/lib/server/rooms";

export const dynamic = "force-dynamic";

export async function POST(req: Request, ctx: { params: Promise<{ code: string }> }) {
  try {
    const { code } = await ctx.params;
    const player = await requireAccount(playerIdFrom(req));
    return Response.json(await joinRoom(code, player));
  } catch (e) {
    return errorResponse(e);
  }
}
