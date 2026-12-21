"use client";

import { useState, type FormEvent } from "react";
import { Avatar, AVATAR_TONES } from "@/components/cards";
import { api, useAccount, type Account } from "@/lib/client/store";

export function AvatarPicker({ value, onChange }: { value: string; onChange: (avatar: string) => void }) {
  return (
    <div className="grid grid-cols-6 gap-2">
      {["S", "H", "D", "C"].flatMap((suit) =>
        AVATAR_TONES.map((tone) => {
          const id = `${suit}-${tone}`;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onChange(id)}
              className={`grid place-items-center rounded-full p-0.5 ${value === id ? "ring-2 ring-gold" : "opacity-70 hover:opacity-100"}`}
              aria-label={id}
            >
              <Avatar avatar={id} size={40} />
            </button>
          );
        }),
      )}
    </div>
  );
}

/**
 * Name-only account creation. Submitting an existing name resumes that account,
 * so the same name works on any device.
 */
export function AccountGate({
  title = "Create your player account",
  subtitle = "Just pick a name — no email or password. Use the same name on any device to get back to your seat.",
  onCreated,
}: {
  title?: string;
  subtitle?: string;
  onCreated?: (account: Account) => void;
}) {
  const [, setAccount] = useAccount();
  const [name, setName] = useState("");
  const [avatar, setAvatar] = useState("S-gold");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setError(null);
    try {
      const res = await api<{ player: Account }>("/api/account", { json: { name, avatar } });
      setAccount(res.player);
      onCreated?.(res.player);
    } catch (err) {
      setError((err as Error).message);
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} className="panel rounded-3xl p-6">
      <div className="eyebrow text-gold">Player account</div>
      <h2 className="mt-1 font-serif text-3xl font-semibold">{title}</h2>
      <p className="mt-2 text-sm text-mist">{subtitle}</p>

      <label className="eyebrow mt-6 block" htmlFor="account-name">
        Display name
      </label>
      <input
        id="account-name"
        value={name}
        maxLength={18}
        autoComplete="off"
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter your name"
        className="mt-2 h-12 w-full rounded-xl border border-gold/20 bg-ink px-4 text-lg outline-none placeholder:text-ivory/25 focus:border-gold/60"
      />

      <div className="eyebrow mt-5">Emblem</div>
      <div className="mt-3">
        <AvatarPicker value={avatar} onChange={setAvatar} />
      </div>

      {error && <p className="mt-4 rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-2 text-sm text-red-200">{error}</p>}

      <button type="submit" disabled={busy} className="btn-gold mt-6 h-12 w-full rounded-xl text-sm font-bold uppercase tracking-[0.2em]">
        {busy ? "Creating…" : "Continue"}
      </button>
    </form>
  );
}
