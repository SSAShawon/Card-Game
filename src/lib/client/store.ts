"use client";

import { useCallback, useEffect, useState } from "react";
import { DEFAULT_RULES } from "@/lib/game/rules";
import type { Difficulty, RulesConfig } from "@/lib/game/types";

export interface Profile {
  name: string;
  avatar: string; // "<Suit>-<tone>"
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

const KEYS = { profile: "italy.profile", settings: "italy.settings", cid: "italy.clientId" };
const EVT = "italy-store";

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

export function getClientId(): string {
  let id = localStorage.getItem(KEYS.cid);
  if (!id || !/^[a-zA-Z0-9-]{8,64}$/.test(id)) {
    id =
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `p-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
    localStorage.setItem(KEYS.cid, id);
  }
  return id;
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

export function useProfile() {
  return useStored<Profile>(KEYS.profile, DEFAULT_PROFILE);
}

export function useSettings() {
  const [s, set, loaded] = useStored<Settings>(KEYS.settings, DEFAULT_SETTINGS);
  const merged: Settings = { ...DEFAULT_SETTINGS, ...s, rules: { ...DEFAULT_RULES, ...(s.rules ?? {}) } };
  return [merged, set, loaded] as const;
}

export async function api<T>(path: string, init?: RequestInit & { json?: unknown }): Promise<T> {
  const res = await fetch(path, {
    ...init,
    method: init?.method ?? (init?.json !== undefined ? "POST" : "GET"),
    headers: { "content-type": "application/json", "x-client-id": getClientId(), ...(init?.headers ?? {}) },
    body: init?.json !== undefined ? JSON.stringify(init.json) : init?.body,
    cache: "no-store",
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error((data as { error?: string }).error ?? `Request failed (${res.status})`);
  return data as T;
}
