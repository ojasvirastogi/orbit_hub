import { GraduationCap, UserRound } from "lucide-react";
import { BentoCard } from "@/components/bento-card";

export function ProfileTile({ id }: { id?: string }) {
  return (
    <BentoCard id={id} className="min-h-[14rem] scroll-mt-6 p-5">
      <section className="flex h-full flex-col justify-between gap-6">
        <header className="flex items-start justify-between gap-4">
          <span className="grid size-11 place-items-center rounded-lg bg-white/10 text-teal-100">
            <UserRound size={22} aria-hidden="true" />
          </span>
          <span className="rounded-full bg-teal-300/15 px-3 py-1 text-xs font-medium text-teal-100">
            Student
          </span>
        </header>

        <section>
          <p className="text-sm font-medium text-slate-300">Learner profile</p>
          <h2 className="mt-2 text-xl font-semibold leading-7 text-white">Azad</h2>
          <section className="mt-5 flex items-center gap-3 text-sm text-slate-300">
            <span className="grid size-9 place-items-center rounded-lg bg-indigo-300/15 text-indigo-100">
              <GraduationCap size={18} aria-hidden="true" />
            </span>
            <span>Frontend learning path</span>
          </section>
        </section>
      </section>
    </BentoCard>
  );
}
