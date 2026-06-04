import { BarChart3 } from "lucide-react";
import { BentoCard } from "@/components/bento-card";

const activity = [
  1, 3, 4, 2, 5, 2, 4, 1, 2, 5, 4, 3, 2, 4, 1, 3, 5, 2, 1, 4, 5, 3, 2, 4, 3, 1, 2, 5, 4, 2,
  3, 1, 4, 5, 2
];

const intensity = [
  "bg-white/10",
  "bg-teal-300/20",
  "bg-teal-300/35",
  "bg-teal-300/50",
  "bg-indigo-300/55"
];

export function ActivityTile({ id }: { id?: string }) {
  return (
    <BentoCard id={id} className="min-h-[20rem] scroll-mt-6 p-6 md:col-span-2 xl:col-span-2">
      <section className="flex h-full flex-col justify-between gap-6">
        <header className="flex items-start justify-between gap-4">
          <section>
            <p className="text-sm font-medium text-slate-300">Learning activity</p>
            <h2 className="mt-2 text-2xl font-semibold text-white">35 focused sessions</h2>
          </section>
          <span className="grid size-11 place-items-center rounded-lg bg-white/10 text-indigo-100">
            <BarChart3 size={22} aria-hidden="true" />
          </span>
        </header>

        <section aria-label="Contribution activity graph" className="grid grid-cols-7 gap-2">
          {activity.map((value, index) => (
            <span
              key={`${value}-${index}`}
              className={`aspect-square rounded-[4px] ${intensity[value - 1]}`}
            />
          ))}
        </section>

        <footer className="flex items-center justify-between text-sm text-slate-400">
          <span>Last 5 weeks</span>
          <span>Peak on Thursday</span>
        </footer>
      </section>
    </BentoCard>
  );
}
