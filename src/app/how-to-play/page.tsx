import Link from "next/link";
import { HowToPlayContent } from "@/components/HowToPlayContent";
import { PageShell } from "@/components/PageShell";

export default function HowToPlayPage() {
  return (
    <PageShell title="How to Play" eyebrow="Rules of the table">
      <div className="panel rounded-3xl px-5 py-2 sm:px-8">
        <HowToPlayContent />
      </div>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link href="/single" className="btn-gold rounded-xl px-6 py-3 text-sm font-bold uppercase tracking-[0.15em]">
          Practice vs AI
        </Link>
        <Link href="/settings" className="btn-ghost rounded-xl px-6 py-3 text-sm font-bold uppercase tracking-[0.15em]">
          Rule variants
        </Link>
      </div>
    </PageShell>
  );
}
