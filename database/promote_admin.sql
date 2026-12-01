-- Run after registering the account intended to be administrator.
-- Replace UUID with that user's id from Supabase Authentication > Users.
insert into public.user_roles(user_id,role) values ('YOUR_USER_UUID'::uuid,'admin') on conflict do nothing;
