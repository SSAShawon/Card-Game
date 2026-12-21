"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AccountGate } from "@/components/AccountGate";
import { Avatar } from "@/components/cards";
import { PageShell } from "@/components/PageShell";
import { DIFFICULTY_INFO } from "@/lib/game/ai";
import type { Difficulty } from "@/lib/game/types";
import { api, useAccount, useSettings } from "@/lib/client/store";

export default function MultiplayerPage() {
  const router = useRouter();
  const [account, , accountLoaded] = useAccount();
  const [settings] = useSettings();
  const [code, setCode] = useState("");
  const [bots, setBots] = useState<Difficulty>("medium");
  const [busy, setBusy] = useState<"create" | "join" | null>(null);
  const [error, setError] = useState<string | null>(null);

  const create = async () => {
    setBusy("create");
    setError(null);
    try {
      const v = await api<{ code: string }>("/api/rooms", { json: { difficulty: bots, config: settings.rules } });
      router.push(`/room/${v.code}`);
    } catch (e) {
      setError((e as Error).message);
      setBusy(null);
    }
  };
  const join = async () => {
    const c = code.trim().toUpperCase();
    if (c.length < 4) {
      setError("Enter the 5-character room code.");
      return;
    }
    setBusy("join");
    setError(null);
    try {
      await api(`/api/rooms/${c}/join`, { json: {} });
      router.push(`/room/${c}`);
    } catch (e) {
      setError((e as Error).message);
      setBusy(null);
    }
  };

  if (!accountLoaded) {
    return (
      <PageShell title="Multiplayer" eyebrow="Private rooms · real-time">
        <p className="eyebrow animate-pulse">Loading…</p>
      </PageShell>
    );
  }

  if (!account) {
    return (
      <PageShell title="Multiplayer" eyebrow="Private rooms · real-time">
        <div className="max-w-xl">
          <AccountGate
            title="Create your account to play"
            subtitle="Pick a display name to host a room or join friends. No email or password needed."
          />
        </div>
      </PageShell>
    );
  }

  return (
    <PageShell title="Multiplayer" eyebrow="Private rooms · real-time">
      <div className="panel mb-5 flex items-center gap-3 rounded-2xl p-4">
        <Avatar avatar={account.avatar} size={40} />
        <div className="min-w-0 flex-1">
          <div className="eyebrow">Playing as</div>
          <div className="truncate font-serif text-lg font-semibold">{account.name}</div>
        </div>
        <Link href="/profile" className="btn-ghost rounded-lg px-3 py-1.5 text-xs">
          Change name
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <section className="panel rounded-2xl p-5">
          <div className="eyebrow text-gold">Host</div>
          <h2 className="mt-1 font-serif text-2xl">Create a room</h2>
          <p className="mt-1 text-sm text-mist">Share the 5-character code with up to three friends. Empty seats can be filled with AI players.</p>
          <div className="mt-4">
            <div className="eyebrow mb-2">AI fill-in difficulty</div>
            <div className="grid grid-cols-4 gap-1.5">
              {(Object.keys(DIFFICULTY_INFO) as Difficulty[]).map((d) => (
                <button
                  key={d}
                  onClick={() => setBots(d)}
                  className={`h-10 rounded-lg border text-xs font-semibold ${bots === d ? "border-gold bg-gold text-ink" : "border-gold/25 hover:border-gold/60"}`}
                >
                  {DIFFICULTY_INFO[d].label}
                </button>
              ))}
            </div>
          </div>
          <button onClick={create} disabled={!!busy} className="btn-gold mt-5 h-12 w-full rounded-xl text-sm font-bold uppercase tracking-[0.2em]">
            {busy === "create" ? "Creating…" : "Create room"}
          </button>
        </section>

        <section className="panel rounded-2xl p-5">
          <div className="eyebrow text-gold">Guest</div>
          <h2 className="mt-1 font-serif text-2xl">Join with a code</h2>
          <p className="mt-1 text-sm text-mist">Enter the code a host shared with you. Lost connection? Rejoin the same room to reclaim your seat.</p>
          <input
            value={code}
            onChange={(e) => setCode(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6))}
            onKeyDown={(e) => e.key === "Enter" && join()}
            placeholder="ABCDE"
            className="mt-4 h-14 w-full rounded-xl border border-gold/25 bg-ink text-center font-display text-2xl tracking-[0.5em] outline-none placeholder:text-ivory/15 focus:border-gold/70"
          />
          <button onClick={join} disabled={!!busy} className="btn-ghost mt-5 h-12 w-full rounded-xl text-sm font-bold uppercase tracking-[0.2em]">
            {busy === "join" ? "Joining…" : "Join room"}
          </button>
        </section>
      </div>
      {error && <p className="mt-4 rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">{error}</p>}
    </PageShell>
  );
}
