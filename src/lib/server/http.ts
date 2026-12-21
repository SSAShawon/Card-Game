import { RoomError } from "./errors";

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function playerIdFrom(req: Request): string {
  const id = (req.headers.get("x-player-id") ?? "").trim();
  if (!UUID_RE.test(id)) throw new RoomError("Create your player account first.", 401);
  return id;
}

export function errorResponse(e: unknown) {
  if (e instanceof RoomError) return Response.json({ error: e.message }, { status: e.status });
  console.error(e);
  return Response.json({ error: "Server error. Please try again." }, { status: 500 });
}

export async function readJson(req: Request): Promise<Record<string, unknown>> {
  try {
    const b = await req.json();
    return b && typeof b === "object" ? (b as Record<string, unknown>) : {};
  } catch {
    return {};
  }
}
