-- Insert data into the enrollments table (enrolling a specific user in multiple courses at once)
insert into public.enrollments
  (
    user_id, 
    course_id, 
    grade,
    attendance_attended, 
    attendance_total
  )

-- Instead of hardcoding a single row with "values", we use a "select" statement
-- to dynamically pull data from the courses table and generate multiple rows.
select
  -- 1. THE USER
  -- Hardcode the specific user's ID. (This is the real UUID you pasted - get it from authentication --> users).
  '890f2dee-2185-42f3-b3f5-cf5968031fa1'::uuid,
  
  -- 2. THE COURSE ID
  -- Grabs the 'id' column directly from the courses table below.
  id,
  
  -- 3. THE GRADE
  -- A "CASE" statement acts like an if/else. It assigns a different grade
  -- based on the course code.
  case code
    when 'CPRG-303' then 'B+'
    when 'CPRG-304' then 'A-'
    else 'B' -- Default grade if it's some other course
  end,
  
  -- 4. ATTENDANCE
  -- Hardcode the attendance numbers (attended 18 out of 20 classes).
  18,
  20

-- SOURCE TABLE FOR THE SELECT
-- We are selecting from the courses table, which means this insert will 
-- create a new enrollment row for EVERY course that matches the filter below.
from public.courses

-- FILTER
-- Only select the courses with these specific codes. 
-- This ensures we only enroll the user in these 3 classes.
where code in ('CPRG-303', 'CPRG-304', 'CPRG-306')

-- CONFLICT HANDLING
-- Remember the unique constraint we set earlier on (user_id, course_id)?
-- If the user is ALREADY enrolled in one of these courses, this line tells 
-- the database to just skip it ("do nothing") instead of throwing an error.
on conflict (user_id, course_id) do nothing;