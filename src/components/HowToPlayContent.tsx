import type { ReactNode } from "react";
import { DEFAULT_RULES } from "@/lib/game/rules";

function Section({ n, title, children }: { n: string; title: string; children: ReactNode }) {
  return (
    <section className="border-b border-ivory/10 py-4 last:border-0">
      <div className="flex items-baseline gap-3">
        <span className="font-display text-sm text-gold">{n}</span>
        <h3 className="font-serif text-xl font-semibold">{title}</h3>
      </div>
      <div className="mt-2 space-y-1.5 pl-7 text-sm leading-relaxed text-ivory/80">{children}</div>
    </section>
  );
}

export function HowToPlayContent({ compact = false }: { compact?: boolean }) {
  const r = DEFAULT_RULES;
  return (
    <div className={compact ? "text-sm" : ""}>
      <Section n="I" title="Players & Teams">
        <p>Four players, two teams. <b className="text-gold">Team A</b>: seats 1 & 3. <b>Team B</b>: seats 2 & 4. Partners sit opposite each other.</p>
        <p>Standard 52-card deck. Ranking: A &gt; K &gt; Q &gt; J &gt; 10 &gt; 9 … &gt; 2.</p>
      </Section>
      <Section n="II" title="Three-stage deal & calling">
        <p><b>Stage 1 — 5 cards each.</b> Individual calling, minimum {r.minBidStage1}. Raise or PASS. If the first three players pass, the fourth player must call (PASS is disabled).</p>
        <p>The Stage 1 winner chooses a <b className="text-gold">physical Trump card</b> from their hand (see below).</p>
        <p><b>Stage 2 — 4 more cards (9 each).</b> Team calling, minimum {r.minBidStage2}. Either teammate may raise for their team; the other team may raise or PASS. When the opposing team has passed, the call is final. If the contract changes hands, the new caller chooses the Trump card and the old one returns to its owner.</p>
        <p><b>Stage 3 — final 4 cards (13 each).</b> Single Hand opportunity, minimum {r.minSingleHand}. Only the declarer&apos;s own tricks count. Success earns the call plus <b>{r.singleHandBonus} bonus points</b>.</p>
      </Section>
      <Section n="III" title="The hidden Trump card">
        <p>The caller taps one card from their hand and presses <b>SET TRUMP</b>. It is placed face down in the Trump Area — its suit becomes Trump for the whole round, and nobody else can see it.</p>
        <p>Trump is revealed the first time it is needed: when a player who cannot follow the leading suit presses <b>REVEAL TRUMP</b>. Before the reveal, no card has trump power.</p>
        <p>The indicator card is held in reserve: on reveal it returns to the caller&apos;s hand, so every player still plays exactly 13 cards over 13 tricks. (If the caller has no other card left, it is revealed automatically.)</p>
      </Section>
      <Section n="IV" title="Playing tricks">
        <p>Follow the leading suit if you can. If you cannot, play any card — trumping is optional, and overtrumping is optional too.</p>
        <p>The highest Trump wins the trick; otherwise the highest card of the leading suit wins. The trick winner leads next.</p>
      </Section>
      <Section n="V" title="Scoring">
        <p>Callers who win at least their call score <b>+call</b>; otherwise <b>−call</b>. Example: a call of 8 → 8+ tricks = +8, fewer = −8.</p>
        <p>Defenders must always win at least <b>5 tricks</b>, regardless of the call. Winning 5 or more avoids being SHOT and scores +5; fewer than 5 is a SHOT and scores −5.</p>
        <p>Single Hand success: call + {r.singleHandBonus}. First team to <b className="text-gold">{r.targetScore} points</b> wins the match.</p>
      </Section>
    </div>
  );
}
