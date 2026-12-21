"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Avatar } from "@/components/cards";
import { GameTable, type SeatInfo } from "@/components/game/GameTable";
import { aiDecide, DIFFICULTY_INFO } from "@/lib/game/ai";
import { applyAction, createGame, getActor, getView } from "@/lib/game/engine";
import { normalizeRules } from "@/lib/game/rules";
import type { Action, Difficulty, GameState } from "@/lib/game/types";
import { api, useAccount, useProfile, useSettings } from "@/lib/client/store";

const SAVE_KEY = "italy.sp.game";
const AI_SEATS: SeatInfo[] = [
  { name: "Marco", avatar: "S-ivory", isBot: true, connected: true },
  { name: "Giulia", avatar: "H-ruby", isBot: true, connected: true },
  { name: "Luca", avatar: "C-emerald", isBot: true, connected: true },
];
const SPEED = { slow: 1500, normal: 950, fast: 450 };

interface Saved {
  state: GameState;
  difficulty: Difficulty;
  recorded?: boolean;
}

export default function SinglePlayerPage() {
  const router = useRouter();
  const [profile] = useProfile();
  const [account] = useAccount();
  const hasAccount = !!account;
  const [settings, setSettings, loaded] = useSettings();
  const [game, setGame] = useState<Saved | null>(null);
  const [saved, setSaved] = useState<Saved | null>(null);
  const [difficulty, setDifficulty] = useState<Difficulty | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (raw) setSaved(JSON.parse(raw));
    } catch {
      localStorage.removeItem(SAVE_KEY);
    }
  }, []);

  const diff = difficulty ?? settings.difficulty;

  const start = () => {
    setSettings({ ...settings, difficulty: diff });
    const state = createGame([profile.name || "You", AI_SEATS[0].name, AI_SEATS[1].name, AI_SEATS[2].name], normalizeRules(settings.rules));
    setGame({ state, difficulty: diff });
  };

  // persist
  useEffect(() => {
    if (!game) return;
    if (game.state.phase === "gameOver" && game.recorded) localStorage.removeItem(SAVE_KEY);
    else localStorage.setItem(SAVE_KEY, JSON.stringify(game));
  }, [game]);

  // AI + timed transitions
  const gameRef = useRef(game);
  useEffect(() => {
    gameRef.current = game;
  }, [game]);
  useEffect(() => {
    if (!game) return;
    const st = game.state;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const fastMotion = settings.motion !== "full";
    if (st.phase === "play" && st.trick.winner !== null) {
      timer = setTimeout(() => {
        setGame((g) => (g && g.state.seq === st.seq ? { ...g, state: applyAction(g.state, null, { type: "collect" }) } : g));
      }, fastMotion ? 900 : 1500);
    } else if (st.phase === "gameOver" && !game.recorded) {
      const won = st.winner === 0;
      if (hasAccount) {
        api("/api/history", {
          json: { difficulty: game.difficulty, won, teamScore: st.scores[0], oppScore: st.scores[1], rounds: st.round, partner: st.names[2] },
        }).catch(() => undefined);
      }
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setGame({ ...game, recorded: true });
    } else {
      const actor = getActor(st);
      if (actor !== null && actor !== 0) {
        const delay = SPEED[settings.aiSpeed] * (st.phase === "play" ? 1 : 1.15) + Math.random() * 250;
        timer = setTimeout(() => {
          const cur = gameRef.current;
          if (!cur || cur.state.seq !== st.seq) return;
          const a = aiDecide(getView(cur.state, actor), cur.difficulty);
          if (!a) return;
          try {
            const next = applyAction(cur.state, actor, a);
            setGame({ ...cur, state: next });
          } catch (e) {
            console.error("AI action rejected", e);
          }
        }, delay);
      }
    }
    return () => clearTimeout(timer);
  }, [game, settings.aiSpeed, settings.motion, hasAccount]);

  const onAction = useCallback(async (a: Action) => {
    const cur = gameRef.current;
    if (!cur) return;
    const next = applyAction(cur.state, a.type === "nextRound" ? null : 0, a); // throws GameError on illegal move
    setGame({ ...cur, state: next });
  }, []);

  if (game) {
    const seats: SeatInfo[] = [{ name: game.state.names[0], avatar: profile.avatar, isBot: false, connected: true }, ...AI_SEATS];
    return (
      <GameTable
        view={getView(game.state, 0)}
        seats={seats}
        onAction={onAction}
        confirmPlay={settings.confirmPlay}
        mode="single"
        subtitle={`Round ${game.state.round} · ${DIFFICULTY_INFO[game.difficulty].label}`}
        onExit={() => {
          if (game.state.phase === "gameOver" || confirm("Leave the table? Your game is saved and can be resumed.")) router.push("/");
        }}
        onPlayAgain={() => {
          localStorage.removeItem(SAVE_KEY);
          setSaved(null);
          setGame(null);
        }}
        playAgainLabel="New match"
      />
    );
  }

  return (
    <div className="relative min-h-dvh overflow-x-hidden bg-ink">
      <div className="absolute inset-0 bg-cover bg-center opacity-25" style={{ backgroundImage: "url(/images/hero.jpg)" }} />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/85 to-ink" />
      <div className="relative mx-auto max-w-4xl px-4 py-6 sm:px-6">
        <div className="flex items-center justify-between">
          <Link href="/" className="btn-ghost rounded-full px-4 py-2 text-sm">
            ← Menu
          </Link>
          <span className="font-display text-xl tracking-[0.35em] text-gold">ITALY</span>
          <span className="w-[82px]" />
        </div>

        <div className="mt-8 text-center">
          <div className="eyebrow text-gold">Single Player</div>
          <h1 className="mt-1 font-serif text-4xl font-semibold sm:text-5xl">Take your seat</h1>
          <p className="mx-auto mt-2 max-w-lg text-sm text-mist">You and Giulia (Team A) face Marco and Luca (Team B). First team to 42 points wins.</p>
        </div>

        {saved && saved.state.phase !== "gameOver" && (
          <div className="panel anim-fade-up mx-auto mt-6 flex max-w-xl flex-col items-center gap-3 rounded-2xl p-4 sm:flex-row">
            <div className="flex-1 text-center sm:text-left">
              <div className="eyebrow text-gold">Match in progress</div>
              <div className="font-serif text-lg">
                Round {saved.state.round} · {DIFFICULTY_INFO[saved.difficulty].label} · {saved.state.scores[0]} – {saved.state.scores[1]}
              </div>
            </div>
            <button onClick={() => setGame(saved)} className="btn-gold rounded-xl px-6 py-3 text-sm font-bold uppercase tracking-[0.15em]">
              Resume
            </button>
          </div>
        )}

        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          {(Object.keys(DIFFICULTY_INFO) as Difficulty[]).map((d, i) => (
            <button
              key={d}
              onClick={() => setDifficulty(d)}
              className={`panel group rounded-2xl p-5 text-left transition ${diff === d ? "!border-gold shadow-[0_0_0_3px_rgba(214,180,106,.15)]" : "hover:!border-gold/40"}`}
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-lg tracking-[0.15em]">{DIFFICULTY_INFO[d].label}</span>
                <span className="flex gap-1">
                  {[0, 1, 2, 3].map((k) => (
                    <span key={k} className={`h-1.5 w-4 rounded-full ${k <= i ? "bg-gold" : "bg-ivory/15"}`} />
                  ))}
                </span>
              </div>
              <p className="mt-2 text-sm text-mist">{DIFFICULTY_INFO[d].blurb}</p>
            </button>
          ))}
        </div>

        <div className="panel mx-auto mt-6 flex max-w-xl items-center justify-center gap-4 rounded-2xl p-4">
          {[{ name: profile.name, avatar: profile.avatar, t: "A" }, { ...AI_SEATS[1], t: "A" }, { ...AI_SEATS[0], t: "B" }, { ...AI_SEATS[2], t: "B" }].map((p, i) => (
            <div key={i} className="text-center">
              <Avatar avatar={p.avatar} size={42} className="mx-auto" />
              <div className="mt-1 max-w-[70px] truncate text-xs">{p.name}</div>
              <div className={`text-[10px] ${p.t === "A" ? "text-gold" : "text-mist"}`}>Team {p.t}</div>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-6 max-w-xl">
          <button disabled={!loaded} onClick={start} className="btn-gold h-14 w-full rounded-2xl font-display text-lg font-bold tracking-[0.2em]">
            {saved && saved.state.phase !== "gameOver" ? "Start new match" : "Deal the cards"}
          </button>
          <p className="mt-3 text-center text-xs text-mist">
            Rule variants and AI speed can be changed in{" "}
            <Link href="/settings" className="text-gold underline-offset-4 hover:underline">
              Settings
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
