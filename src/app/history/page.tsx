"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AccountGate } from "@/components/AccountGate";
import { PageShell } from "@/components/PageShell";
import { api, useAccount } from "@/lib/client/store";

interface Match {
  id: number;
  mode: string;
  difficulty: string | null;
  won: boolean;
  teamScore: number;
  oppScore: number;
  rounds: number;
  partner: string | null;
  roomCode: string | null;
  createdAt: string;
}

export default function HistoryPage() {
  const [account, , accountLoaded] = useAccount();
  const [matches, setMatches] = useState<Match[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!account) return;
    let alive = true;
    api<{ matches: Match[] }>("/api/history")
      .then((r) => {
        if (alive) setMatches(r.matches);
      })
      .catch((e) => {
        if (alive) setError((e as Error).message);
      });
    return () => {
      alive = false;
    };
  }, [account]);

  if (!accountLoaded) {
    return (
      <PageShell title="Match History" eyebrow="Your last 50 matches">
        <p className="eyebrow animate-pulse">Loading…</p>
      </PageShell>
    );
  }

  if (!account) {
    return (
      <PageShell title="Match History" eyebrow="Saved to your player account">
        <div className="max-w-xl">
          <AccountGate
            title="Create an account to track matches"
            subtitle="Completed single-player and multiplayer matches are saved under your display name."
          />
        </div>
      </PageShell>
    );
  }

  return (
    <PageShell title="Match History" eyebrow={`${account.name} · your last 50 matches`}>
      {error && <p className="rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">{error}</p>}
      {!matches && !error && <p className="eyebrow animate-pulse">Loading…</p>}
      {matches && matches.length === 0 && (
        <div className="panel rounded-3xl p-10 text-center">
          <p className="font-serif text-2xl">No matches yet</p>
          <p className="mt-1 text-sm text-mist">Completed matches (to 42 points) appear here.</p>
          <Link href="/single" className="btn-gold mt-5 inline-block rounded-xl px-6 py-3 text-sm font-bold uppercase tracking-wider">
            Play now
          </Link>
        </div>
      )}
      <div className="space-y-2">
        {matches?.map((m) => (
          <div key={m.id} className={`panel flex items-center gap-4 rounded-2xl p-4 ${m.won ? "!border-gold/40" : ""}`}>
            <div className={`grid h-12 w-12 shrink-0 place-items-center rounded-full font-display text-sm font-bold ${m.won ? "bg-gold text-ink" : "bg-ivory/10 text-mist"}`}>{m.won ? "WIN" : "LOSS"}</div>
            <div className="min-w-0 flex-1">
              <div className="font-serif text-lg">
                {m.mode === "single" ? `Single player · ${m.difficulty ? m.difficulty[0].toUpperCase() + m.difficulty.slice(1) : ""}` : `Multiplayer · Room ${m.roomCode}`}
              </div>
              <div className="text-xs text-mist">
                {new Date(m.createdAt).toLocaleString()} · {m.rounds} rounds{m.partner ? ` · partner ${m.partner}` : ""}
              </div>
            </div>
            <div className="text-right font-serif text-2xl font-bold tabular-nums">
              <span className={m.won ? "text-gold" : ""}>{m.teamScore}</span>
              <span className="text-mist"> – {m.oppScore}</span>
            </div>
          </div>
        ))}
      </div>
    </PageShell>
  );
}
