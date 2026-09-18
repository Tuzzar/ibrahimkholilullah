-- =============================================================================
-- SYNC REAL CLIENT PROJECTS & CONFIRM ADMIN ACCOUNT
-- Copy & paste this into Supabase SQL Editor and click RUN.
-- =============================================================================

-- 1. Auto-confirm admin email so you can log in immediately without checking inbox
UPDATE auth.users 
SET email_confirmed_at = now() 
WHERE email = 'ibrahimkholilullah321@gmail.com';

-- 2. Ensure admin role is assigned
INSERT INTO public.user_roles (user_id, role)
SELECT id, 'admin'::public.app_role
FROM auth.users
WHERE email = 'ibrahimkholilullah321@gmail.com'
ON CONFLICT (user_id, role) DO NOTHING;

-- 3. Replace template projects with your 6 real live client projects
DELETE FROM public.projects;

INSERT INTO public.projects (title, category, cover, aspect, live_url, order_index, published) VALUES
('Nuqtah Naturals', 'E-commerce', '/projects/project-1.jpg', 'wide', 'https://nuqtahnaturals.com/', 1, true),
('Nuqtah Institute', 'Institute', '/projects/project-2.jpg', 'wide', 'https://nuqtahinstitute.com/', 2, true),
('Osman Al Ahnaf', 'Portfolio', '/projects/project-3.jpg', 'wide', 'https://osmanalahnaf.online/', 3, true),
('NexNish', 'Agency', '/projects/project-4.jpg', 'wide', 'https://nexnish.com/', 4, true),
('Al Miftah', 'E-commerce', '/projects/project-5.jpg', 'wide', 'https://almiftah.ibrahimkholilullah.workers.dev/', 5, true),
('WithU BD', 'E-commerce', '/projects/project-6.jpg', 'wide', 'https://withubd.com/', 6, true);
