"use client";

import {
  Atom,
  BookOpen,
  BrainCircuit,
  CheckCircle2,
  Clock,
  Network,
  Palette,
  Target,
  X
} from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { BentoCard } from "@/components/bento-card";
import type { Course } from "@/types/course";

function CourseIcon({ name }: { name: string }) {
  const iconProps = { size: 22, "aria-hidden": true };

  switch (name) {
    case "Atom":
      return <Atom {...iconProps} />;
    case "Network":
      return <Network {...iconProps} />;
    case "Palette":
      return <Palette {...iconProps} />;
    case "BrainCircuit":
      return <BrainCircuit {...iconProps} />;
    default:
      return <BookOpen {...iconProps} />;
  }
}

export function CourseTile({ course, id }: { course: Course; id?: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const progress = Math.max(0, Math.min(course.progress, 100));
  const completedModules = Math.max(1, Math.round(progress / 12.5));
  const remainingModules = Math.max(0, 8 - completedModules);

  return (
    <>
      <BentoCard id={id} className="min-h-[14rem] scroll-mt-6 p-5">
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="flex h-full w-full flex-col justify-between gap-6 text-left outline-none"
          aria-label={`Open details for ${course.title}`}
        >
          <header className="flex items-start justify-between gap-4">
            <span className="grid size-11 place-items-center rounded-lg bg-white/10 text-teal-100">
              <CourseIcon name={course.icon_name} />
            </span>
            <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-slate-200">
              {progress}%
            </span>
          </header>

          <section>
            <h2 className="text-lg font-semibold leading-6 text-white">{course.title}</h2>
            <p className="mt-2 text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
              Open details
            </p>
            <section aria-label={`${course.title} progress`} className="mt-5">
              <span className="block h-2 overflow-hidden rounded-full bg-white/10">
                <motion.span
                  className="block h-full rounded-full bg-gradient-to-r from-teal-200 to-indigo-300"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: progress / 100 }}
                  transition={{ type: "spring", stiffness: 120, damping: 22, delay: 0.18 }}
                  style={{ originX: 0 }}
                />
              </span>
            </section>
          </section>
        </button>
      </BentoCard>

      {isOpen ? (
        <section
          aria-modal="true"
          role="dialog"
          aria-label={`${course.title} details`}
          className="fixed inset-0 z-50 grid place-items-center bg-ink-950/80 p-4 backdrop-blur-md"
        >
          <motion.article
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 24 }}
            className="grain relative w-full max-w-xl rounded-lg border border-white/10 bg-ink-900 p-6 shadow-glow"
          >
            <header className="flex items-start justify-between gap-4">
              <section className="flex items-center gap-3">
                <span className="grid size-12 place-items-center rounded-lg bg-white/10 text-teal-100">
                  <CourseIcon name={course.icon_name} />
                </span>
                <section>
                  <p className="text-sm font-medium text-teal-100">Course detail</p>
                  <h2 className="mt-1 text-2xl font-semibold leading-8 text-white">{course.title}</h2>
                </section>
              </section>
              <button
                type="button"
                aria-label="Close course details"
                onClick={() => setIsOpen(false)}
                className="grid size-10 place-items-center rounded-lg text-slate-300 outline-none transition hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-teal-200"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </header>

            <section className="mt-6">
              <section className="flex items-center justify-between gap-4">
                <span className="text-sm font-medium text-slate-300">Overall progress</span>
                <span className="rounded-full bg-white/10 px-3 py-1 text-sm font-semibold text-white">
                  {progress}%
                </span>
              </section>
              <span className="mt-3 block h-2 overflow-hidden rounded-full bg-white/10">
                <motion.span
                  className="block h-full rounded-full bg-gradient-to-r from-teal-200 to-indigo-300"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: progress / 100 }}
                  transition={{ type: "spring", stiffness: 120, damping: 22 }}
                  style={{ originX: 0 }}
                />
              </span>
            </section>

            <section className="mt-6 grid gap-3 sm:grid-cols-3">
              <section className="rounded-lg bg-white/5 p-4">
                <CheckCircle2 className="text-teal-100" size={20} aria-hidden="true" />
                <p className="mt-3 text-2xl font-semibold text-white">{completedModules}</p>
                <p className="text-sm text-slate-400">modules done</p>
              </section>
              <section className="rounded-lg bg-white/5 p-4">
                <Target className="text-indigo-100" size={20} aria-hidden="true" />
                <p className="mt-3 text-2xl font-semibold text-white">{remainingModules}</p>
                <p className="text-sm text-slate-400">modules left</p>
              </section>
              <section className="rounded-lg bg-white/5 p-4">
                <Clock className="text-orange-100" size={20} aria-hidden="true" />
                <p className="mt-3 text-2xl font-semibold text-white">24m</p>
                <p className="text-sm text-slate-400">next lesson</p>
              </section>
            </section>

            <footer className="mt-6 rounded-lg border border-white/10 bg-white/[0.03] p-4">
              <p className="text-sm font-medium text-slate-200">Next up</p>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                Continue the next focused lesson and keep the progress streak active for today.
              </p>
            </footer>
          </motion.article>
        </section>
      ) : null}
    </>
  );
}
