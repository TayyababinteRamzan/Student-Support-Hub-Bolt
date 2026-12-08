/*
# Seed starter directory of campus support resources

1. Purpose
   Populate `support_resources` with a realistic starter directory so the
   Resources tab is useful on first load. Uses stable ids so re-running the
   migration on a rebuilt database is idempotent (ON CONFLICT DO NOTHING).

2. Tables modified
   - `support_resources` — inserts 10 rows (academic, wellbeing, financial,
     technical, career categories).

3. Security
   - No changes; existing RLS policies apply.

4. Notes
   - Safe to re-run: conflicts on primary key are skipped, no rows deleted.
*/

INSERT INTO support_resources (id, title, description, category, location, hours, contact, url, tags) VALUES
('11111111-1111-1111-1111-111111111101','Academic Coaching Center','One-on-one sessions to build study plans, improve time management, and recover from a rough midterm. Coaches review your syllabus with you and set weekly goals.','academic','Library, 2nd Floor','Mon-Fri 9:00-17:00','coaching@college.edu',NULL,ARRAY['study skills','tutoring','time management']),
('11111111-1111-1111-1111-111111111102','Peer Tutoring Program','Free drop-in tutoring for math, science, and writing courses, staffed by trained upper-class students who recently took the course.','academic','Learning Commons','Sun-Thu 18:00-21:00','tutoring@college.edu',NULL,ARRAY['tutoring','math','writing']),
('11111111-1111-1111-1111-111111111103','Counseling & Wellness Services','Confidential short-term counseling, stress-management workshops, and a 24/7 crisis line. Same-week appointments usually available.','wellbeing','Health Center, Suite 120','Mon-Fri 8:00-17:00, crisis line 24/7','counseling@college.edu',NULL,ARRAY['mental health','stress','counseling']),
('11111111-1111-1111-1111-111111111104','Student Food Pantry','Free groceries and meal-swipe donations for any student facing food insecurity. No application or documentation needed.','wellbeing','Student Union, Room 14','Tue & Thu 12:00-18:00','pantry@college.edu',NULL,ARRAY['food','basic needs']),
('11111111-1111-1111-1111-111111111105','Office of Financial Aid','Help with FAFSA renewal, emergency grants, scholarship search, and understanding your aid package before deadline days.','financial','Admin Building, Room 210','Mon-Fri 9:00-16:30','finaid@college.edu',NULL,ARRAY['financial aid','scholarships','emergency grant']),
('11111111-1111-1111-1111-111111111106','Emergency Book & Supply Fund','Small grants (up to $300) for textbooks, lab supplies, or a replacement laptop charger when an unexpected cost would derail a course.','financial','Admin Building, Room 210','Apply online anytime','finaid@college.edu',NULL,ARRAY['emergency fund','textbooks','grants']),
('11111111-1111-1111-1111-111111111107','IT Help Desk','Password resets, Wi-Fi problems, learning-management-system access, and laptop loans for the semester.','technical','Library, 1st Floor','Mon-Fri 8:00-19:00','helpdesk@college.edu',NULL,ARRAY['wifi','laptop loan','password','LMS']),
('11111111-1111-1111-1111-111111111108','Accessibility Services','Accommodation letters, extended-time exams, assistive technology, and accessible-housing requests. Register once per academic year.','technical','Health Center, Suite 130','Mon-Fri 9:00-16:00','access@college.edu',NULL,ARRAY['accommodations','disability','assistive tech']),
('11111111-1111-1111-1111-111111111109','Career Studio','Resume reviews, mock interviews, and internship matching. AI-assisted resume feedback available through the online portal.','career','Student Union, 3rd Floor','Mon-Fri 10:00-18:00','careers@college.edu',NULL,ARRAY['resume','internship','interview']),
('11111111-1111-1111-1111-111111111110','First-Gen Success Program','Mentorship, community events, and a dedicated advisor for first-generation college students.','career','Student Union, Room 22','Mon-Fri 9:00-17:00','firstgen@college.edu',NULL,ARRAY['mentorship','first-gen','community'])
ON CONFLICT (id) DO NOTHING;
