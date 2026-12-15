"use client";

import { useEffect, useState } from "react";
import { Avatar, AVATAR_TONES } from "@/components/cards";
import { PageShell } from "@/components/PageShell";
import { api, useProfile } from "@/lib/client/store";

interface Match {
  won: boolean;
  mode: string;
}

export default function ProfilePage() {
  const [profile, setProfile] = useProfile();
  const [name, setName] = useState<string | null>(null);
  const [matches, setMatches] = useState<Match[] | null>(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    api<{ matches: Match[] }>("/api/history")
      .then((r) => setMatches(r.matches))
      .catch(() => setMatches([]));
  }, []);

  const displayName = name ?? profile.name;
  const wins = matches?.filter((m) => m.won).length ?? 0;
  const total = matches?.length ?? 0;

  return (
    <PageShell title="Profile" eyebrow="Your identity at the table">
      <div className="grid gap-4 md:grid-cols-[1fr_1.2fr]">
        <section className="panel flex flex-col items-center rounded-3xl p-6 text-center">
          <Avatar avatar={profile.avatar} size={96} />
          <div className="mt-4 font-serif text-3xl font-semibold">{profile.name}</div>
          <div className="mt-6 grid w-full grid-cols-3 gap-2">
            {[
              ["Matches", total],
              ["Wins", wins],
              ["Win rate", total ? `${Math.round((wins / total) * 100)}%` : "—"],
            ].map(([k, v]) => (
              <div key={k} className="rounded-xl border border-ivory/10 bg-ink/50 py-3">
                <div className="font-serif text-2xl font-bold">{matches === null ? "…" : v}</div>
                <div className="eyebrow !text-[9px]">{k}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="panel rounded-3xl p-6">
          <label className="eyebrow">Display name</label>
          <input
            value={displayName}
            maxLength={18}
            onChange={(e) => setName(e.target.value)}
            className="mt-2 h-12 w-full rounded-xl border border-gold/20 bg-ink px-4 text-lg outline-none focus:border-gold/60"
          />
          <div className="eyebrow mt-6">Emblem</div>
          <div className="mt-3 grid grid-cols-6 gap-2">
            {["S", "H", "D", "C"].flatMap((s) =>
              AVATAR_TONES.map((t) => {
                const id = `${s}-${t}`;
                return (
                  <button key={id} onClick={() => setProfile({ ...profile, avatar: id })} className={`grid place-items-center rounded-full p-0.5 ${profile.avatar === id ? "ring-2 ring-gold" : "opacity-70 hover:opacity-100"}`} aria-label={id}>
                    <Avatar avatar={id} size={40} />
                  </button>
                );
              }),
            )}
          </div>
          <button
            onClick={() => {
              setProfile({ ...profile, name: (displayName || "Player").trim().slice(0, 18) || "Player" });
              setName(null);
              setSaved(true);
              setTimeout(() => setSaved(false), 1500);
            }}
            className="btn-gold mt-6 h-12 w-full rounded-xl text-sm font-bold uppercase tracking-[0.2em]"
          >
            {saved ? "Saved ✓" : "Save profile"}
          </button>
          <p className="mt-3 text-xs text-mist">Your profile is stored on this device. Your device identity also lets you reconnect to multiplayer rooms.</p>
        </section>
      </div>
    </PageShell>
  );
}
