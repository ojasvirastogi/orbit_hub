import { Flame, Sparkles } from "lucide-react";
import { BentoCard } from "@/components/bento-card";

type HeroTileProps = {
  studentName: string;
  streakDays: number;
  id?: string;
};

export function HeroTile({ studentName, streakDays, id }: HeroTileProps) {
  return (
    <BentoCard id={id} className="min-h-[20rem] scroll-mt-6 p-6 md:col-span-2 xl:col-span-2">
      <section className="flex h-full flex-col justify-between gap-8">
        <header>
          <span className="inline-flex items-center gap-2 rounded-full border border-teal-200/20 bg-teal-300/10 px-3 py-1 text-xs font-medium text-teal-100">
            <Sparkles size={14} aria-hidden="true" />
            Next lesson ready
          </span>
          <h1 className="mt-6 max-w-xl text-4xl font-semibold leading-tight text-white md:text-5xl">
            Welcome back, {studentName}
          </h1>
          <p className="mt-4 max-w-lg text-sm leading-6 text-slate-300">
            Your dashboard is tuned for today&apos;s progress: short wins, steady focus, and
            courses that keep momentum visible.
          </p>
        </header>

        <section className="flex items-end justify-between gap-4">
          <section aria-label="Daily streak" className="flex items-center gap-3">
            <span className="grid size-12 place-items-center rounded-lg bg-orange-300/15 text-orange-200">
              <Flame size={24} aria-hidden="true" />
            </span>
            <section>
              <p className="text-3xl font-semibold text-white">{streakDays}</p>
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">day streak</p>
            </section>
          </section>
          <p className="hidden max-w-[11rem] text-right text-sm leading-5 text-slate-400 sm:block">
            Keep one session alive today to preserve the chain.
          </p>
        </section>
      </section>
    </BentoCard>
  );
}
