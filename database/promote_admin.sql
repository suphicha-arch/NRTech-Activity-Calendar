-- หลังสมัครสมาชิกบัญชีที่ต้องการเป็น Admin แล้ว
-- เปิด Supabase Dashboard > SQL Editor
-- แทน YOUR_USER_UUID ด้วย UUID ของบัญชีจาก Authentication > Users
insert into public.user_roles (user_id, role)
values ('YOUR_USER_UUID'::uuid, 'admin')
on conflict (user_id, role) do nothing;
