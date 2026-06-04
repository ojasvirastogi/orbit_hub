# Student Dashboard

A dark, animated learning dashboard built with Next.js App Router, Supabase, Tailwind CSS, Framer Motion, and Lucide React.

## Setup

```bash
npm install
npm run dev
```

Create `.env.local` from `.env.example`:

```bash
NEXT_PUBLIC_SUPABASE_URL=your-supabase-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
```

## Supabase Table

Create a `courses` table:

```sql
create table courses (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  progress integer not null check (progress >= 0 and progress <= 100),
  icon_name text not null,
  created_at timestamp with time zone default now()
);
```

Seed data:

```sql
insert into courses (title, progress, icon_name) values
  ('Advanced React Patterns', 75, 'Atom'),
  ('Data Structures Lab', 48, 'Network'),
  ('Design Systems', 63, 'Palette'),
  ('AI Product Thinking', 88, 'BrainCircuit');
```

## Architecture Notes

The page is a server component that calls `getCourses()` in `lib/courses.ts`, so course data is fetched before the dashboard is rendered. Framer Motion is kept inside client components such as `AnimatedBentoGrid`, `BentoCard`, `CourseTile`, and `Sidebar`.

The layout uses semantic sections, articles, navigation, and aside elements instead of a flat wrapper-heavy tree. Hover and entrance animations use transform and opacity so the grid does not shift while cards animate.

`app/loading.tsx` provides skeleton tiles while the route is loading. If Supabase is not configured or the query fails, the dashboard still renders and shows a clear fallback tile instead of crashing.
