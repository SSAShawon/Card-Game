"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Avatar, PlayingCard } from "@/components/cards";
import { makeCard } from "@/lib/game/cards";
import { useAccount } from "@/lib/client/store";

const FAN = [makeCard("S", 14), makeCard("H", 13), makeCard("D", 12), makeCard("C", 11), makeCard("H", 10)];

export default function MainMenu() {
  const [account, , loaded] = useAccount();
  const [hasSaved, setHasSaved] = useState(false);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setHasSaved(!!localStorage.getItem("italy.sp.game"));
  }, []);

  return (
    <div className="relative min-h-dvh overflow-hidden bg-ink">
      {/* background */}
      <div className="absolute inset-0 bg-cover bg-center opacity-60" style={{ backgroundImage: "url(/images/hero.jpg)" }} />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(11,15,20,0.25)_0%,rgba(11,15,20,0.85)_65%,#0B0F14_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink to-transparent" />

      {/* top bar */}
      <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
        <span className="eyebrow hidden sm:inline">Est. card table · 4 players · 2 teams</span>
        <Link href="/profile" className="ml-auto flex items-center gap-2.5 rounded-full border border-gold/20 bg-ink/60 py-1 pl-1 pr-4 backdrop-blur transition hover:border-gold/50">
          {account ? (
            <>
              <Avatar avatar={account.avatar} size={32} />
              <span className="text-sm">{account.name}</span>
            </>
          ) : (
            <>
              <span className="grid h-8 w-8 place-items-center rounded-full bg-gold/15 text-lg leading-none text-gold">+</span>
              <span className="text-sm">{loaded ? "Create account" : "…"}</span>
            </>
          )}
        </Link>
      </header>

      <main className="relative z-10 mx-auto flex min-h-[calc(100dvh-80px)] max-w-6xl flex-col items-center justify-center px-5 pb-12 text-center">
        {/* card fan */}
        <div className="relative mb-6 h-[120px] w-[260px] sm:mb-8 sm:h-[150px] sm:w-[340px]">
          {FAN.map((c, i) => {
            const r = (i - 2) * 11;
            return (
              <div
                key={c.id}
                className="anim-float absolute bottom-0 left-1/2"
                style={{ ["--r" as string]: `${r}deg`, marginLeft: -38 + (i - 2) * 30, transformOrigin: "50% 120%", animationDelay: `${i * 0.35}s`, zIndex: i }}
              >
                <div className="anim-deal" style={{ animationDelay: `calc(${i * 90}ms * var(--m))` }}>
                  <PlayingCard card={c} width={76} />
                </div>
              </div>
            );
          })}
        </div>

        <h1 className="font-display text-[clamp(4rem,16vw,9.5rem)] font-bold leading-[0.9] tracking-[0.18em] text-ivory drop-shadow-[0_10px_40px_rgba(0,0,0,0.7)]">
          <span className="gold-text">ITALY</span>
        </h1>
        <div className="mt-4 flex items-center gap-4">
          <span className="hairline w-10 sm:w-20" />
          <p className="font-serif text-sm uppercase tracking-[0.45em] text-ivory/80 sm:text-base">The Classic Card Battle</p>
          <span className="hairline w-10 sm:w-20" />
        </div>

        <div className="mt-10 grid w-full max-w-xl gap-3 sm:grid-cols-2">
          <Link href="/single" className="btn-gold group flex flex-col items-center rounded-2xl px-6 py-4">
            <span className="font-display text-lg font-bold tracking-[0.18em]">Single Player</span>
            <span className="text-xs opacity-70">{hasSaved ? "Resume or start vs AI" : "You & an AI partner vs 2 AI"}</span>
          </Link>
          <Link href="/multiplayer" className="btn-ghost group flex flex-col items-center rounded-2xl px-6 py-4 backdrop-blur">
            <span className="font-display text-lg font-bold tracking-[0.18em] text-gold">Multiplayer</span>
            <span className="text-xs text-mist">Private rooms · 4 real players</span>
          </Link>
        </div>

        <nav className="mt-6 flex flex-wrap justify-center gap-2">
          {[
            ["How to Play", "/how-to-play"],
            ["Profile", "/profile"],
            ["Settings", "/settings"],
            ["Match History", "/history"],
          ].map(([label, href]) => (
            <Link key={href} href={href} className="rounded-full border border-ivory/10 bg-ink/50 px-4 py-2 text-sm text-ivory/80 backdrop-blur transition hover:border-gold/40 hover:text-gold">
              {label}
            </Link>
          ))}
        </nav>
      </main>
    </div>
  );
}
