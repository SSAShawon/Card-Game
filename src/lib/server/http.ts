import { RoomError } from "./rooms";

export function clientIdFrom(req: Request): string {
  const id = req.headers.get("x-client-id") ?? "";
  if (!/^[a-zA-Z0-9-]{8,64}$/.test(id)) throw new RoomError("Missing or invalid player identity.", 401);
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
