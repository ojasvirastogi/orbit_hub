import { Sidebar } from "@/components/sidebar";
import { DashboardShell } from "@/components/dashboard-shell";
import { SkeletonCard } from "@/components/skeleton-card";

export default function Loading() {
  return (
    <DashboardShell sidebar={<Sidebar />}>
      <section
        aria-label="Loading dashboard"
        className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4"
      >
        <SkeletonCard className="min-h-[20rem] md:col-span-2 xl:col-span-2" />
        <SkeletonCard className="min-h-[20rem] md:col-span-2 xl:col-span-2" />
        <SkeletonCard className="min-h-[14rem]" />
        <SkeletonCard className="min-h-[14rem]" />
        <SkeletonCard className="min-h-[14rem]" />
        <SkeletonCard className="min-h-[14rem]" />
      </section>
    </DashboardShell>
  );
}
