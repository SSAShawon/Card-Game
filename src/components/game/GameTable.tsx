"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Avatar, CardBack, PlayingCard, SuitIcon } from "@/components/cards";
import { HowToPlayContent } from "@/components/HowToPlayContent";
import { cardLongName, isRed, SUIT_NAME } from "@/lib/game/cards";
import { opponentTarget } from "@/lib/game/scoring";
import type { Action, Card, PlayerView, Seat, Team } from "@/lib/game/types";
import { handGeometry, useElementWidth, useViewportHeight } from "./useHandLayout";

export interface SeatInfo {
  name: string;
  avatar: string;
  isBot: boolean;
  connected: boolean;
}

type Pos = "bottom" | "left" | "top" | "right";
const POS: Pos[] = ["bottom", "left", "top", "right"];
const teamOf = (s: number): Team => (s % 2) as Team;
const TEAM_LABEL = ["Team A", "Team B"];

interface Props {
  view: PlayerView;
  seats: SeatInfo[];
  onAction: (a: Action) => Promise<void> | void;
  confirmPlay: boolean;
  mode: "single" | "multi";
  connection?: "online" | "reconnecting";
  error?: string | null;
  onExit: () => void;
  onPlayAgain?: () => void;
  playAgainLabel?: string;
  subtitle?: string;
}

export function GameTable(props: Props) {
  const { view, seats, onAction, confirmPlay, mode } = props;
  const me = view.seat;
  const posOf = (s: number): Pos => POS[(s - me + 4) % 4];
  const seatAt = (p: Pos): Seat => ((me + POS.indexOf(p)) % 4) as Seat;
  const name = (s: number) => seats[s]?.name ?? view.names[s];

  const [selected, setSelected] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);
  const [drawer, setDrawer] = useState(false);
  const [help, setHelp] = useState(false);

  // reset selection when the phase / turn changes
  const phaseKey = `${view.phase}-${view.turn}-${view.trick.plays.length}-${view.round}`;
  const [lastKey, setLastKey] = useState(phaseKey);
  if (lastKey !== phaseKey) {
    setLastKey(phaseKey);
    setSelected(null);
  }

  const act = async (a: Action) => {
    if (busy) return;
    setBusy(true);
    setLocalError(null);
    try {
      await onAction(a);
    } catch (e) {
      setLocalError(e instanceof Error ? e.message : "Action failed");
    } finally {
      setBusy(false);
    }
  };

  const myTurn = view.turn === me;
  const legalPlays = new Set(view.legal.play?.cards ?? []);
  const selectingTrump = view.legal.selectTrump;
  const shortActionRequired = view.phase !== "play" || !!view.legal.play?.canReveal;

  const onCardClick = (c: Card) => {
    if (busy) return;
    if (selectingTrump) {
      setSelected((s) => (s === c.id ? null : c.id));
      return;
    }
    if (view.legal.play && legalPlays.has(c.id)) {
      if (confirmPlay && selected !== c.id) {
        setSelected(c.id);
        return;
      }
      void act({ type: "play", cardId: c.id });
    } else if (view.legal.play) {
      setLocalError(view.legal.play.mustFollow ? `You must follow ${SUIT_NAME[view.trick.plays[0].card.suit]}.` : "That card can't be played.");
    }
  };

  /* ---------- toasts from the log ---------- */
  const [toasts, setToasts] = useState<{ id: number; text: string; kind: string }[]>([]);
  const lastLogId = useRef<number>(view.log.at(-1)?.id ?? 0);
  useEffect(() => {
    const fresh = view.log.filter((l) => l.id > lastLogId.current);
    if (!fresh.length) return;
    lastLogId.current = fresh[fresh.length - 1].id;
    const shown = fresh.filter((l) => l.kind !== "info" || fresh.length === 1).slice(-2);
    setToasts((t) => [...t, ...shown.map((l) => ({ id: l.id, text: l.text, kind: l.kind }))].slice(-3));
    const ids = shown.map((s) => s.id);
    const timer = setTimeout(() => setToasts((t) => t.filter((x) => !ids.includes(x.id))), 3200);
    return () => clearTimeout(timer);
  }, [view.log]);

  const error = localError ?? props.error ?? null;
  useEffect(() => {
    if (!localError) return;
    const t = setTimeout(() => setLocalError(null), 3500);
    return () => clearTimeout(t);
  }, [localError]);

  const trumpSuitPublic = view.trump?.revealed && view.trump.card ? view.trump.card.suit : null;
  const remaining = 13 - view.completedTricks.length;

  return (
    <div className="game-root flex min-h-dvh flex-col overflow-x-hidden bg-ink text-ivory xl:h-dvh xl:min-h-0">
      <TopBar
        view={view}
        name={name}
        onExit={props.onExit}
        onHelp={() => setHelp(true)}
        onInfo={() => setDrawer(true)}
        connection={props.connection}
        subtitle={props.subtitle}
      />

      <div className="game-main relative flex min-h-[360px] flex-1 sm:min-h-[420px] xl:min-h-0">
        {/* ---------------- TABLE ---------------- */}
        <main className="relative flex min-h-0 min-w-0 flex-1 flex-col">
          {/* A compact notice rail sits above the felt without taking space from the hand. */}
          <div aria-live="polite" className="relative z-30 flex min-h-8 shrink-0 flex-wrap content-start items-start gap-2 px-3 py-1 sm:px-5">
            {toasts.map((t) => (
              <div
                key={t.id}
                className={`anim-fade-up w-fit max-w-[min(320px,42vw)] whitespace-normal break-words rounded-xl border px-3 py-2 text-left text-[10px] leading-snug shadow-xl backdrop-blur sm:text-xs md:text-sm ${
                  t.kind === "reveal" || t.kind === "trump"
                    ? "border-gold/60 bg-[#1a160d]/95 text-gold"
                    : t.kind === "pass"
                      ? "border-ivory/20 bg-ink-2/95 text-mist"
                      : "border-gold/20 bg-ink-2/95 text-ivory"
                }`}
              >
                {t.text}
              </div>
            ))}
          </div>

          <div className="game-playfield relative min-h-[360px] flex-1 sm:min-h-[420px] xl:min-h-0">
            <div className="felt absolute inset-x-[1%] bottom-[3%] top-[10%] rounded-[36px] sm:inset-x-[3%] sm:top-[7%] md:inset-x-[4%] md:top-[3%] md:bottom-[1%] md:rounded-[50%/50%]" />

            {/* Trump area */}
            <div className="absolute left-[2%] top-[2%] z-20 sm:left-[2%] sm:top-[3%]">
              <TrumpArea view={view} name={name} onPlayIndicator={(id) => act({ type: "play", cardId: id })} />
            </div>

            {/* Contract + trick status */}
            <div className="absolute right-[2%] top-[2%] z-20 sm:right-[2%] sm:top-[3%]">
              <ContractBadge view={view} name={name} remaining={remaining} />
            </div>

            {/* Opponent & partner seats */}
            {(["top", "left", "right"] as Pos[]).map((p) => {
              const s = seatAt(p);
              return <SeatPlate key={p} pos={p} seat={s} view={view} info={seats[s]} name={name(s)} />;
            })}

            {/* Trick */}
            <TrickArea view={view} posOf={posOf} name={name} />

            {/* The player's cards fan across the near edge of the felt. */}
            <HandDock
              view={view}
              info={seats[me]}
              name={name(me)}
              selected={selected}
              onCardClick={onCardClick}
              myTurn={myTurn}
              selectingTrump={selectingTrump}
              legalPlays={legalPlays}
              error={error}
            />

            {/* Action dock overlays (bidding / trump selection) */}
            <div className={`action-dock-layer absolute inset-x-0 z-40 flex justify-center px-2 ${shortActionRequired ? "short-action-required" : ""}`} style={{ bottom: "clamp(190px, 27dvh, 270px)" }}>
              <ActionDock
                view={view}
                name={name}
                busy={busy}
                selected={selected}
                trumpSuitPublic={trumpSuitPublic}
                onAction={act}
              />
            </div>
          </div>
        </main>

        {/* ---------------- SIDEBAR (desktop) ---------------- */}
        <aside className="game-sidebar hidden min-h-0 w-[248px] shrink-0 flex-col gap-2 overflow-y-auto border-l border-gold/10 bg-ink-2/60 p-2 xl:flex">
          <SidePanel view={view} name={name} />
        </aside>
      </div>

      {/* Mobile / tablet info drawer */}
      {drawer && (
        <div className="fixed inset-0 z-[70] flex justify-end bg-black/60 xl:hidden" onClick={() => setDrawer(false)}>
          <div className="scroll-thin anim-fade flex h-full w-[min(340px,90vw)] flex-col gap-3 overflow-y-auto bg-ink-2 p-3" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <span className="eyebrow">Match details</span>
              <button className="btn-ghost rounded-lg px-3 py-1 text-sm" onClick={() => setDrawer(false)}>
                Close
              </button>
            </div>
            <SidePanel view={view} name={name} />
          </div>
        </div>
      )}

      {help && (
        <Modal onClose={() => setHelp(false)} title="How to Play">
          <div className="scroll-thin max-h-[65vh] overflow-y-auto pr-2">
            <HowToPlayContent compact />
          </div>
        </Modal>
      )}

      {view.phase === "roundEnd" && view.lastResult && (
        <RoundResultModal view={view} name={name} mode={mode} busy={busy} onNext={() => act({ type: "nextRound" })} />
      )}
      {view.phase === "gameOver" && (
        <GameOverModal view={view} name={name} onExit={props.onExit} onPlayAgain={props.onPlayAgain} playAgainLabel={props.playAgainLabel} />
      )}
    </div>
  );
}

