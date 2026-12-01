# NRTech Activity Calendar
ระบบปฏิทินกิจกรรมวิทยาลัยเทคนิคนางรอง — Authentication, calendar, holidays, search, filters, and Admin CRUD.

## Features
- สมัครสมาชิก/เข้าสู่ระบบผ่าน Supabase Auth (ยืนยันอีเมลตามการตั้งค่าโปรเจกต์)
- ปฏิทินรายเดือน มีรายการกิจกรรมและวันหยุด/วันสำคัญไทยแยกสี
- เลือกวันเพื่อดูรายละเอียด, Upcoming events & holidays
- ค้นหาและกรองกิจกรรม/วันหยุด/สถานะ
- Admin เพิ่ม แก้ไข ลบกิจกรรมด้วย RLS policies ที่มีอยู่
- Responsive สำหรับมือถือและเดสก์ท็อป

## ใช้งานในเครื่อง
เปิดโฟลเดอร์นี้ด้วย VS Code และใช้ Live Server เปิด `index.html` (อย่าเปิดด้วย file:// โดยตรง)

## Supabase ที่เชื่อมอยู่
Project ref: `mbygkqetjrkzygmloxga`
Tables ที่โค้ดใช้: `activities`, `user_roles`, `profiles`
Frontend ใช้ publishable key เท่านั้น ห้ามใช้ service-role key ในเว็บสาธารณะ

## Auth Redirect URLs
Supabase Dashboard → Authentication → URL Configuration เพิ่ม
- `https://suphicha-arch.github.io/NRTech-Activity-Calendar/**`
- `http://localhost:5500/**`
- `http://127.0.0.1:5500/**`
Site URL: `https://suphicha-arch.github.io/NRTech-Activity-Calendar/`

## Profile Trigger
SQL Editor รัน `database/setup_profiles_trigger.sql` เพื่อสร้าง profile row เมื่อสมัครบัญชี (optional recommended)

## ให้บัญชีเป็น Admin
สมัครบัญชีผู้ที่จะเป็น admin ก่อน จาก Supabase Authentication → Users คัดลอก UUID แล้วแก้ `YOUR_USER_UUID` ใน `database/promote_admin.sql` จากนั้นรัน SQL. ออกจากระบบและเข้าสู่ระบบใหม่เพื่อให้หน้าเว็บอ่านสิทธิ์ล่าสุด

## Deploy GitHub Pages
Commit/push ไฟล์ทั้งหมดเข้า repository เดิม; Settings → Pages → Deploy from branch → main / root.

## วันหยุด
มีชุดข้อมูลไทยปี 2026–2027 ใน `js/holidays.js` แยกวันหยุดราชการ/วันสำคัญทางพุทธศาสนา/วันหยุดพิเศษหรือชดเชย และมีวันแรงงานระบุว่าเป็นวันหยุดธนาคาร. โปรดตรวจสอบประกาศของหน่วยงาน/วิทยาลัยก่อนใช้วางแผนอย่างเป็นทางการ.

## Schema ที่ตรวจสอบแล้ว
`activities`: id, activity_name, activity_date, start_time, end_time, location, description, status, created_by, created_at, updated_at.
`user_roles`: user_id, role (`user`/`admin`).
`profiles`: id, student_staff_id, full_name, department, email, created_at, updated_at.

สถานะ activities: `scheduled`, `ongoing`, `completed`, `cancelled`.


## UI Refresh
The interface has been refreshed with a responsive modern dashboard layout, softened surfaces, improved spacing, hover/focus states, modal motion, and consistent college logo branding. The original HTML IDs and JS logic are retained.

## UI/UX update (Dashboard + Agenda + Export)

This package includes the refreshed dashboard and calendar UX:
- Month and Agenda view toggle
- Featured upcoming activity card (shows poster image when `poster_url` exists)
- Activity poster URL field in Admin (HTTPS public image URL only)
- Event details modal with poster preview and multiline description
- Print / Save as PDF (uses the browser print dialog; select Save as PDF)
- Export `.ics` calendar file for personal calendar apps
- Search keyboard shortcut `/` to focus the search field; Escape closes detail modal
- Improved responsive layouts and print stylesheet

The `poster_url` column was added to the connected Supabase `activities` table and verified. For a poster, paste a public HTTPS image URL into Admin. The file `database/add_poster_url.sql` contains the additive migration for other environments.

## How to run
1. Open this folder in VS Code.
2. Use Live Server on `index.html`.
3. Sign in / register. Admin users can use `admin.html`.
4. Add/edit activities; poster link is optional.
5. In Calendar, switch to Agenda, print/save PDF, or export `.ics`.
