// Imports the Supabase client used to query the database
import { supabase } from "./supabase";
// Imports the frontend type for enrolled courses
import type { EnrolledCourse } from "../types/database";

// Defines the raw joined row shape returned by Supabase
type EnrollmentRow = {
  id: string;
  grade: string | null;
  attendance_attended: number;
  attendance_total: number;
  // Nested course object; may be null if the relation is missing
  courses: {
    id: string;
    code: string;
    title: string;
    instructor: string;
    schedule: string | null;
    room: string | null;
  } | null;
};

/**
 * Fetches every course the given user is enrolled in.
 *
 * How it works:
 * 1. It queries the `enrollments` table and filters rows where `user_id` matches.
 * 2. The `.select(...)` string uses Supabase's relationship syntax to "join" the
 *    related `courses` row for each enrollment. So each result row contains both
 *    the enrollment data (grade, attendance) and the nested course data (code,
 *    title, instructor, schedule, room).
 * 3. Rows are sorted oldest-first using `created_at`.
 * 4. The raw joined rows are then cleaned up and flattened into `EnrolledCourse`
 *    objects so the rest of the app does not need to know about the nesting.
 *
 * @param userId - The ID of the user whose enrolled courses should be fetched.
 * @returns A promise resolving to an array of flattened `EnrolledCourse` objects.
 */
export async function getEnrolledCourses(
  userId: string,
): Promise<EnrolledCourse[]> {
  // Queries enrollments with nested course data for the given user
  const { data, error } = await supabase
    .from("enrollments")
    .select(
      `
      id,
      grade,
      attendance_attended,
      attendance_total,
      courses ( id, code, title, instructor, schedule, room )
    `,
    )
    .eq("user_id", userId)
    .order("created_at", { ascending: true });

  // Throws if the database query fails
  if (error) throw error;

  /*
   * Normalizes the raw Supabase response into the app's `EnrolledCourse` type.
   * - `data ?? []` handles the case where Supabase returns `null`.
   * - `as unknown as EnrollmentRow[]` tells TypeScript to trust and accept
   *    the query result that has the structure we declared in EnrollmentRow,
   *    since Supabase's generated types don't perfectly infer nested relations.
   * - `.filter(row => row.courses !== null)` removes "orphan" enrollments whose
   *   related course was deleted or is missing, preventing null access later.
   * - `.map(...)` flattens each row: enrollment fields are renamed to camelCase
   *   (`enrollmentId`, `attendanceAttended`, `attendanceTotal`), and the nested
   *   `courses` fields (`id`, `code`, `title`, etc.) are spread into the same object
   *   with `...row.courses!`. The `!` is safe here because the filter above already
   *   guaranteed `courses` is not null.
   */
  return ((data ?? []) as unknown as EnrollmentRow[])
    .filter((row) => row.courses !== null)
    .map((row) => ({
      enrollmentId: row.id,
      grade: row.grade,
      attendanceAttended: row.attendance_attended,
      attendanceTotal: row.attendance_total,
      // Spreads course fields into the flattened result
      // ! tells TS: "trust me, at this point this is not null" —
      // it strips null from the type without any runtime check.
      ...row.courses!,
    }));
}
