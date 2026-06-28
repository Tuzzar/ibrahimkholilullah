
CREATE POLICY "public read covers" ON storage.objects FOR SELECT
  USING (bucket_id = 'project-covers');
CREATE POLICY "admin upload covers" ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'project-covers' AND public.has_role(auth.uid(),'admin'));
CREATE POLICY "admin update covers" ON storage.objects FOR UPDATE TO authenticated
  USING (bucket_id = 'project-covers' AND public.has_role(auth.uid(),'admin'));
CREATE POLICY "admin delete covers" ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'project-covers' AND public.has_role(auth.uid(),'admin'));
