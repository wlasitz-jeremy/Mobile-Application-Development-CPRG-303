// Represents a course as stored in the database
export type Course = {
  id: string;
  code: string;
  title: string;
  instructor: string;
  schedule: string | null; // null when no schedule has been assigned
  room: string | null; // null when no room has been assigned
};

// An enrolled course = the base course fields plus per-user enrollment data
export type EnrolledCourse = Course & {
  enrollmentId: string; // ID of the enrollment row (not the course)
  grade: string | null; // null until a grade is assigned
  attendanceAttended: number; // number of sessions the user attended
  attendanceTotal: number; // total number of sessions held
};
