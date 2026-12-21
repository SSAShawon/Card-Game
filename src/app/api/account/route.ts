import { createOrResumeAccount, requireAccount, updateAccount } from "@/lib/server/accounts";
import { errorResponse, playerIdFrom, readJson } from "@/lib/server/http";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  try {
    const player = await requireAccount(playerIdFrom(req));
    return Response.json({ player }, { headers: { "cache-control": "no-store" } });
  } catch (e) {
    return errorResponse(e);
  }
}

/** Name-only account: creates a new player or resumes the existing one with that name. */
export async function POST(req: Request) {
  try {
    const body = await readJson(req);
    const player = await createOrResumeAccount(body.name, body.avatar);
    return Response.json({ player });
  } catch (e) {
    return errorResponse(e);
  }
}

export async function PATCH(req: Request) {
  try {
    const player = await updateAccount(playerIdFrom(req), await readJson(req));
    return Response.json({ player });
  } catch (e) {
    return errorResponse(e);
  }
}
