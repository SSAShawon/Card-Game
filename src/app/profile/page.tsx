"use client";

import { useEffect, useState } from "react";
import { AccountGate, AvatarPicker } from "@/components/AccountGate";
import { Avatar } from "@/components/cards";
import { PageShell } from "@/components/PageShell";
import { api, useAccount, type Account } from "@/lib/client/store";

interface Match {
  won: boolean;
  mode: string;
}

export default function ProfilePage() {
  const [account, setAccount, loaded] = useAccount();
  const [matches, setMatches] = useState<Match[] | null>(null);
  const [name, setName] = useState<string | null>(null);
  const [avatar, setAvatar] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!account) return;
    let alive = true;
    api<{ matches: Match[] }>("/api/history")
      .then((r) => {
        if (alive) setMatches(r.matches);
      })
      .catch(() => {
        if (alive) setMatches([]);
      });
    return () => {
      alive = false;
    };
  }, [account]);

  if (!loaded) {
    return (
      <PageShell title="Profile" eyebrow="Your player account">
        <p className="eyebrow animate-pulse">Loading…</p>
      </PageShell>
    );
  }

  if (!account) {
    return (
      <PageShell title="Create account" eyebrow="Name-only · no password">
        <div className="max-w-xl">
          <AccountGate />
        </div>
      </PageShell>
    );
  }

  const displayName = name ?? account.name;
  const displayAvatar = avatar ?? account.avatar;
  const wins = matches?.filter((m) => m.won).length ?? 0;
  const total = matches?.length ?? 0;

  const save = async () => {
    if (saving) return;
    setSaving(true);
    setError(null);
    try {
      const res = await api<{ player: Account }>("/api/account", {
        method: "PATCH",
        json: { name: displayName, avatar: displayAvatar },
      });
      setAccount(res.player);
      setName(null);
      setAvatar(null);
      setSaved(true);
      setTimeout(() => setSaved(false), 1500);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setSaving(false);
    }
  };

  const signOut = () => {
    setAccount(null);
    setName(null);
    setAvatar(null);
    setMatches(null);
    setError(null);
  };

  return (
    <PageShell title="Profile" eyebrow="Your player account">
      <div className="grid gap-4 md:grid-cols-[1fr_1.2fr]">
        <section className="panel flex flex-col items-center rounded-3xl p-6 text-center">
          <Avatar avatar={displayAvatar} size={96} />
          <div className="mt-4 font-serif text-3xl font-semibold">{displayName}</div>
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
          <label className="eyebrow" htmlFor="profile-name">
            Display name
          </label>
          <input
            id="profile-name"
            value={displayName}
            maxLength={18}
            autoComplete="off"
            onChange={(e) => setName(e.target.value)}
            className="mt-2 h-12 w-full rounded-xl border border-gold/20 bg-ink px-4 text-lg outline-none focus:border-gold/60"
          />
          <div className="eyebrow mt-6">Emblem</div>
          <div className="mt-3">
            <AvatarPicker value={displayAvatar} onChange={setAvatar} />
          </div>
          {error && <p className="mt-4 rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-2 text-sm text-red-200">{error}</p>}
          <button
            onClick={save}
            disabled={saving}
            className="btn-gold mt-6 h-12 w-full rounded-xl text-sm font-bold uppercase tracking-[0.2em]"
          >
            {saved ? "Saved ✓" : saving ? "Saving…" : "Save profile"}
          </button>
          <button onClick={signOut} className="btn-ghost mt-3 h-10 w-full rounded-xl text-xs uppercase tracking-widest">
            Sign out on this device
          </button>
          <p className="mt-3 text-xs text-mist">
            Accounts are name-only. Enter the same display name on another device to resume your seat and match history.
          </p>
        </section>
      </div>
    </PageShell>
  );
}
