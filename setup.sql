insert into storage.buckets (id,name,public) values ('renders','renders',true);
create policy "view" on storage.objects for select using (bucket_id='renders');
create policy "add" on storage.objects for insert to authenticated
 with check (bucket_id='renders' and auth.jwt()->>'email'='kamojivinayak@yahoo.com');
create policy "remove" on storage.objects for delete to authenticated
 using (bucket_id='renders' and auth.jwt()->>'email'='kamojivinayak@yahoo.com');
