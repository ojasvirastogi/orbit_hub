"use client";

import { Bell, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { BentoCard } from "@/components/bento-card";

export function SettingsTile({ id }: { id?: string }) {
  const [motionEnabled, setMotionEnabled] = useState(true);
  const [reminderEnabled, setReminderEnabled] = useState(true);

  return (
    <BentoCard id={id} className="min-h-[14rem] scroll-mt-6 p-5">
      <section className="flex h-full flex-col justify-between gap-6">
        <header>
          <p className="text-sm font-medium text-slate-300">Dashboard settings</p>
          <h2 className="mt-2 text-xl font-semibold text-white">Learning controls</h2>
        </header>

        <section className="space-y-3">
          <button
            type="button"
            aria-pressed={motionEnabled}
            onClick={() => setMotionEnabled((enabled) => !enabled)}
            className="flex w-full items-center justify-between gap-3 rounded-lg bg-white/5 p-3 text-left text-sm text-slate-200 outline-none transition hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-teal-200"
          >
            <span className="flex min-w-0 items-center gap-3">
              <Sparkles size={18} aria-hidden="true" />
              <span>
                <span className="block">Motion effects</span>
                <span className="mt-1 flex items-center gap-2 text-xs text-slate-400">
                  {motionEnabled ? (
                    <motion.span
                      className="block size-2 rounded-full bg-teal-200"
                      animate={{ scale: [1, 1.8, 1], opacity: [0.6, 1, 0.6] }}
                      transition={{ repeat: Infinity, duration: 1.1 }}
                    />
                  ) : (
                    <span className="block size-2 rounded-full bg-slate-500" />
                  )}
                  {motionEnabled ? "Animated preview on" : "Static preview"}
                </span>
              </span>
            </span>
            <span
              className={`flex h-6 w-11 shrink-0 items-center rounded-full p-1 transition ${
                motionEnabled ? "justify-end bg-teal-300/40" : "justify-start bg-white/10"
              }`}
            >
              <span className="size-4 rounded-full bg-white" />
            </span>
          </button>

          <button
            type="button"
            aria-pressed={reminderEnabled}
            onClick={() => setReminderEnabled((enabled) => !enabled)}
            className="flex w-full items-center justify-between gap-3 rounded-lg bg-white/5 p-3 text-left text-sm text-slate-200 outline-none transition hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-teal-200"
          >
            <span className="flex min-w-0 items-center gap-3">
              <Bell size={18} aria-hidden="true" />
              <span>
                <span className="block">Daily reminder</span>
                <span className="mt-1 block text-xs text-slate-400">
                  {reminderEnabled ? "Today at 8:00 PM" : "Reminder off"}
                </span>
              </span>
            </span>
            <span
              className={`flex h-6 w-11 shrink-0 items-center rounded-full p-1 transition ${
                reminderEnabled ? "justify-end bg-teal-300/40" : "justify-start bg-white/10"
              }`}
            >
              <span className="size-4 rounded-full bg-white" />
            </span>
          </button>
        </section>

        <footer className="rounded-lg border border-white/10 bg-white/[0.03] p-3">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate-500">Current mode</p>
          <p className="mt-2 text-sm text-slate-200">
            {motionEnabled ? "Smooth animated dashboard" : "Reduced motion preview"}
            {reminderEnabled ? " with reminder active." : " with reminders paused."}
          </p>
        </footer>
      </section>
    </BentoCard>
  );
}
