"use client";

import type { ReactNode } from "react";
import { PageShell } from "@/components/PageShell";
import { DEFAULT_RULES } from "@/lib/game/rules";
import { DEFAULT_SETTINGS, useSettings, type Settings } from "@/lib/client/store";

function Choice<T extends string>({ value, options, onChange }: { value: T; options: [T, string][]; onChange: (v: T) => void }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {options.map(([v, label]) => (
        <button key={v} onClick={() => onChange(v)} className={`h-10 rounded-lg border px-3 text-xs font-semibold ${value === v ? "border-gold bg-gold text-ink" : "border-gold/25 hover:border-gold/60"}`}>
          {label}
        </button>
      ))}
    </div>
  );
}

function Row({ title, desc, children }: { title: string; desc: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3 border-b border-ivory/10 py-4 last:border-0 sm:flex-row sm:items-center sm:justify-between">
      <div className="max-w-sm">
        <div className="font-serif text-lg font-semibold">{title}</div>
        <div className="text-xs text-mist">{desc}</div>
      </div>
      {children}
    </div>
  );
}

export default function SettingsPage() {
  const [s, set] = useSettings();
  const upd = (patch: Partial<Settings>) => set({ ...s, ...patch });
  const rules = s.rules;
  return (
    <PageShell title="Settings" eyebrow="Preferences & rule variants">
      <section className="panel rounded-3xl px-5 py-2 sm:px-7">
        <Row title="Animations" desc="Reduce or disable card movement, dealing and reveal animations.">
          <Choice value={s.motion} options={[["full", "Full"], ["reduced", "Reduced"], ["off", "Off"]]} onChange={(motion) => upd({ motion })} />
        </Row>
        <Row title="AI speed" desc="How long AI players think before acting (single player).">
          <Choice value={s.aiSpeed} options={[["slow", "Relaxed"], ["normal", "Normal"], ["fast", "Fast"]]} onChange={(aiSpeed) => upd({ aiSpeed })} />
        </Row>
        <Row title="Tap twice to play" desc="First tap lifts a card, second tap plays it. Prevents accidental plays on touch screens.">
          <Choice value={s.confirmPlay ? "on" : "off"} options={[["off", "Off"], ["on", "On"]]} onChange={(v) => upd({ confirmPlay: v === "on" })} />
        </Row>
      </section>

      <h2 className="mt-8 font-serif text-2xl">Rule variants</h2>
      <p className="text-sm text-mist">Applied to new single-player matches and to rooms you host.</p>
      <section className="panel mt-3 rounded-3xl px-5 py-2 sm:px-7">
        <Row
          title="Trump card handling"
          desc="Reserve & return: the face-down card returns to the caller's hand when Trump is revealed. Playable indicator: the caller can play it straight from the Trump Area. Both keep 13 cards and 13 tricks."
        >
          <Choice value={rules.trumpCardMode} options={[["reserve-return", "Reserve & return"], ["playable-indicator", "Playable indicator"]]} onChange={(trumpCardMode) => upd({ rules: { ...rules, trumpCardMode } })} />
        </Row>
        <Row title="Defenders' target" desc="Complement: defenders need 13 − call (5 vs. a call of 8). Fixed: always 5.">
          <Choice value={rules.opponentTargetMode} options={[["complement", "13 − call"], ["fixed", "Always 5"]]} onChange={(opponentTargetMode) => upd({ rules: { ...rules, opponentTargetMode } })} />
        </Row>
        <Row title="First lead" desc="Who leads the first trick of each round.">
          <Choice value={rules.firstLead} options={[["left-of-dealer", "Left of dealer"], ["caller", "Caller"]]} onChange={(firstLead) => upd({ rules: { ...rules, firstLead } })} />
        </Row>
      </section>
      <div className="mt-6 text-center">
        <button onClick={() => set({ ...DEFAULT_SETTINGS, rules: DEFAULT_RULES })} className="btn-ghost rounded-xl px-5 py-2.5 text-sm">
          Restore defaults
        </button>
      </div>
    </PageShell>
  );
}
