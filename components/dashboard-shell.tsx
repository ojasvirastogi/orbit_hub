import type { ReactNode } from "react";

type DashboardShellProps = {
  sidebar: ReactNode;
  children: ReactNode;
};

export function DashboardShell({ sidebar, children }: DashboardShellProps) {
  return (
    <main className="min-h-screen px-4 py-4 pb-24 md:px-6 md:pb-6">
      <section className="mx-auto flex max-w-7xl gap-4">
        {sidebar}
        <section className="min-w-0 flex-1">{children}</section>
      </section>
    </main>
  );
}
