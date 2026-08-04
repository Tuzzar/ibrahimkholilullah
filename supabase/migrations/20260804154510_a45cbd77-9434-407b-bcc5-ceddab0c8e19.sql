INSERT INTO public.user_roles (user_id, role)
SELECT '2d76fb36-8b95-4b66-86b2-0b6e76daedf3'::uuid, 'admin'::app_role
ON CONFLICT (user_id, role) DO NOTHING;