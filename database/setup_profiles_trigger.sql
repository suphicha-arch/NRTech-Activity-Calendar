-- Optional but recommended: create a profile row automatically for every signup.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, student_staff_id, full_name, department, email)
  values (new.id, coalesce(new.raw_user_meta_data->>'student_staff_id',''),
          coalesce(new.raw_user_meta_data->>'full_name',''),
          coalesce(new.raw_user_meta_data->>'department',''), coalesce(new.email,''))
  on conflict (id) do update set
    student_staff_id=excluded.student_staff_id, full_name=excluded.full_name,
    department=excluded.department, email=excluded.email, updated_at=now();
  return new;
end;
$$;

revoke execute on function public.handle_new_user() from public, anon, authenticated;

drop trigger if exists on_auth_user_created_profile on auth.users;
create trigger on_auth_user_created_profile
after insert on auth.users
for each row execute function public.handle_new_user();
