/* End-to-end multiplayer test against a running server. Run: BASE=http://localhost:3000 npx tsx scripts/test-multiplayer.ts */
import { aiDecide } from "../src/lib/game/ai";
import type { PlayerView } from "../src/lib/game/types";

const BASE = process.env.BASE ?? "http://localhost:3000";
let checks = 0;
function ok(c: unknown, m: string) {
  if (!c) {
    console.error("✗", m);
    process.exit(1);
  }
  checks++;
}
async function call(pid: string | null, path: string, body?: unknown) {
  const r = await fetch(BASE + path, {
    method: body ? "POST" : "GET",
    headers: { "content-type": "application/json", ...(pid ? { "x-player-id": pid } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  });
  const j = await r.json();
  return { status: r.status, j };
}
async function createAccount(name: string) {
  const r = await fetch(BASE + "/api/account", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ name, avatar: "S-gold" }),
  });
  const j = await r.json();
  ok(r.status === 200 && /^[0-9a-f-]{36}$/i.test(j.player?.id ?? ""), `account ${name} created`);
  return j.player.id as string;
}

async function main() {
  const alice = await createAccount("Test-Alice");
  ok((await createAccount("Test-Alice")) === alice, "same name resumes the same account");

  const denied = await call(null, "/api/rooms", {});
  ok(denied.status === 401, "account is required to host");

  const ids = [alice, await createAccount("Test-Bob"), await createAccount("Test-Cara"), await createAccount("Test-Dino")];

  const c = await call(ids[0], "/api/rooms", { difficulty: "medium" });
  ok(c.status === 200 && c.j.code, "room created");
  const code = c.j.code as string;
  for (let i = 1; i < 4; i++) {
    const j = await call(ids[i], `/api/rooms/${code}/join`, {});
    ok(j.status === 200 && j.j.you === i, `player ${i} seated`);
  }
  const extra = await createAccount("Test-Extra");
  const full = await call(extra, `/api/rooms/${code}/join`, {});
  ok(full.status === 409, "5th player rejected");
  const early = await call(ids[0], `/api/rooms/${code}/action`, { type: "start" });
  ok(early.status === 400, "cannot start before ready");
  const notHost = await call(ids[1], `/api/rooms/${code}/action`, { type: "start" });
  ok(notHost.status >= 400, "non-host cannot start");
  for (const id of ids) await call(id, `/api/rooms/${code}/action`, { type: "ready", ready: true });
  const st = await call(ids[0], `/api/rooms/${code}/action`, { type: "start" });
  ok(st.status === 200 && st.j.status === "playing", "match started");

  let steps = 0;
  let rounds = 0;
  while (steps++ < 400) {
    const views: PlayerView[] = [];
    for (const id of ids) views.push((await call(id, `/api/rooms/${code}`)).j.game);
    // privacy
    for (let s = 0; s < 4; s++) {
      const v = views[s];
      ok(v.hand.length === v.handCounts[s], "own hand only");
      const others = JSON.stringify({ ...v, hand: [], completedTricks: [], trick: null, log: [] });
      for (let o = 0; o < 4; o++) if (o !== s) for (const card of views[o].hand) {
        const pub = v.trump?.revealed && v.trump.card?.id === card.id;
        if (!pub) ok(!others.includes(`"id":"${card.id}"`), "no leaked cards");
      }
      if (v.trump && !v.trump.revealed && v.trump.holder !== s) ok(v.trump.card === null, "hidden trump not sent");
    }
    const v0 = views[0];
    if (v0.phase === "roundEnd") {
      rounds++;
      ok(v0.completedTricks.length === 13, "13 tricks over the wire");
      break;
    }
    const actor = v0.turn;
    if (actor === null) {
      await new Promise((r) => setTimeout(r, 400));
      continue;
    }
    // wrong-seat action must be rejected
    const wrong = (actor + 1) % 4;
    const bad = await call(ids[wrong], `/api/rooms/${code}/action`, { type: "game", action: { type: "pass" } });
    ok(bad.status === 422, "out-of-turn action rejected by server");
    const a = aiDecide(views[actor], "medium")!;
    const r = await call(ids[actor], `/api/rooms/${code}/action`, { type: "game", action: a });
    ok(r.status === 200, `action accepted (${JSON.stringify(a)} ${JSON.stringify(r.j.error)})`);
  }
  ok(rounds === 1, "completed a full multiplayer round");

  // bots room
  const b = await call(ids[0], "/api/rooms", { difficulty: "hard" });
  const bc = b.j.code;
  for (const s of [1, 2, 3]) await call(ids[0], `/api/rooms/${bc}/action`, { type: "addBot", seat: s });
  await call(ids[0], `/api/rooms/${bc}/action`, { type: "ready", ready: true });
  const bs = await call(ids[0], `/api/rooms/${bc}/action`, { type: "start" });
  ok(bs.j.status === "playing", "bot room started");
  let moved = false;
  for (let i = 0; i < 30 && !moved; i++) {
    await new Promise((r) => setTimeout(r, 500));
    const v = (await call(ids[0], `/api/rooms/${bc}`)).j.game as PlayerView;
    if (v.bidding.history.length > 0 || v.turn === 0) moved = true;
  }
  ok(moved, "bots act server-side");
  console.log(`✓ multiplayer: ${checks} checks passed (room ${code})`);
}
main();
