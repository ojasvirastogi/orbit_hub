"use client";

import {
  BarChart3,
  BookOpen,
  Home,
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
  UserRound
} from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

const navItems = [
  { label: "Home", icon: Home, target: "home" },
  { label: "Courses", icon: BookOpen, target: "courses" },
  { label: "Activity", icon: BarChart3, target: "activity" },
  { label: "Profile", icon: UserRound, target: "profile" },
  { label: "Settings", icon: Settings, target: "settings" }
];

export function Sidebar() {
  const [activeItem, setActiveItem] = useState("Home");
  const [isCollapsed, setIsCollapsed] = useState(false);

  function handleNavigate(label: string, target: string) {
    setActiveItem(label);
    document.getElementById(target)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <aside
      className={`fixed inset-x-4 bottom-4 z-30 md:sticky md:top-6 md:block md:h-[calc(100vh-3rem)] md:w-20 ${
        isCollapsed ? "lg:w-20" : "lg:w-64"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="flex h-16 items-center justify-between rounded-lg border border-white/10 bg-ink-900/90 px-2 shadow-glow backdrop-blur-xl md:h-full md:flex-col md:items-stretch md:justify-start md:p-3"
      >
        <section
          className={`hidden items-start py-4 lg:flex ${
            isCollapsed ? "justify-center px-0" : "justify-between px-3"
          }`}
        >
          {!isCollapsed ? (
            <section>
              <p className="text-lg font-semibold text-white">Orbit Learn</p>
              <p className="mt-1 text-xs text-slate-400">Student console</p>
            </section>
          ) : null}
          <button
            type="button"
            aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            onClick={() => setIsCollapsed((collapsed) => !collapsed)}
            className="grid size-10 place-items-center rounded-lg text-slate-300 outline-none transition-colors hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-teal-200"
          >
            {isCollapsed ? (
              <PanelLeftOpen size={19} aria-hidden="true" />
            ) : (
              <PanelLeftClose size={19} aria-hidden="true" />
            )}
          </button>
        </section>

        <section className="flex w-full items-center justify-between md:mt-4 md:flex-col md:items-stretch md:gap-2 lg:mt-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeItem === item.label;

            return (
              <button
                key={item.label}
                type="button"
                aria-label={item.label}
                onClick={() => handleNavigate(item.label, item.target)}
                className={`relative flex h-12 flex-1 items-center justify-center gap-3 rounded-lg px-3 text-sm text-slate-300 outline-none transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-teal-200 md:flex-none ${
                  isCollapsed ? "lg:justify-center" : "lg:justify-start"
                }`}
              >
                {isActive ? (
                  <motion.span
                    layoutId="active-nav"
                    className="absolute inset-0 rounded-lg bg-white/10"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  />
                ) : null}
                <Icon className="relative z-10" size={20} aria-hidden="true" />
                {!isCollapsed ? (
                  <span className="relative z-10 hidden lg:inline">{item.label}</span>
                ) : null}
              </button>
            );
          })}
        </section>
      </nav>
    </aside>
  );
}
