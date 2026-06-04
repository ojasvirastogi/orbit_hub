import { ActivityTile } from "@/components/activity-tile";
import { AnimatedBentoGrid } from "@/components/animated-bento-grid";
import { BentoCard } from "@/components/bento-card";
import { CourseTile } from "@/components/course-tile";
import { DashboardShell } from "@/components/dashboard-shell";
import { HeroTile } from "@/components/hero-tile";
import { ProfileTile } from "@/components/profile-tile";
import { SettingsTile } from "@/components/settings-tile";
import { Sidebar } from "@/components/sidebar";
import { getCourses } from "@/lib/courses";

export const dynamic = "force-dynamic";

export default async function Home() {
  const courseResult = await getCourses();

  return (
    <DashboardShell sidebar={<Sidebar />}>
      <AnimatedBentoGrid>
        <HeroTile id="home" studentName="Azad" streakDays={12} />
        <ActivityTile id="activity" />
        {courseResult.ok ? (
          courseResult.courses.map((course, index) => (
            <CourseTile key={course.id} id={index === 0 ? "courses" : undefined} course={course} />
          ))
        ) : (
          <BentoCard
            id="courses"
            className="min-h-[14rem] scroll-mt-6 border-rose-400/30 bg-rose-500/10 p-6"
          >
            <p className="text-sm font-medium text-rose-100">Courses unavailable</p>
            <h2 className="mt-3 text-2xl font-semibold text-white">Supabase could not be reached</h2>
            <p className="mt-3 max-w-md text-sm leading-6 text-rose-100/80">
              Add your Supabase URL and anon key to `.env.local`, then make sure the `courses`
              table exists with the schema from the README. {courseResult.message}
            </p>
          </BentoCard>
        )}
        <ProfileTile id="profile" />
        <SettingsTile id="settings" />
      </AnimatedBentoGrid>
    </DashboardShell>
  );
}