/* =================================================================== TOP BAR */

function TopBar({
  view,
  name,
  onExit,
  onHelp,
  onInfo,
  connection,
  subtitle,
}: {
  view: PlayerView;
  name: (s: number) => string;
  onExit: () => void;
  onHelp: () => void;
  onInfo: () => void;
  connection?: "online" | "reconnecting";
  subtitle?: string;
}) {
  const myTeam = teamOf(view.seat);
  return (
    <header className="relative z-50 flex h-12 shrink-0 items-center gap-2 border-b border-gold/10 bg-ink-2/80 px-2 backdrop-blur sm:h-14 sm:px-4">
      <button onClick={onExit} className="btn-ghost grid h-9 w-9 place-items-center rounded-full text-sm" aria-label="Leave table" title="Leave table">
        ←
      </button>
      <div className="hidden min-w-0 sm:block">
        <div className="font-display text-lg leading-none tracking-[0.3em] text-gold">ITALY</div>
        <div className="mt-1 truncate text-[10px] uppercase tracking-[0.2em] text-mist">{subtitle ?? `Round ${view.round}`}</div>
      </div>
      <div role="group" aria-label={`Match scoreboard, first to ${view.config.targetScore}`} className="mx-auto flex min-w-0 items-center gap-1.5 sm:gap-2">
        {[0, 1].map((t) => (
          <div key={t} className={`flex min-w-[78px] items-center gap-1.5 rounded-lg border px-2 py-1 sm:min-w-[150px] sm:gap-2 sm:px-2.5 ${t === myTeam ? "border-gold/40 bg-gold/5" : "border-ivory/10 bg-ink/40"}`}>
            <div className="min-w-0 flex-1 text-left leading-tight">
              <div className={`truncate text-[8px] uppercase tracking-[0.14em] sm:text-[9px] sm:tracking-[0.16em] ${t === myTeam ? "text-gold" : "text-mist"}`}>
                {TEAM_LABEL[t]}
                {t === myTeam ? " · You" : ""}
              </div>
              <div className="hidden max-w-[150px] truncate text-[10px] text-mist md:block">
                {name(t)} & {name(t + 2)}
              </div>
            </div>
            <div key={view.scores[t]} className="anim-pop font-serif text-xl font-bold tabular-nums sm:text-2xl">
              {view.scores[t]}
            </div>
          </div>
        ))}
        <div className="hidden whitespace-nowrap text-[9px] uppercase tracking-[0.16em] text-mist sm:block">to {view.config.targetScore}</div>
      </div>
      {connection && (
        <span className={`hidden items-center gap-1.5 text-[11px] sm:flex ${connection === "online" ? "text-emerald-300/80" : "text-amber-300"}`}>
          <span className={`h-2 w-2 rounded-full ${connection === "online" ? "bg-emerald-400" : "animate-pulse bg-amber-400"}`} />
          {connection === "online" ? "Connected" : "Reconnecting…"}
        </span>
      )}
      <button onClick={onHelp} className="btn-ghost grid h-9 w-9 place-items-center rounded-full text-sm" aria-label="How to play" title="How to play">
        ?
      </button>
      <button onClick={onInfo} className="btn-ghost h-9 rounded-full px-3 text-xs xl:hidden" aria-label="Match details">
        Details
      </button>
    </header>
  );
}

/* =================================================================== SEATS */

function lastBidOf(view: PlayerView, seat: number): string | null {
  if (!["bid1", "bid2", "bid3"].includes(view.phase)) return null;
  const evs = view.bidding.history.filter((e) => e.seat === seat && e.stage === view.bidding.stage);
  const e = evs.at(-1);
  if (!e) return null;
  if (e.kind === "pass") return "PASS";
  return view.bidding.stage === 3 ? `SINGLE ${e.value}` : String(e.value);
}

