"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { PageShell } from "@/components/PageShell";
import { DIFFICULTY_INFO } from "@/lib/game/ai";
import type { Difficulty } from "@/lib/game/types";
import { api, useProfile, useSettings } from "@/lib/client/store";

export default function MultiplayerPage() {
  const router = useRouter();
  const [profile, setProfile] = useProfile();
  const [settings] = useSettings();
  const [code, setCode] = useState("");
  const [bots, setBots] = useState<Difficulty>("medium");
  const [busy, setBusy] = useState<"create" | "join" | null>(null);
  const [error, setError] = useState<string | null>(null);

  const create = async () => {
    setBusy("create");
    setError(null);
    try {
      const v = await api<{ code: string }>("/api/rooms", { json: { name: profile.name, avatar: profile.avatar, difficulty: bots, config: settings.rules } });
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
      await api(`/api/rooms/${c}/join`, { json: { name: profile.name, avatar: profile.avatar } });
      router.push(`/room/${c}`);
    } catch (e) {
      setError((e as Error).message);
      setBusy(null);
    }
  };

  return (
    <PageShell title="Multiplayer" eyebrow="Private rooms · real-time">
      <div className="panel mb-5 flex flex-col gap-2 rounded-2xl p-4 sm:flex-row sm:items-center">
        <label className="eyebrow sm:w-40">Your table name</label>
        <input
          value={profile.name}
          maxLength={18}
          onChange={(e) => setProfile({ ...profile, name: e.target.value })}
          className="h-11 flex-1 rounded-xl border border-gold/20 bg-ink px-4 outline-none focus:border-gold/60"
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <section className="panel rounded-2xl p-5">
          <div className="eyebrow text-gold">Host</div>
          <h2 className="mt-1 font-serif text-2xl">Create a room</h2>
          <p className="mt-1 text-sm text-mist">Share the code with three friends. Empty seats can be filled with AI players.</p>
          <div className="mt-4">
            <div className="eyebrow mb-2">AI fill-in difficulty</div>
            <div className="grid grid-cols-4 gap-1.5">
              {(Object.keys(DIFFICULTY_INFO) as Difficulty[]).map((d) => (
                <button key={d} onClick={() => setBots(d)} className={`h-10 rounded-lg border text-xs font-semibold ${bots === d ? "border-gold bg-gold text-ink" : "border-gold/25 hover:border-gold/60"}`}>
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
          <p className="mt-1 text-sm text-mist">Lost connection? Rejoin the same room on this device to reclaim your seat.</p>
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
