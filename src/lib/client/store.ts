"use client";

import { useCallback, useEffect, useState } from "react";
import { DEFAULT_RULES } from "@/lib/game/rules";
import type { Difficulty, RulesConfig } from "@/lib/game/types";

export interface Profile {
  name: string;
  avatar: string; // "<Suit>-<tone>"
}

/** Name-only player account stored in Supabase. */
export interface Account {
  id: string;
  name: string;
  avatar: string;
}

export interface Settings {
  motion: "full" | "reduced" | "off";
  aiSpeed: "slow" | "normal" | "fast";
  confirmPlay: boolean;
  difficulty: Difficulty;
  rules: RulesConfig;
}

export const DEFAULT_PROFILE: Profile = { name: "Player", avatar: "S-gold" };
export const DEFAULT_SETTINGS: Settings = {
  motion: "full",
  aiSpeed: "normal",
  confirmPlay: false,
  difficulty: "medium",
  rules: DEFAULT_RULES,
};

const KEYS = { profile: "italy.profile", settings: "italy.settings", account: "italy.account" };
const EVT = "italy-store";
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    if (fallback && typeof fallback === "object" && !Array.isArray(fallback)) return { ...fallback, ...parsed };
    return parsed as T;
  } catch {
    return fallback;
  }
}

function write<T>(key: string, value: T) {
  localStorage.setItem(key, JSON.stringify(value));
  window.dispatchEvent(new CustomEvent(EVT, { detail: key }));
}

function readAccount(): Account | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(KEYS.account);
    if (!raw) return null;
    const a = JSON.parse(raw) as Partial<Account>;
    if (typeof a?.id === "string" && UUID_RE.test(a.id) && typeof a.name === "string" && typeof a.avatar === "string") {
      return { id: a.id, name: a.name, avatar: a.avatar };
    }
  } catch {
    // ignore corrupted storage
  }
  return null;
}

export function getAccount(): Account | null {
  return readAccount();
}

function useStored<T>(key: string, fallback: T): [T, (v: T) => void, boolean] {
  const [value, setValue] = useState<T>(fallback);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setValue(read(key, fallback));
    setLoaded(true);
    const h = (e: Event) => {
      if ((e as CustomEvent).detail === key) setValue(read(key, fallback));
    };
    window.addEventListener(EVT, h);
    return () => window.removeEventListener(EVT, h);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  const set = useCallback((v: T) => write(key, v), [key]);
  return [value, set, loaded];
}

export function useAccount(): [Account | null, (a: Account | null) => void, boolean] {
  const [account, setAccountState] = useState<Account | null>(null);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setAccountState(readAccount());
    setLoaded(true);
    const h = (e: Event) => {
      if ((e as CustomEvent).detail === KEYS.account) setAccountState(readAccount());
    };
    window.addEventListener(EVT, h);
    return () => window.removeEventListener(EVT, h);
  }, []);
  const setAccount = useCallback((a: Account | null) => {
    if (a) {
      localStorage.setItem(KEYS.account, JSON.stringify(a));
      // Keep the local single-player profile in sync with the account name/emblem.
      localStorage.setItem(KEYS.profile, JSON.stringify({ name: a.name, avatar: a.avatar }));
      window.dispatchEvent(new CustomEvent(EVT, { detail: KEYS.account }));
      window.dispatchEvent(new CustomEvent(EVT, { detail: KEYS.profile }));
    } else {
      localStorage.removeItem(KEYS.account);
      window.dispatchEvent(new CustomEvent(EVT, { detail: KEYS.account }));
    }
  }, []);
  return [account, setAccount, loaded];
}

export function useProfile() {
  const [account, , accountLoaded] = useAccount();
  const [local, setLocal, localLoaded] = useStored<Profile>(KEYS.profile, DEFAULT_PROFILE);
  const value: Profile = account ? { name: account.name, avatar: account.avatar } : local;
  return [value, setLocal, accountLoaded && localLoaded] as const;
}

export function useSettings() {
  const [s, set, loaded] = useStored<Settings>(KEYS.settings, DEFAULT_SETTINGS);
  const merged: Settings = { ...DEFAULT_SETTINGS, ...s, rules: { ...DEFAULT_RULES, ...(s.rules ?? {}) } };
  return [merged, set, loaded] as const;
}

export async function api<T>(path: string, init?: RequestInit & { json?: unknown }): Promise<T> {
  const account = readAccount();
  const res = await fetch(path, {
    ...init,
    method: init?.method ?? (init?.json !== undefined ? "POST" : "GET"),
    headers: {
      "content-type": "application/json",
      ...(account ? { "x-player-id": account.id } : {}),
      ...(init?.headers ?? {}),
    },
    body: init?.json !== undefined ? JSON.stringify(init.json) : init?.body,
    cache: "no-store",
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error((data as { error?: string }).error ?? `Request failed (${res.status})`);
  return data as T;
}
