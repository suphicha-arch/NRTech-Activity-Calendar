-- Copy UUID from Supabase Authentication > Users and replace below
insert into public.user_roles(user_id,role) values ('YOUR_USER_UUID'::uuid,'admin') on conflict(user_id,role) do nothing;
