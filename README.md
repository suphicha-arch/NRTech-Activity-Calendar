# NRTech Activity Calendar
ระบบปฏิทินกิจกรรมวิทยาลัยเทคนิคนางรอง: Register/Login, calendar monthly view, details modal, search/filter, upcoming, Admin CRUD.

## Run
เปิด folder ใน VS Code และเปิด `index.html` ด้วย Live Server. สมัครและยืนยัน email ก่อน Login.

## GitHub Pages
Settings → Pages → Deploy from branch → `main` / root.
Project URL: https://suphicha-arch.github.io/NRTech-Activity-Calendar/

## Supabase Redirect URL
Authentication → URL Configuration:
Site URL = `https://suphicha-arch.github.io/NRTech-Activity-Calendar/`
Add Redirect URLs:
- `https://suphicha-arch.github.io/NRTech-Activity-Calendar/**`
- `http://localhost:5500/**`
- `http://127.0.0.1:5500/**`

## Admin role
Register the intended admin first. Authentication > Users copy UUID. SQL Editor run `database/promote_admin.sql` after replacing placeholder. Sign out/in again.

Uses existing `profiles`, `user_roles`, `activities`; status values scheduled, ongoing, completed, cancelled. Frontend only uses publishable key. Never expose service-role key.
