import { createClient } from "@supabase/supabase-js";
import type { Course } from "@/types/course";

type CourseResult =
  | {
      ok: true;
      courses: Course[];
    }
  | {
      ok: false;
      message: string;
    };

const previewCourses: Course[] = [
  {
    id: "preview-advanced-react-patterns",
    title: "Advanced React Patterns",
    progress: 75,
    icon_name: "Atom",
    created_at: "2026-06-01T00:00:00.000Z"
  },
  {
    id: "preview-data-structures-lab",
    title: "Data Structures Lab",
    progress: 48,
    icon_name: "Network",
    created_at: "2026-06-02T00:00:00.000Z"
  },
  {
    id: "preview-design-systems",
    title: "Design Systems",
    progress: 63,
    icon_name: "Palette",
    created_at: "2026-06-03T00:00:00.000Z"
  },
  {
    id: "preview-ai-product-thinking",
    title: "AI Product Thinking",
    progress: 88,
    icon_name: "BrainCircuit",
    created_at: "2026-06-04T00:00:00.000Z"
  }
];

export async function getCourses(): Promise<CourseResult> {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    return {
      ok: true,
      courses: previewCourses
    };
  }

  const supabase = createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false
    }
  });

  const { data, error } = await supabase
    .from("courses")
    .select("id,title,progress,icon_name,created_at")
    .order("created_at", { ascending: true });

  if (error) {
    return {
      ok: false,
      message: error.message
    };
  }

  return {
    ok: true,
    courses: data ?? []
  };
}
