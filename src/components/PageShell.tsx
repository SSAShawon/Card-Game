import Link from "next/link";
import type { ReactNode } from "react";

export function PageShell({ title, eyebrow, children, wide }: { title: string; eyebrow?: string; children: ReactNode; wide?: boolean }) {
  return (
    <div className="relative min-h-dvh overflow-x-hidden bg-ink">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(18,61,50,0.55),transparent_60%)]" />
      <header className="relative mx-auto flex max-w-5xl items-center justify-between px-4 py-5 sm:px-6">
        <Link href="/" className="btn-ghost rounded-full px-4 py-2 text-sm">
          ← Menu
        </Link>
        <Link href="/" className="font-display text-xl tracking-[0.35em] text-gold">
          ITALY
        </Link>
        <span className="w-[82px]" />
      </header>
      <main className={`relative mx-auto px-4 pb-16 sm:px-6 ${wide ? "max-w-5xl" : "max-w-3xl"}`}>
        {eyebrow && <div className="eyebrow text-gold">{eyebrow}</div>}
        <h1 className="mt-1 font-serif text-4xl font-semibold sm:text-5xl">{title}</h1>
        <div className="hairline my-6" />
        {children}
      </main>
    </div>
  );
}
