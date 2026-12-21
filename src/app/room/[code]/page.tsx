"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { AccountGate } from "@/components/AccountGate";
import { Avatar } from "@/components/cards";
import { GameTable, type SeatInfo } from "@/components/game/GameTable";
import { DIFFICULTY_INFO } from "@/lib/game/ai";
import type { Action, Difficulty, Seat } from "@/lib/game/types";
import { api, useAccount, useSettings } from "@/lib/client/store";
import type { RoomView } from "@/lib/server/rooms";

export default function RoomPage() {
  const { code: rawCode } = useParams<{ code: string }>();
  const code = String(rawCode).toUpperCase();
  const router = useRouter();
  const [account, , accountLoaded] = useAccount();
  const [settings] = useSettings();
  const [room, setRoom] = useState<RoomView | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [fatal, setFatal] = useState<string | null>(null);
  const [online, setOnline] = useState(true);
  const [copied, setCopied] = useState(false);
  const versionRef = useRef(0);
  const joined = useRef(false);

  const accept = useCallback((v: RoomView) => {
    if (v.version >= versionRef.current) {
      versionRef.current = v.version;
      setRoom(v);
    }
  }, []);

  // join (or reconnect) once the player account is known
  useEffect(() => {
    if (!accountLoaded || !account || joined.current) return;
    joined.current = true;
    api<RoomView>(`/api/rooms/${code}`)
      .then((v) => {
        if (v.you === null && v.status === "lobby") return api<RoomView>(`/api/rooms/${code}/join`, { json: {} });
        return v;
      })
      .then(accept)
      .catch((e) => setFatal((e as Error).message));
  }, [accountLoaded, account, code, accept]);

  // polling loop
  useEffect(() => {
    if (!room || fatal) return;
    let alive = true;
    let timer: ReturnType<typeof setTimeout>;
    const tick = async () => {
      try {
        const v = await api<RoomView>(`/api/rooms/${code}`);
        if (!alive) return;
        accept(v);
        setOnline(true);
      } catch {
        if (alive) setOnline(false);
      }
      if (alive) timer = setTimeout(tick, document.hidden ? 3000 : room.status === "playing" ? 700 : 1200);
    };
    timer = setTimeout(tick, 700);
    return () => {
      alive = false;
      clearTimeout(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [!!room, room?.status, fatal, code, accept]);

  const send = useCallback(
    async (body: Record<string, unknown>) => {
      setError(null);
      try {
        const v = await api<RoomView>(`/api/rooms/${code}/action`, { json: body });
        accept(v);
        setOnline(true);
      } catch (e) {
        const msg = (e as Error).message;
        setError(msg);
        throw e;
      }
    },
    [code, accept],
  );

  const onGameAction = useCallback(async (a: Action) => send({ type: "game", action: a }), [send]);

  if (accountLoaded && !account) {
    return (
      <div className="grid min-h-dvh place-items-center bg-ink p-5">
        <div className="w-full max-w-lg">
          <div className="mb-4 text-center">
            <div className="font-display text-2xl tracking-[0.35em] text-gold">ITALY</div>
            <p className="mt-2 text-sm text-mist">Create a display name to join room {code}</p>
          </div>
          <AccountGate
            title={`Join room ${code}`}
            subtitle="Pick a display name to take your seat. No email or password needed."
            onCreated={() => {
              joined.current = false;
            }}
          />
          <div className="mt-4 text-center">
            <Link href="/multiplayer" className="text-sm text-mist hover:text-gold">
              ← Back to multiplayer
            </Link>
          </div>
        </div>
      </div>
    );
  }
  if (fatal) {
    return (
      <div className="grid min-h-dvh place-items-center bg-ink p-6 text-center">
        <div className="panel max-w-md rounded-3xl p-8">
          <div className="font-display text-2xl tracking-[0.2em] text-gold">ITALY</div>
          <p className="mt-4 font-serif text-2xl">Unable to join room {code}</p>
          <p className="mt-2 text-sm text-mist">{fatal}</p>
          <Link href="/multiplayer" className="btn-gold mt-6 inline-block rounded-xl px-6 py-3 text-sm font-bold uppercase tracking-wider">
            Back to multiplayer
          </Link>
        </div>
      </div>
    );
  }
  if (!room) {
    return (
      <div className="grid min-h-dvh place-items-center bg-ink">
        <div className="text-center">
          <div className="font-display text-3xl tracking-[0.35em] text-gold">ITALY</div>
          <div className="eyebrow mt-3 animate-pulse">Connecting to room {code}…</div>
        </div>
      </div>
    );
  }

  if (room.game && room.status !== "lobby" && room.you !== null) {
    const seats: SeatInfo[] = room.players.map((p, i) => ({
      name: p?.name ?? room.game!.names[i],
      avatar: p?.avatar ?? "S-onyx",
      isBot: !!p?.isBot,
      connected: p?.connected ?? false,
    }));
    return (
      <GameTable
        view={room.game}
        seats={seats}
        onAction={onGameAction}
        confirmPlay={settings.confirmPlay}
        mode="multi"
        connection={online ? "online" : "reconnecting"}
        error={null}
        subtitle={`Room ${room.code} · Round ${room.game.round}`}
        onExit={() => router.push("/")}
        onPlayAgain={room.isHost && room.status === "finished" ? () => void send({ type: "rematch" }).catch(() => undefined) : undefined}
        playAgainLabel="Rematch (lobby)"
      />
    );
  }

  if (room.status !== "lobby" && room.you === null) {
    return (
      <div className="grid min-h-dvh place-items-center bg-ink p-6 text-center">
        <div className="panel max-w-md rounded-3xl p-8">
          <p className="font-serif text-2xl">This match is already in progress</p>
          <p className="mt-2 text-sm text-mist">Only seated players can view their cards. Ask the host for a rematch to join the next match.</p>
          <Link href="/" className="btn-gold mt-6 inline-block rounded-xl px-6 py-3 text-sm font-bold uppercase">
            Main menu
          </Link>
        </div>
      </div>
    );
  }

  return <Lobby room={room} send={send} error={error} online={online} copied={copied} onCopy={() => {
    const link = `${location.origin}/room/${room.code}`;
    navigator.clipboard?.writeText(link).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }).catch(() => undefined);
  }} onLeave={async () => {
    await send({ type: "leave" }).catch(() => undefined);
    router.push("/multiplayer");
  }} />;
}

function Lobby({
  room,
  send,
  error,
  online,
  copied,
  onCopy,
  onLeave,
}: {
  room: RoomView;
  send: (b: Record<string, unknown>) => Promise<void>;
  error: string | null;
  online: boolean;
  copied: boolean;
  onCopy: () => void;
  onLeave: () => void;
}) {
  const me = room.you;
  const allFilled = room.players.every(Boolean);
  const allReady = room.players.every((p) => p && (p.isBot || p.ready));
  const myReady = me !== null && room.players[me]?.ready;
  const startReason = !room.isHost ? "Waiting for the host to start" : !allFilled ? "Fill all four seats (invite friends or add AI)" : !allReady ? "Waiting for all players to be ready" : null;
  const safe = (b: Record<string, unknown>) => void send(b).catch(() => undefined);

  const seatOrder: Seat[] = [0, 2, 1, 3];
  return (
    <div className="relative min-h-dvh overflow-x-hidden bg-ink">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(18,61,50,0.6),transparent_60%)]" />
      <div className="relative mx-auto max-w-5xl px-4 py-5 sm:px-6">
        <div className="flex items-center justify-between">
          <button onClick={onLeave} className="btn-ghost rounded-full px-4 py-2 text-sm">
            ← Leave
          </button>
          <span className="font-display text-xl tracking-[0.35em] text-gold">ITALY</span>
          <span className={`flex items-center gap-1.5 text-xs ${online ? "text-emerald-300/80" : "text-amber-300"}`}>
            <span className={`h-2 w-2 rounded-full ${online ? "bg-emerald-400" : "animate-pulse bg-amber-400"}`} />
            {online ? "Connected" : "Reconnecting"}
          </span>
        </div>

        <div className="mt-8 text-center">
          <div className="eyebrow text-gold">Private lobby · share this code</div>
          <button onClick={onCopy} className="group mt-2 inline-flex items-center gap-3 rounded-2xl border border-gold/30 bg-ink-2/80 px-6 py-3 transition hover:border-gold/70">
            <span className="font-display text-4xl font-bold tracking-[0.4em] text-ivory sm:text-5xl">{room.code}</span>
            <span className="text-xs text-mist group-hover:text-gold">{copied ? "Link copied!" : "Copy link"}</span>
          </button>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {[0, 1].map((team) => (
            <section key={team} className={`panel rounded-2xl p-4 ${team === 0 ? "!border-gold/35" : ""}`}>
              <div className="flex items-baseline justify-between">
                <h2 className={`font-display text-lg tracking-[0.2em] ${team === 0 ? "text-gold" : "text-ivory"}`}>Team {team === 0 ? "A" : "B"}</h2>
                <span className="text-xs text-mist">Seats {team === 0 ? "1 & 3" : "2 & 4"} · partners sit opposite</span>
              </div>
              <div className="mt-3 space-y-2">
                {seatOrder
                  .filter((s) => s % 2 === team)
                  .map((s) => {
                    const p = room.players[s];
                    return (
                      <div key={s} className={`flex items-center gap-3 rounded-xl border p-3 ${p?.isYou ? "border-gold/50 bg-gold/5" : "border-ivory/10 bg-ink/40"}`}>
                        <span className="w-12 text-[10px] uppercase tracking-widest text-mist">Seat {s + 1}</span>
                        {p ? (
                          <>
                            <div className="relative">
                              <Avatar avatar={p.avatar} size={38} />
                              {!p.connected && <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-ink bg-red-500" />}
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-1.5 truncate text-sm font-semibold">
                                {p.name}
                                {p.isYou && <span className="text-[10px] text-gold">(you)</span>}
                                {p.isHost && <span className="rounded bg-gold/15 px-1 text-[9px] uppercase text-gold">Host</span>}
                                {p.isBot && <span className="rounded bg-ivory/10 px-1 text-[9px] uppercase text-mist">AI · {DIFFICULTY_INFO[room.botDifficulty].label}</span>}
                              </div>
                              <div className={`text-xs ${p.ready ? "text-emerald-300" : "text-mist"}`}>{p.ready ? "✓ Ready" : p.connected ? "Not ready" : "Offline"}</div>
                            </div>
                            {p.isBot && room.isHost && (
                              <button onClick={() => safe({ type: "removeBot", seat: s })} className="btn-ghost rounded-lg px-2.5 py-1 text-xs">
                                Remove
                              </button>
                            )}
                            {p.isBot && me !== null && (
                              <button onClick={() => safe({ type: "sit", seat: s })} className="btn-ghost rounded-lg px-2.5 py-1 text-xs">
                                Take seat
                              </button>
                            )}
                          </>
                        ) : (
                          <div className="flex flex-1 items-center justify-end gap-2">
                            <span className="mr-auto text-sm italic text-mist">Empty seat</span>
                            {me !== null && (
                              <button onClick={() => safe({ type: "sit", seat: s })} className="btn-ghost rounded-lg px-3 py-1.5 text-xs">
                                Sit here
                              </button>
                            )}
                            {room.isHost && (
                              <button onClick={() => safe({ type: "addBot", seat: s })} className="btn-ghost rounded-lg px-3 py-1.5 text-xs">
                                + AI
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
              </div>
            </section>
          ))}
        </div>

        {room.isHost && (
          <div className="panel mt-4 flex flex-col gap-2 rounded-2xl p-4 sm:flex-row sm:items-center">
            <span className="eyebrow sm:w-44">AI difficulty</span>
            <div className="grid flex-1 grid-cols-4 gap-1.5">
              {(Object.keys(DIFFICULTY_INFO) as Difficulty[]).map((d) => (
                <button key={d} onClick={() => safe({ type: "setDifficulty", difficulty: d })} className={`h-9 rounded-lg border text-xs font-semibold ${room.botDifficulty === d ? "border-gold bg-gold text-ink" : "border-gold/25 hover:border-gold/60"}`}>
                  {DIFFICULTY_INFO[d].label}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="mx-auto mt-6 grid max-w-xl gap-3 sm:grid-cols-2">
          <button disabled={me === null} onClick={() => safe({ type: "ready", ready: !myReady })} className={`h-14 rounded-2xl text-sm font-bold uppercase tracking-[0.2em] ${myReady ? "btn-ghost !border-emerald-400/60 text-emerald-300" : "btn-ghost"}`}>
            {myReady ? "✓ Ready" : "I'm ready"}
          </button>
          <button disabled={!!startReason} onClick={() => safe({ type: "start" })} className="btn-gold h-14 rounded-2xl text-sm font-bold uppercase tracking-[0.2em]" title={startReason ?? "Start the match"}>
            Start match
          </button>
        </div>
        {startReason && <p className="mt-3 text-center text-xs text-mist">{startReason}</p>}
        {error && <p className="mx-auto mt-3 max-w-xl rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-2 text-center text-sm text-red-200">{error}</p>}
      </div>
    </div>
  );
}