function SeatPlate({ pos, seat, view, info, name }: { pos: Pos; seat: Seat; view: PlayerView; info?: SeatInfo; name: string }) {
  const turn = view.turn === seat;
  const team = teamOf(seat);
  const partner = team === teamOf(view.seat);
  const bid = lastBidOf(view, seat);
  const count = view.handCounts[seat];
  const holdsTrump = view.trump?.holder === seat && !view.trump.revealed;
  const isCaller = view.contract?.bidder === seat && view.phase !== "bid1";
  const selecting = view.phase === "trump" && view.trumpSelector === seat;

  const placement: Record<Pos, string> = {
    top: "left-1/2 top-[17%] -translate-x-1/2 md:top-[2%]",
    left: "left-[1%] top-[35%] -translate-y-1/2 sm:left-[2%] md:top-[46%]",
    right: "right-[1%] top-[35%] -translate-y-1/2 sm:right-[2%] md:top-[46%]",
    bottom: "",
  };

  return (
    <div className={`absolute z-20 flex flex-col items-center ${placement[pos]}`}>
      <div className={`relative flex items-center gap-2 rounded-2xl border bg-ink-2/90 py-1.5 pl-1.5 pr-3 shadow-xl backdrop-blur ${turn ? "turn-ring border-gold/70" : "border-ivory/10"}`}>
        <div className="relative">
          <Avatar avatar={info?.avatar ?? "S-onyx"} size={40} />
          {info && !info.connected && <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-ink-2 bg-red-500" title="Disconnected" />}
          {view.dealer === seat && (
            <span className="absolute -left-1 -top-1 grid h-4 w-4 place-items-center rounded-full bg-ivory text-[9px] font-bold text-ink" title="Dealer">
              D
            </span>
          )}
        </div>
        <div className="min-w-0 leading-tight">
          <div className="flex items-center gap-1.5">
            <span className="max-w-[78px] truncate text-[13px] font-semibold sm:max-w-[120px]">{name}</span>
            {info?.isBot && <span className="rounded bg-ivory/10 px-1 text-[8px] uppercase tracking-wider text-mist">AI</span>}
          </div>
          <div className="flex items-center gap-1.5 text-[10px] text-mist">
            <span className={`rounded px-1 font-semibold ${team === 0 ? "bg-gold/15 text-gold" : "bg-ivory/10 text-ivory/80"}`}>{team === 0 ? "A" : "B"}</span>
            <span>{partner ? "Partner" : "Opponent"}</span>
            <span className="hidden sm:inline">· {count} cards</span>
          </div>
        </div>
        {view.phase === "play" && (
          <div className="ml-1 text-center leading-none">
            <div className="font-serif text-lg font-bold tabular-nums">{view.tricksWon[seat]}</div>
            <div className="text-[8px] uppercase tracking-wider text-mist">tricks</div>
          </div>
        )}
        {bid && (
          <span
            key={bid}
            className={`anim-fade-up absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[10px] font-bold tracking-wider shadow-lg ${
              bid === "PASS" ? "border border-ivory/30 bg-ink text-mist line-through decoration-1" : "bg-gold text-ink"
            }`}
          >
            {bid}
          </span>
        )}
        {selecting && (
          <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-gold/50 bg-ink px-2 py-0.5 text-[10px] text-gold">Choosing trump…</span>
        )}
        {(holdsTrump || isCaller) && (
          <span className="absolute -right-2 -top-2 flex gap-1">
            {isCaller && (
              <span className="rounded-full bg-gold px-1.5 py-0.5 text-[9px] font-bold text-ink" title="Contract holder">
                {view.contract?.singleHand ? "SH" : "C"} {view.contract?.value}
              </span>
            )}
            {holdsTrump && (
              <span className="grid h-5 w-5 place-items-center rounded-full border border-gold/60 bg-ink" title="Holds the hidden trump card">
                <LockIcon className="h-3 w-3 text-gold" />
              </span>
            )}
          </span>
        )}
      </div>
      {/* card fan */}
      {count > 0 && (
        <div className={`mt-2 hidden md:flex ${pos === "top" ? "" : "flex-col"}`}>
          {Array.from({ length: Math.min(count, 13) }).map((_, i) => (
            <CardBack
              key={i}
              width={pos === "top" ? 32 : 36}
              style={pos === "top" ? { marginLeft: i ? -21 : 0 } : { marginTop: i ? -44 : 0, transform: "rotate(90deg) translateX(0)" }}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export function LockIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </svg>
  );
}

/* =================================================================== TRUMP AREA */

function TrumpArea({ view, name, onPlayIndicator }: { view: PlayerView; name: (s: number) => string; onPlayIndicator: (id: string) => void }) {
  const t = view.trump;
  const mine = t?.holder === view.seat;
  const w = "clamp(46px, min(7.5vw, 9dvh), 78px)";
  const playable = !!(t?.card && mine && view.legal.play?.cards.includes(t.card.id));
  return (
    <div className="flex items-center gap-2.5 rounded-2xl border border-gold/20 bg-ink/70 p-2 pr-3 shadow-xl backdrop-blur">
      <div className="relative" style={{ width: w, aspectRatio: "5/7" }}>
        {!t && (
          <div className="grid h-full w-full place-items-center rounded-md border border-dashed border-gold/30 text-center text-[8px] uppercase tracking-widest text-gold/50">
            Trump
          </div>
        )}
        {t && !t.revealed && (
          <div key={`hidden-${t.holder}-${view.round}`} className="anim-trump-place relative h-full w-full">
            {mine && t.card ? (
              <button
                disabled={!playable}
                onClick={() => playable && onPlayIndicator(t.card!.id)}
                className={`relative block h-full w-full ${playable ? "cursor-pointer" : "cursor-default"}`}
                title={playable ? "Play your trump indicator card" : "Your hidden trump card"}
              >
                <PlayingCard card={t.card} width={w} className="opacity-60 saturate-50" />
                <span className="absolute inset-0 grid place-items-center">
                  <span className="grid h-6 w-6 place-items-center rounded-full border border-gold/70 bg-ink/90">
                    <LockIcon className="h-3.5 w-3.5 text-gold" />
                  </span>
                </span>
              </button>
            ) : (
              <>
                <CardBack width={w} />
                <span className="absolute -bottom-1.5 -right-1.5 grid h-5 w-5 place-items-center rounded-full border border-gold/60 bg-ink">
                  <LockIcon className="h-3 w-3 text-gold" />
                </span>
              </>
            )}
          </div>
        )}
        {t && t.revealed && t.card && (
          <div key="revealed" className="anim-flip h-full w-full">
            {t.returned || t.played ? (
              <div className={`grid h-full w-full place-items-center rounded-md border border-gold/50 bg-ivory/95 ${isRed(t.card.suit) ? "text-[#b3262f]" : "text-ink"}`}>
                <SuitIcon suit={t.card.suit} className="h-1/2 w-1/2" />
              </div>
            ) : (
              <button disabled={!playable} onClick={() => playable && onPlayIndicator(t.card!.id)} className="block h-full w-full">
                <PlayingCard card={t.card} width={w} />
              </button>
            )}
          </div>
        )}
      </div>
      <div className="max-w-[96px] leading-tight sm:max-w-[118px]">
        <div className="eyebrow !text-[9px] !tracking-[0.22em] text-gold">Trump</div>
        {!t && <div className="mt-1 text-[11px] text-mist">{view.phase === "trump" ? `${name(view.trumpSelector ?? 0)} is choosing` : "Not set"}</div>}
        {t && !t.revealed && (
          <>
            <div className="mt-1 font-serif text-base font-semibold">{mine && t.card ? SUIT_NAME[t.card.suit] : "Hidden"}</div>
            <div className="text-[10px] text-mist">{mine ? "Hidden from others" : `Set by ${name(t.holder)}`}</div>
          </>
        )}
        {t && t.revealed && t.card && (
          <>
            <div className={`mt-1 font-serif text-base font-semibold ${isRed(t.card.suit) ? "text-[#e0757a]" : "text-ivory"}`}>{SUIT_NAME[t.card.suit]}</div>
            <div className="text-[10px] text-mist">Revealed{t.revealedBy !== null ? ` by ${name(t.revealedBy)}` : ""}</div>
          </>
        )}
      </div>
    </div>
  );
}

/* =================================================================== CONTRACT */

function ContractBadge({ view, name, remaining }: { view: PlayerView; name: (s: number) => string; remaining: number }) {
  const c = view.contract;
  const stageLabel: Record<string, string> = { bid1: "Stage 1 · Calling", trump: "Trump selection", bid2: "Stage 2 · Team call", bid3: "Stage 3 · Single Hand", play: "Playing", roundEnd: "Round over", gameOver: "Match over" };
  const callerTeam = c ? teamOf(c.bidder) : null;
  const teamTricks = [view.tricksWon[0] + view.tricksWon[2], view.tricksWon[1] + view.tricksWon[3]];
  return (
    <div className="min-w-[120px] rounded-2xl border border-gold/20 bg-ink/70 px-3 py-2 text-right shadow-xl backdrop-blur">
      <div className="eyebrow !text-[9px] !tracking-[0.22em]">{stageLabel[view.phase]}</div>
      {c ? (
        <>
          <div className="mt-0.5 flex items-baseline justify-end gap-1.5">
            <span className="font-serif text-2xl font-bold leading-none text-gold">{c.value}</span>
            <span className="text-[10px] uppercase tracking-wider text-mist">{c.singleHand ? "Single hand" : "Call"}</span>
          </div>
          <div className="max-w-[140px] truncate text-[11px] text-ivory/80">
            {name(c.bidder)} · {TEAM_LABEL[callerTeam!]}
          </div>
        </>
      ) : (
        <div className="mt-1 text-[11px] text-mist">No call yet</div>
      )}
      {view.phase === "play" && c && (
        <div className="mt-1.5 border-t border-ivory/10 pt-1.5 text-[11px] tabular-nums text-mist">
          <div>
            A {teamTricks[0]} · B {teamTricks[1]}
          </div>
          <div>{remaining} tricks left</div>
        </div>
      )}
    </div>
  );
}

/* =================================================================== TRICK */

function TrickArea({ view, posOf, name }: { view: PlayerView; posOf: (s: number) => Pos; name: (s: number) => string }) {
  const plays = view.trick.plays;
  const winner = view.trick.winner;
  const style = { "--tcw": "clamp(48px, min(9vw, 10dvh), 112px)" } as CSSProperties;
  const slot: Record<Pos, string> = {
    bottom: "left-1/2 bottom-0 -translate-x-1/2",
    top: "left-1/2 top-0 -translate-x-1/2",
    left: "left-0 top-1/2 -translate-y-1/2",
    right: "right-0 top-1/2 -translate-y-1/2",
  };
  const rot: Record<Pos, number> = { bottom: 2, top: -3, left: -8, right: 7 };
  if (view.phase !== "play") return null;
  return (
    <div className="absolute left-1/2 top-[52%] z-10 -translate-x-1/2 -translate-y-1/2 sm:top-[50%] md:top-[48%]" style={style}>
      <div className="relative" style={{ width: "calc(var(--tcw) * 3.1)", height: "calc(var(--tcw) * 2.75)" }}>
        {plays.length === 0 && (
          <div className="absolute inset-0 grid place-items-center text-center">
            <div className="text-[10px] uppercase tracking-[0.25em] text-gold/40">
              Trick {view.completedTricks.length + 1} / 13
              <div className="mt-1 normal-case tracking-normal text-ivory/40">{view.turn !== null ? `${name(view.turn)} leads` : ""}</div>
            </div>
          </div>
        )}
        {plays.map((p, i) => {
          const pos = posOf(p.seat);
          const isWinner = winner === p.seat;
          const anim = winner !== null ? `collect-${posOf(winner)}` : `play-${pos}`;
          return (
            <div key={p.card.id} className={`absolute ${slot[pos]}`} style={{ zIndex: i + 1 }}>
              <div className={anim}>
                <div style={{ transform: `rotate(${rot[pos]}deg)` }} className="relative">
                  <PlayingCard
                    card={p.card}
                    width="var(--tcw)"
                    style={isWinner ? { boxShadow: "0 0 0 2px #D6B46A, 0 0 24px rgba(214,180,106,.45)" } : undefined}
                  />
                  {p.trumpPower && (
                    <span className="absolute -right-1.5 -top-1.5 rounded-full bg-gold px-1.5 text-[8px] font-bold uppercase text-ink">Trump</span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
        {winner !== null && (
          <div className="anim-fade-up absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-gold/60 bg-ink/90 px-3 py-1 text-xs font-semibold text-gold shadow-xl">
            {name(winner)} wins
          </div>
        )}
      </div>
    </div>
  );
}

/* =================================================================== ACTION DOCK */

function ActionDock({
  view,
  name,
  busy,
  selected,
  trumpSuitPublic,
  onAction,
}: {
  view: PlayerView;
  name: (s: number) => string;
  busy: boolean;
  selected: string | null;
  trumpSuitPublic: string | null;
  onAction: (a: Action) => void;
}) {
  if (["bid1", "bid2", "bid3"].includes(view.phase)) return <BiddingPanel view={view} name={name} busy={busy} onAction={onAction} />;
  if (view.phase === "trump") return <TrumpSelectPanel view={view} name={name} busy={busy} selected={selected} onAction={onAction} />;
  if (view.phase === "play") {
    const opt = view.legal.play;
    const lead = view.trick.plays[0]?.card.suit;
    if (!opt) {
      if (view.trick.winner !== null || view.turn === null) return null;
      return (
        <div className="rounded-full border border-ivory/10 bg-ink-2/85 px-4 py-1.5 text-xs text-mist backdrop-blur">
          Waiting for <span className="text-ivory">{name(view.turn)}</span>…
        </div>
      );
    }
    return (
      <div className="anim-fade-up flex max-w-[95vw] flex-wrap items-center justify-center gap-2 rounded-2xl border border-gold/50 bg-ink-2/95 px-4 py-2 shadow-2xl backdrop-blur">
        <span className="h-2 w-2 animate-pulse rounded-full bg-gold" />
        <span className="text-sm">
          {!lead && <>Your lead — play any card</>}
          {lead && opt.mustFollow && (
            <>
              Follow suit: <b className={isRed(lead) ? "text-[#e0757a]" : ""}>{SUIT_NAME[lead]}</b>
            </>
          )}
          {lead && !opt.mustFollow && (
            <>
              No {SUIT_NAME[lead]} — play any card
              {trumpSuitPublic ? " (trumping is optional)" : opt.canReveal ? " or call for Trump" : ""}
            </>
          )}
        </span>
        {opt.canReveal && (
          <button disabled={busy} onClick={() => onAction({ type: "reveal" })} className="btn-gold flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold uppercase tracking-wider">
            <LockIcon className="h-3.5 w-3.5" /> Reveal Trump
          </button>
        )}
      </div>
    );
  }
  return null;
}

function BiddingPanel({ view, name, busy, onAction }: { view: PlayerView; name: (s: number) => string; busy: boolean; onAction: (a: Action) => void }) {
  const opt = view.legal.bid;
  const b = view.bidding;
  const stage = b.stage;
  const [choice, setChoice] = useState<number | null>(null);
  const min = opt?.min ?? 0;
  const value = choice !== null && choice >= min ? choice : min;

  const titles = { 1: "Individual Call", 2: "Team Call", 3: "Single Hand" } as const;
  const desc = {
    1: `5 cards each. Call how many tricks your team will win (min ${view.config.minBidStage1}). The winner picks the trump card.`,
    2: `9 cards each. Either teammate may raise for the team (min ${view.config.minBidStage2}). If the opponents pass, the call is final.`,
    3: `13 cards each. Declare a Single Hand: only your own tricks count. Success earns the call +${view.config.singleHandBonus}.`,
  }[stage];

  const highestLabel =
    stage === 3
      ? b.single
        ? `${b.single.value} · ${name(b.single.seat)} (single)`
        : view.contract
          ? `${view.contract.value} · ${name(view.contract.bidder)}`
          : "—"
      : b.highest !== null
        ? `${b.highest} · ${name(b.holder!)}`
        : "None yet";
  const minDisplay = opt ? (opt.canBid ? opt.min : "—") : stage === 1 ? Math.max(view.config.minBidStage1, (b.highest ?? 0) + 1) : stage === 2 ? Math.max(view.config.minBidStage2, (b.highest ?? 0) + 1) : view.config.minSingleHand;

  return (
    <div className={`short-action-panel panel anim-fade-up w-[min(560px,96vw)] rounded-2xl p-3 sm:p-4 ${opt ? "!border-gold/60" : ""}`}>
      <div className="short-action-head flex items-start justify-between gap-3">
        <div className="short-action-titles">
          <div className="eyebrow !text-[9px] text-gold">Stage {stage} of 3 · {titles[stage]}</div>
          <div className="short-action-title mt-0.5 font-serif text-xl font-semibold leading-tight sm:text-2xl">
            {opt ? (stage === 3 ? "Single Hand?" : "Your call") : `${name(view.turn ?? 0)} is deciding…`}
          </div>
        </div>
        <div className="short-action-stats flex gap-1.5 text-center">
          <Stat label="Highest" value={highestLabel} wide />
          <Stat label="Minimum" value={String(minDisplay)} />
        </div>
      </div>
      <p className="short-action-desc mt-1.5 hidden text-xs leading-snug text-mist sm:block">{desc}</p>

      {opt ? (
        <>
          {opt.canBid ? (
            <div className="short-action-choices mt-3 flex flex-wrap gap-1.5">
              {Array.from({ length: opt.max - opt.min + 1 }, (_, i) => opt.min + i).map((n) => (
                <button
                  key={n}
                  onClick={() => setChoice(n)}
                  className={`h-10 min-w-10 flex-1 rounded-lg border font-serif text-lg font-bold transition sm:h-11 ${
                    value === n ? "border-gold bg-gold text-ink shadow-[0_0_0_3px_rgba(214,180,106,.2)]" : "border-gold/30 text-ivory hover:border-gold/70"
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
          ) : (
            <p className="short-action-no-bid mt-3 rounded-lg bg-ink/50 px-3 py-2 text-xs text-mist">No higher call is possible — you can only pass.</p>
          )}
          <div className="short-action-buttons mt-3 grid grid-cols-2 gap-2">
            <button
              disabled={busy || !opt.canPass}
              onClick={() => onAction({ type: "pass" })}
              className="btn-pass h-12 rounded-xl text-sm font-bold uppercase tracking-[0.2em]"
              title={opt.forcedReason ?? "Pass"}
            >
              {stage === 3 ? "No · Pass" : "Pass"}
            </button>
            <button
              disabled={busy || !opt.canBid}
              onClick={() => onAction({ type: "bid", value })}
              className="btn-gold h-12 rounded-xl text-sm font-bold uppercase tracking-[0.14em]"
            >
              {stage === 3 ? `Single Hand ${value}` : stage === 2 ? `Team call ${value}` : `Call ${value}`}
            </button>
          </div>
          {opt.forcedReason && <p className="short-action-note mt-2 text-center text-xs text-amber-300/90">⚠ {opt.forcedReason} PASS is disabled.</p>}
        </>
      ) : (
        <div className="short-action-trail mt-3 flex items-center gap-2 text-xs text-mist">
          <BidTrail view={view} name={name} />
        </div>
      )}
    </div>
  );
}

function BidTrail({ view, name }: { view: PlayerView; name: (s: number) => string }) {
  const evs = view.bidding.history.filter((e) => e.stage === view.bidding.stage);
  if (!evs.length) return <span>Waiting for the first call. Pass and call buttons appear on your turn.</span>;
  return (
    <div className="flex flex-wrap gap-1.5">
      {evs.slice(-6).map((e, i) => (
        <span key={i} className={`rounded-full px-2 py-0.5 ${e.kind === "pass" ? "bg-ivory/5 text-mist" : "bg-gold/15 text-gold"}`}>
          {name(e.seat)}: {e.kind === "pass" ? "Pass" : e.value}
        </span>
      ))}
    </div>
  );
}

function Stat({ label, value, wide }: { label: string; value: string; wide?: boolean }) {
  return (
    <div className={`rounded-lg border border-ivory/10 bg-ink/60 px-2 py-1 ${wide ? "min-w-[92px] max-w-[150px]" : "min-w-[56px]"}`}>
      <div className="text-[8px] uppercase tracking-[0.2em] text-mist">{label}</div>
      <div className="truncate font-serif text-sm font-bold text-ivory">{value}</div>
    </div>
  );
}

function TrumpSelectPanel({ view, name, busy, selected, onAction }: { view: PlayerView; name: (s: number) => string; busy: boolean; selected: string | null; onAction: (a: Action) => void }) {
  const mine = view.legal.selectTrump;
  const card = view.hand.find((c) => c.id === selected) ?? null;
  if (!mine) {
    return (
      <div className="short-trump-wait-panel panel anim-fade-up flex items-center gap-3 rounded-2xl px-4 py-3">
        <CardBack width={34} />
        <div>
          <div className="eyebrow !text-[9px] text-gold">Trump selection</div>
          <div className="font-serif text-lg">{name(view.trumpSelector ?? 0)} is choosing a trump card…</div>
          <div className="text-xs text-mist">It will be placed face down. Its suit stays secret until Trump is first needed.</div>
        </div>
      </div>
    );
  }
  return (
    <div className="short-trump-panel panel anim-fade-up w-[min(560px,96vw)] rounded-2xl !border-gold/60 p-3 sm:p-4">
      <div className="short-trump-card-row flex items-center gap-3">
        <div className="short-trump-card-preview relative shrink-0" style={{ width: 52 }}>
          {card ? <PlayingCard key={card.id} card={card} width={52} className="anim-fade" /> : <div className="grid aspect-[5/7] w-[52px] place-items-center rounded-md border border-dashed border-gold/50 text-xl text-gold/60">?</div>}
        </div>
        <div className="min-w-0 flex-1">
          <div className="eyebrow !text-[9px] text-gold">You won the call · Choose your Trump card</div>
          <div className="font-serif text-lg leading-tight sm:text-xl">
            {card ? (
              <>
                {cardLongName(card)} → <b className={isRed(card.suit) ? "text-[#e0757a]" : ""}>{SUIT_NAME[card.suit]}</b> become Trump
              </>
            ) : (
              "Tap a card in your hand below"
            )}
          </div>
          <div className="short-trump-help text-[11px] leading-snug text-mist">
            The card is placed face down in the Trump Area and hidden from everyone.{" "}
            {view.config.trumpCardMode === "reserve-return" ? "It returns to your hand when Trump is revealed." : "You may play it from the Trump Area later."}
          </div>
        </div>
      </div>
      <button
        disabled={!card || busy}
        onClick={() => card && onAction({ type: "selectTrump", cardId: card.id })}
        className="short-trump-submit btn-gold mt-3 flex h-12 w-full items-center justify-center gap-2 rounded-xl text-sm font-bold uppercase tracking-[0.2em]"
      >
        <LockIcon className="h-4 w-4" /> {card ? "Set Trump" : "Select a card first"}
      </button>
    </div>
  );
}

/* =================================================================== HAND */

function HandDock({
  view,
  info,
  name,
  selected,
  onCardClick,
  myTurn,
  selectingTrump,
  legalPlays,
  error,
}: {
  view: PlayerView;
  info?: SeatInfo;
  name: string;
  selected: string | null;
  onCardClick: (c: Card) => void;
  myTurn: boolean;
  selectingTrump: boolean;
  legalPlays: Set<string>;
  error: string | null;
}) {
  const [ref, width] = useElementWidth<HTMLDivElement>();
  const viewportHeight = useViewportHeight();
  const hand = view.hand;
  const compactAction = view.phase !== "play" || !!view.legal.play?.canReveal;
  const g = handGeometry(width, hand.length, viewportHeight, compactAction);
  const playing = !!view.legal.play;
  const fanLift = viewportHeight > 0 && viewportHeight < 300 && hand.length <= 5
    ? Math.min(14, g.cardW * 0.18)
    : Math.min(48, g.cardW * 0.34);

  // Stagger cards that have not been seen this round without mutating refs during render.
  const [seen, setSeen] = useState<{ round: number; ids: Set<string> }>(() => ({ round: view.round, ids: new Set() }));
  const delays = useMemo(() => {
    const known = seen.round === view.round ? seen.ids : new Set<string>();
    const d: Record<string, number> = {};
    let k = 0;
    for (const c of hand) {
      if (!known.has(c.id)) d[c.id] = k++ * 70;
    }
    return d;
  }, [hand, seen, view.round]);
  const [delayMap, setDelayMap] = useState<Record<string, number>>({});
  useEffect(() => {
    const roundChanged = seen.round !== view.round;
    const ids = roundChanged ? new Set<string>() : new Set(seen.ids);
    let changed = roundChanged;
    for (const c of hand) {
      if (!ids.has(c.id)) {
        ids.add(c.id);
        changed = true;
      }
    }
    if (changed) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSeen({ round: view.round, ids });
    }
    if (Object.keys(delays).length) {
      setDelayMap((m) => ({ ...m, ...delays }));
    }
  }, [delays, hand, seen, view.round]);

  const bid = lastBidOf(view, view.seat);
  const team = teamOf(view.seat);
  const maxAngle = viewportHeight > 0 && viewportHeight < 300 ? 6 : viewportHeight > 0 && viewportHeight < 520 ? 7 : width < 640 ? 5 : 12;
  const status = selectingTrump ? "Choose trump" : playing ? "Your turn" : "Your call";

  return (
    <div className="pointer-events-none absolute inset-x-[1%] bottom-4 z-30 sm:inset-x-[3%] md:inset-x-[4%]">
      <div ref={ref} className="relative mx-auto w-full max-w-[1200px]" style={{ height: g.height + fanLift + 20 }}>
        {hand.map((c, i) => {
          const canPlay = playing && legalPlays.has(c.id);
          const clickable = selectingTrump || canPlay;
          const dim = playing && !canPlay;
          const isSel = selected === c.id;
          const spread = hand.length > 1 ? (i - (hand.length - 1) / 2) / ((hand.length - 1) / 2) : 0;
          const rotation = spread * maxAngle;
          const lift = (1 - Math.abs(spread)) * fanLift;
          return (
            <button
              key={c.id}
              onClick={() => onCardClick(c)}
              className={`hand-card pointer-events-auto absolute bottom-0 ${clickable ? "playable cursor-pointer" : "cursor-default"} ${isSel ? "selected" : ""} ${dim ? "dim" : ""}`}
              style={{ left: g.start + i * g.step, zIndex: i + 1 }}
              aria-label={cardLongName(c)}
            >
              <div className="hand-fan-card" style={{ transform: `translateY(${-lift}px) rotate(${rotation}deg)`, transformOrigin: "50% 100%" }}>
                <div className="anim-deal" style={{ animationDelay: `calc(${delayMap[c.id] ?? delays[c.id] ?? 0}ms * var(--m))` }}>
                  <PlayingCard card={c} width={g.cardW} />
                </div>
              </div>
            </button>
          );
        })}
        {hand.length === 0 && <div className="pointer-events-none grid h-full place-items-center text-xs text-mist">No cards in hand</div>}
        <div className={`pointer-events-none absolute bottom-2 left-1/2 z-[60] flex max-w-[min(96vw,560px)] -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border px-3 py-1.5 shadow-xl backdrop-blur ${myTurn ? "border-gold/60 bg-ink-2/95" : "border-ivory/20 bg-ink-2/95"}`}>
          <Avatar avatar={info?.avatar ?? "S-gold"} size={28} />
          <span className="max-w-[90px] truncate text-xs font-semibold">{name}</span>
          <span className={`rounded px-1 text-[10px] font-semibold ${team === 0 ? "bg-gold/15 text-gold" : "bg-ivory/10 text-ivory/80"}`}>{team === 0 ? "A" : "B"}</span>
          {view.dealer === view.seat && <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full bg-ivory text-[9px] font-bold text-ink">D</span>}
          {view.phase === "play" && <span className="text-[10px] text-mist">Tricks: <b className="text-ivory">{view.tricksWon[view.seat]}</b></span>}
          {bid && <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${bid === "PASS" ? "bg-ivory/10 text-mist" : "bg-gold text-ink"}`}>{bid}</span>}
          <span className="text-[10px] font-semibold text-gold">{myTurn ? status : `${hand.length} cards`}</span>
        </div>
        {error && (
          <div className="anim-fade-up pointer-events-none absolute -top-8 left-1/2 z-[70] -translate-x-1/2 whitespace-nowrap rounded-full border border-red-400/40 bg-[#2a1214] px-4 py-1.5 text-xs text-red-200 shadow-xl">{error}</div>
        )}
      </div>
    </div>
  );
}

/* =================================================================== SIDE PANEL */

function SidePanel({ view, name }: { view: PlayerView; name: (s: number) => string }) {
  const contract = view.contract;
  const teamTricks = [view.tricksWon[0] + view.tricksWon[2], view.tricksWon[1] + view.tricksWon[3]];
  const callerTeam = contract ? teamOf(contract.bidder) : null;
  const defenderTeam = callerTeam === null ? null : (1 - callerTeam) as Team;
  const defenderTarget = contract ? opponentTarget(contract.value, view.config) : null;
  const trumpLabel = !view.trump
    ? view.phase === "trump" ? `${name(view.trumpSelector ?? 0)} is choosing` : "Not set"
    : view.trump.revealed && view.trump.card
      ? `${SUIT_NAME[view.trump.card.suit]} · revealed`
      : view.trump.card
        ? `${SUIT_NAME[view.trump.card.suit]} · hidden`
        : "Hidden";

  return (
    <div className="flex min-w-0 flex-col gap-2">
      <section className="panel rounded-xl p-2.5">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="eyebrow !text-[9px] !tracking-[0.18em] text-gold">Round {view.round}</div>
            <div className="mt-1 truncate text-[11px]">
              <span className="text-mist">Dealer · </span><b>{name(view.dealer)}</b>
            </div>
          </div>
          <div className="shrink-0 text-right">
            <div className="eyebrow !text-[8px] !tracking-[0.12em]">Tricks left</div>
            <div className="font-serif text-lg font-bold tabular-nums">{13 - view.completedTricks.length}</div>
          </div>
        </div>
      </section>

      <section className="panel rounded-xl p-2.5">
        <div className="eyebrow mb-1.5 !text-[9px] !tracking-[0.18em] text-gold">{contract ? "Contract progress" : "Bidding"}</div>
        {contract && callerTeam !== null && defenderTeam !== null && defenderTarget !== null ? (
          <>
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="truncate text-xs font-semibold">{contract.singleHand ? "Single Hand" : "Call"} · {name(contract.bidder)}</div>
                <div className="text-[10px] text-mist">{TEAM_LABEL[callerTeam]} contract</div>
              </div>
              <div className="font-serif text-2xl font-bold leading-none text-gold">{contract.value}</div>
            </div>
            <div className="mt-2 space-y-1.5">
              <TrickProgressRow
                label={contract.singleHand ? `${name(contract.bidder)} · Single` : `${TEAM_LABEL[callerTeam]} · callers`}
                current={contract.singleHand ? view.tricksWon[contract.bidder] : teamTricks[callerTeam]}
                target={contract.value}
                team={callerTeam}
              />
              <TrickProgressRow label={`${TEAM_LABEL[defenderTeam]} · defenders`} current={teamTricks[defenderTeam]} target={defenderTarget} team={defenderTeam} />
            </div>
          </>
        ) : (
          <div className="text-xs text-mist">Waiting for the first call.</div>
        )}
      </section>

      <section className="panel flex items-center gap-2 rounded-xl p-2.5">
        <div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-gold/20 bg-ink/60 text-gold">
          {view.trump?.revealed && view.trump.card ? <SuitIcon suit={view.trump.card.suit} className="h-4 w-4" /> : <LockIcon className="h-4 w-4" />}
        </div>
        <div className="min-w-0">
          <div className="eyebrow !text-[9px] !tracking-[0.18em]">Trump</div>
          <div className="truncate text-xs font-medium">{trumpLabel}</div>
        </div>
      </section>
    </div>
  );
}

function TrickProgressRow({ label, current, target, team }: { label: string; current: number; target: number; team: Team }) {
  const percent = Math.max(0, Math.min(100, (current / target) * 100));
  return (
    <div>
      <div className="flex items-center justify-between gap-2 text-[10px]">
        <span className="truncate text-mist">{label}</span>
        <span className="shrink-0 font-semibold tabular-nums text-ivory">{current} / {target}</span>
      </div>
      <div className="mt-0.5 h-1 overflow-hidden rounded-full bg-ivory/10">
        <div className={`h-full rounded-full transition-all duration-500 ${team === 0 ? "bg-gold" : "bg-ivory/70"}`} style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}

/* =================================================================== MODALS */

export function Modal({ title, children, onClose, wide }: { title: string; children: ReactNode; onClose?: () => void; wide?: boolean }) {
  return (
    <div className="fixed inset-0 z-[80] grid place-items-center bg-black/70 p-3 backdrop-blur-sm" onClick={onClose}>
      <div className={`panel anim-fade-up w-full rounded-3xl p-5 sm:p-7 ${wide ? "max-w-2xl" : "max-w-lg"}`} onClick={(e) => e.stopPropagation()}>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-xl tracking-[0.15em] text-gold">{title}</h2>
          {onClose && (
            <button onClick={onClose} className="btn-ghost rounded-full px-3 py-1 text-sm">
              Close
            </button>
          )}
        </div>
        {children}
      </div>
    </div>
  );
}

function RoundResultModal({ view, name, mode, busy, onNext }: { view: PlayerView; name: (s: number) => string; mode: "single" | "multi"; busy: boolean; onNext: () => void }) {
  const r = view.lastResult!;
  const myTeam = teamOf(view.seat);
  const cols = [
    { team: r.callerTeam, role: r.contract.singleHand ? `Single Hand · ${name(r.contract.bidder)}` : "Callers", tricks: r.callerTricks, target: r.callerTarget, ok: r.callerSuccess, pts: r.callerPoints },
    { team: r.oppTeam, role: "Defenders", tricks: r.oppTricks, target: r.oppTarget, ok: r.oppSuccess, pts: r.oppPoints },
  ];
  return (
    <Modal title={`Round ${r.round} Complete`} wide>
      <p className="-mt-2 mb-4 text-sm text-mist">
        {name(r.contract.bidder)} {r.contract.singleHand ? "played a Single Hand of" : "called"} <b className="text-ivory">{r.contract.value}</b>.
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        {cols.map((c) => (
          <div key={c.role} className={`rounded-2xl border p-4 ${c.ok ? "border-gold/40 bg-gold/5" : "border-red-400/30 bg-red-500/5"}`}>
            <div className="eyebrow">{c.role}</div>
            <div className="mt-1 font-serif text-xl">
              {TEAM_LABEL[c.team]} {c.team === myTeam && <span className="text-sm text-mist">(you)</span>}
            </div>
            <div className="mt-3 flex items-end justify-between">
              <div>
                <div className="text-xs text-mist">Tricks / target</div>
                <div className="font-serif text-3xl font-bold tabular-nums">
                  {c.tricks}
                  <span className="text-lg text-mist"> / {c.target}</span>
                </div>
              </div>
              <div className={`font-serif text-3xl font-bold ${c.pts >= 0 ? "text-gold" : "text-red-300"}`}>
                {c.pts >= 0 ? "+" : ""}
                {c.pts}
              </div>
            </div>
            <div className={`mt-2 text-xs font-semibold uppercase tracking-wider ${c.ok ? "text-gold" : "text-red-300"}`}>
              {c.role === "Defenders" ? (c.ok ? "Avoided SHOT" : "SHOT") : c.ok ? "Made it" : "Fell short"}
              {c.ok && r.contract.singleHand && c.role !== "Defenders" ? ` · +${view.config.singleHandBonus} bonus` : ""}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-center gap-6 rounded-2xl bg-ink/50 py-3">
        {[0, 1].map((t) => (
          <div key={t} className="text-center">
            <div className="eyebrow">{TEAM_LABEL[t]}</div>
            <div className="font-serif text-3xl font-bold tabular-nums">{view.scores[t]}</div>
          </div>
        ))}
      </div>
      <button disabled={busy} onClick={onNext} className="btn-gold mt-5 h-12 w-full rounded-xl text-sm font-bold uppercase tracking-[0.2em]">
        Deal next round
      </button>
      {mode === "multi" && <p className="mt-2 text-center text-[11px] text-mist">Any player can deal. The next round starts automatically in a few seconds.</p>}
    </Modal>
  );
}

function GameOverModal({ view, name, onExit, onPlayAgain, playAgainLabel }: { view: PlayerView; name: (s: number) => string; onExit: () => void; onPlayAgain?: () => void; playAgainLabel?: string }) {
  const won = view.winner === teamOf(view.seat);
  const w = view.winner ?? 0;
  return (
    <div className="fixed inset-0 z-[90] grid place-items-center overflow-hidden bg-black/80 p-4 backdrop-blur">
      {won &&
        Array.from({ length: 36 }).map((_, i) => (
          <span
            key={i}
            className="confetti"
            style={{
              left: `${(i * 37) % 100}%`,
              background: i % 3 === 0 ? "#F5F0E6" : "#D6B46A",
              animationDuration: `${4 + (i % 5)}s`,
              animationDelay: `${(i % 7) * 0.4}s`,
              opacity: 0.8,
            }}
          />
        ))}
      <div className="panel anim-fade-up relative w-full max-w-md rounded-3xl p-7 text-center">
        <div className="eyebrow">Match complete · Round {view.round}</div>
        <h2 className={`mt-2 font-display text-4xl tracking-[0.12em] sm:text-5xl ${won ? "gold-text" : "text-ivory"}`}>{won ? "Victory" : "Defeat"}</h2>
        <div className="hairline my-4" />
        <p className="text-sm text-mist">
          {TEAM_LABEL[w]} — {name(w)} & {name(w + 2)} — reached {view.config.targetScore}.
        </p>
        <div className="my-5 flex items-center justify-center gap-8">
          {[0, 1].map((t) => (
            <div key={t}>
              <div className={`eyebrow ${t === w ? "text-gold" : ""}`}>{TEAM_LABEL[t]}</div>
              <div className={`font-serif text-5xl font-bold tabular-nums ${t === w ? "text-gold" : ""}`}>{view.scores[t]}</div>
            </div>
          ))}
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          {onPlayAgain && (
            <button onClick={onPlayAgain} className="btn-gold h-12 rounded-xl text-sm font-bold uppercase tracking-[0.15em]">
              {playAgainLabel ?? "Play again"}
            </button>
          )}
          <button onClick={onExit} className={`btn-ghost h-12 rounded-xl text-sm font-bold uppercase tracking-[0.15em] ${onPlayAgain ? "" : "sm:col-span-2"}`}>
            Main menu
          </button>
        </div>
        <Link href="/history" className="mt-4 inline-block text-xs text-mist underline-offset-4 hover:text-gold hover:underline">
          View match history
        </Link>
      </div>
    </div>
  );
}
