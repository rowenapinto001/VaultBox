insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('resume-files', 'resume-files', false, 5242880, array['application/pdf'])
on conflict (id) do update set
  public = false,
  file_size_limit = 5242880,
  allowed_mime_types = array['application/pdf'];

create policy "upload own resume files" on storage.objects
for insert to authenticated
with check (
  bucket_id = 'resume-files'
  and (storage.foldername(name))[1] = auth.uid()::text
);

create policy "read own resume files" on storage.objects
for select to authenticated
using (
  bucket_id = 'resume-files'
  and (storage.foldername(name))[1] = auth.uid()::text
);

create policy "delete own resume files" on storage.objects
for delete to authenticated
using (
  bucket_id = 'resume-files'
  and (storage.foldername(name))[1] = auth.uid()::text
);
