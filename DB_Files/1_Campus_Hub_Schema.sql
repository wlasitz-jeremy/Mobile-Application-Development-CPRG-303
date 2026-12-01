-- Enable the pgcrypto extension. 
-- This provides cryptographic functions, specifically gen_random_uuid(), 
-- which we use to automatically generate unique IDs for our rows.
create extension if not exists pgcrypto;
 
-- =========================================================================
-- TABLE: courses
-- Stores the master list of available courses.
-- =========================================================================
create table if not exists public.courses (
  -- Unique identifier for the course. 
  -- uuid: Universally Unique Identifier.
  -- primary key: Uniquely identifies each row in this table.
  -- default gen_random_uuid(): Automatically generates a random UUID if one isn't provided.
  id uuid primary key default gen_random_uuid(),
  
  -- The course code (e.g., "CS101"). 
  -- not null: Must have a value.
  -- unique: No two courses can have the same code.
  code text not null unique,
  
  -- The full name of the course (e.g., "Intro to Computer Science"). Cannot be empty.
  title text not null,
  
  -- The name of the professor/teacher. Cannot be empty.
  instructor text not null,
  
  -- When the class meets (e.g., "Mon/Wed 10AM"). 
  -- No "not null", so this field is optional (can be NULL).
  schedule text,
  
  -- Where the class meets (e.g., "Room 402"). Optional.
  room text
);
 
-- =========================================================================
-- TABLE: enrollments
-- A "Join Table" connecting users to courses (Many-to-Many relationship).
-- Tracks which user is taking which course, along with their grades/attendance.
-- =========================================================================
create table if not exists public.enrollments (
  -- Unique ID for this specific enrollment record.
  id uuid primary key default gen_random_uuid(),
  
  -- The ID of the student. 
  -- references auth.users(id): This is a Foreign Key pointing to the built-in Supabase Auth users table.
  -- on delete cascade: If the user deletes their account from auth.users, this enrollment record is automatically deleted too.
  user_id uuid not null references auth.users(id) on delete cascade,
  
  -- The ID of the course.
  -- references public.courses(id): Foreign Key pointing to our courses table.
  -- on delete cascade: If the course is deleted, everyone's enrollment in that course is deleted.
  course_id uuid not null references public.courses(id) on delete cascade,
  
  -- The student's final grade for the course (e.g., "A", "B+"). Optional.
  grade text,
  
  -- Number of classes the student actually attended.
  -- not null: Required field.
  -- default 0: Starts at 0 if not specified.
  -- check (>= 0): Prevents negative numbers (you can't attend -5 classes).
  attendance_attended integer not null default 0
    check (attendance_attended >= 0),
    
  -- Total number of classes held.
  attendance_total integer not null default 0
    check (attendance_total >= 0),
    
  -- Timestamp of when the student enrolled.
  -- timestamptz: Stores date AND time, including the timezone.
  -- default now(): Automatically sets to the exact current time when the row is created.
  created_at timestamptz not null default now(),
  
  -- Composite Unique Constraint:
  -- Ensures a user can only enroll in a specific course ONCE. 
  -- You cannot have two rows with the exact same user_id AND course_id pair.
  unique (user_id, course_id)
);

-- =========================================================================
-- TABLE: deadlines
-- Belongs to a specific course. All enrolled students can see it.
-- =========================================================================
create table if not exists public.deadlines (
  -- id (UUID, PK)
  id uuid primary key default gen_random_uuid(),
  
  -- course_id -> courses
  -- Foreign key linking to the courses table.
  -- 'on delete cascade' ensures if a course is deleted, its deadlines are deleted too.
  course_id uuid not null references public.courses(id) on delete cascade,
  
  -- title
  title text not null,
  
  -- due_date
  -- Using timestamptz (timestamp with time zone) to accurately track when the deadline hits.
  due_date timestamptz not null
);

-- =========================================================================
-- TABLE: announcements
-- Belongs to a specific course. All enrolled students can see it.
-- =========================================================================
create table if not exists public.announcements (
  -- id (UUID, PK)
  id uuid primary key default gen_random_uuid(),
  
  -- course_id -> courses
  -- Foreign key linking to the courses table.
  course_id uuid not null references public.courses(id) on delete cascade,
  
  -- body (the message text)
  body text not null,
  
  -- created_at
  -- Automatically stamps the time the announcement was created.
  created_at timestamptz not null default now()
);

/*
The auth.users Table

Important: You do not need to SQL statement to create this table. 
Supabase creates and manages this table automatically in a special schema called auth. 
You cannot "touch it directly" (as the diagram notes) to add or edit columns. You only reference it.
*/