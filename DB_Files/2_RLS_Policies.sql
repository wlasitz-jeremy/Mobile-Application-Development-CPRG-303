-- =========================================================================
-- 1. TURN ON THE SECURITY SYSTEM (RLS)
-- =========================================================================
-- This acts like a master switch. By default, tables are "open" to anyone. 
-- Enabling RLS locks the doors. Once this is on, NO ONE can read or edit 
-- the data unless a specific policy (rule) allows it.

alter table public.courses enable row level security;
alter table public.enrollments enable row level security;
alter table public.deadlines enable row level security;
alter table public.announcements enable row level security;

-- =========================================================================
-- 2. GRANT BASIC ACCESS
-- =========================================================================
-- This tells the database: "Allow users who are logged in (authenticated) 
-- to run SELECT (read) queries on these tables." 
-- (Note: RLS policies below will still filter exactly WHICH rows they see).
grant select on public.courses to authenticated;
grant select on public.enrollments to authenticated;
grant select on public.deadlines to authenticated;
grant select on public.announcements to authenticated;

-- =========================================================================
-- 3. CREATE SECURITY POLICIES (THE RULES)
-- =========================================================================

-- POLICY 1: The Public Catalog
-- The "courses" table is a shared catalog. Every logged-in student needs 
-- to see the whole list of classes to know what exists.
-- "using (true)" means: "If you are authenticated, you have permission to 
-- see ALL rows in this table." (No filtering).
create policy "signed-in users read course catalog"
on public.courses
for select
to authenticated
using (true);

-- POLICY 2: Private Student Data
-- The "enrollments" table holds private grades and attendance. 
-- "using (auth.uid() = user_id)" is the magic filter. 
-- It checks the ID of the person making the request (auth.uid()) and 
-- compares it to the 'user_id' column on the row. 
-- Result: A student can ONLY see rows where their ID matches. They cannot 
-- see the grades of the student sitting next to them.
create policy "students read their own enrollments"
on public.enrollments
for select
to authenticated
using (auth.uid() = user_id);


-- POLICY 3: Deadlines
-- Logic: "You can only read a deadline IF there is a row in the enrollments 
-- table that matches YOUR user ID and the course ID of the deadline."
create policy "students read deadlines for enrolled courses"
on public.deadlines
for select
to authenticated
using (
  -- Subquery: Look inside the enrollments table
  exists (
    select 1 
    from public.enrollments
    where 
      -- Check 1: Does the enrollment match the course this deadline belongs to?
      enrollments.course_id = deadlines.course_id 
      -- Check 2: Does the enrollment belong to the person making the request?
      and enrollments.user_id = auth.uid() 
  )
);

-- POLICY 4: Announcements
-- Logic: Exactly the same as deadlines. You can only read announcements 
-- if you are actively enrolled in the course the announcement was posted to.
create policy "students read announcements for enrolled courses"
on public.announcements
for select
to authenticated
using (
  -- Subquery: Look inside the enrollments table
  exists (
    select 1 
    from public.enrollments
    where 
      -- Check 1: Does the enrollment match the course this announcement belongs to?
      enrollments.course_id = announcements.course_id 
      -- Check 2: Does the enrollment belong to the person making the request?
      and enrollments.user_id = auth.uid() 
  )
);