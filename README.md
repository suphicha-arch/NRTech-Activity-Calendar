# ระบบลงทะเบียนเพื่อดูปฏิทินกิจกรรมวิทยาลัยเทคนิคนางรอง

เว็บแอปสำหรับนักเรียน นักศึกษา และบุคลากร สมัครสมาชิก/เข้าสู่ระบบก่อนเข้าดูปฏิทินกิจกรรม พร้อมหน้าผู้ดูแลสำหรับเพิ่ม แก้ไข และลบกิจกรรม

## เทคโนโลยี
- HTML, CSS, JavaScript (ES Modules)
- Supabase Auth, PostgreSQL, Row Level Security
- VS Code, Git, GitHub, draw.io

## โครงสร้าง
- `index.html` สมัครสมาชิกและเข้าสู่ระบบ
- `calendar.html` ปฏิทินกิจกรรม (ต้องเข้าสู่ระบบ)
- `admin.html` จัดการกิจกรรม (เฉพาะ Admin)
- `js/` JavaScript modules
- `css/style.css` รูปแบบเว็บไซต์
- `database/promote_admin.sql` SQL สำหรับกำหนดผู้ดูแลคนแรก

## ฐานข้อมูล
- `profiles`: ข้อมูลผู้ใช้ เชื่อม `id` กับ `auth.users`
- `user_roles`: บทบาท `user` หรือ `admin`
- `activities`: ชื่อกิจกรรม วันที่ เวลา สถานที่ รายละเอียด สถานะ และผู้สร้าง

RLS เปิดใช้งานทุกตาราง: ผู้ใช้ดู/แก้ไขโปรไฟล์ของตนเองได้, อ่านกิจกรรมได้เมื่อเข้าสู่ระบบ, ส่วนการจัดการกิจกรรมจำกัด Admin เท่านั้น. Trigger สร้างโปรไฟล์และบทบาท user เมื่อสมัครสมาชิก

## เริ่มใช้งาน
1. เปิดโฟลเดอร์นี้ด้วย VS Code
2. ใช้ Live Server เปิด `index.html` (แนะนำให้ใช้ localhost ไม่ใช่เปิดไฟล์โดยตรง)
3. สมัครบัญชีด้วยอีเมลและรหัสผ่าน
4. หาก Supabase Auth เปิด Email Confirmation ไว้ ให้ยืนยันอีเมลก่อน Login
5. หลังสมัครบัญชีผู้ดูแลคนแรก ให้เปิด Supabase Dashboard > Authentication > Users คัดลอก UUID
6. เปิด SQL Editor แล้วใช้ `database/promote_admin.sql` โดยแทน `YOUR_USER_UUID` ด้วย UUID จริง
7. Login ใหม่ แล้วเข้าเมนู “จัดการกิจกรรม”

## Supabase Client
โปรเจกต์ใช้ Publishable Key สำหรับฝั่ง browser ซึ่งเป็น public key และถูกควบคุมด้วย RLS. ห้ามใส่ Service Role Key หรือ Secret Key ลงใน Frontend.

## GitHub
```bash
git init
git add .
git commit -m "Initial activity calendar app"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```

## Flowchart
Source ผังงานอยู่ใน `flowchart.mmd`:
```mermaid
flowchart TD
    A([เริ่มต้น]) --> B[หน้าแรกของระบบ]
    B --> C{เข้าสู่ระบบแล้วหรือไม่?}
    C -->|ยัง| D[สมัครสมาชิก / เข้าสู่ระบบ]
    D --> E{ข้อมูลถูกต้องหรือไม่?}
    E -->|ไม่ถูกต้อง| D
    E -->|ถูกต้อง| F[ตรวจสอบสิทธิ์ผู้ใช้]
    C -->|เข้าสู่ระบบแล้ว| F
    F --> G[แสดงปฏิทินกิจกรรม]
    G --> H[เลือกกิจกรรม]
    H --> I[แสดงรายละเอียดกิจกรรม]
    I --> J{ผู้ดูแลระบบหรือไม่?}
    J -->|ใช่| K[เพิ่ม / แก้ไข / ลบกิจกรรม]
    J -->|ไม่ใช่| L[ดูข้อมูลกิจกรรม]
    K --> G
    L --> M{ออกจากระบบ?}
    M -->|ไม่| G
    M -->|ใช่| N[Logout]
    N --> O([สิ้นสุด])
```
เปิด draw.io (https://app.diagrams.net/) → Arrange > Insert > Advanced > Mermaid แล้ววางเนื้อหาจากไฟล์ `flowchart.mmd` จากนั้นจัดรูปแบบ/Export เป็น `images/flowchart.png` และแชร์ลิงก์ draw.io แบบ Anyone with the link can view เพื่อแนบใน README.
