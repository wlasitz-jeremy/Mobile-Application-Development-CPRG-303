-- Insert data into the courses table (the shared catalog of classes)
insert into public.courses 
  (
    code, 
    title, 
    instructor, 
    schedule, 
    room
  )

-- "values" allows us to hardcode multiple rows of data at once.
values
  
  -- Row 1: Define a specific course
  ('CPRG-303', 
   'Mobile Application Development',
   'Dr. Hamdy Ibrahim', 
   'Mon/Wed 10:00', 
   'NL401A'),
   
  -- Row 2: Define the next course (separated by a comma)
  ('CPRG-304', 
   'Web Application Development',
   'A. Instructor', 
   'Tue/Thu 09:00', 
   'NN409B'),
   
  -- Row 3: Define the final course
  ('CPRG-306', 
   'Database Development',
   'B. Instructor', 
   'Fri 13:00', 
   'Online')

-- CONFLICT HANDLING
-- Remember that we set the "code" column to be UNIQUE when we created the table?
-- If you run this script twice, it will try to insert 'CPRG-303' again.
-- Because of the unique constraint, this would normally throw an error.
-- This line tells the database: "If a course with this code already exists, 
-- just skip it ('do nothing') and move on without crashing."
on conflict (code) do nothing;