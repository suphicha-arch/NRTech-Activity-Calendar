import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.49.8';
export const supabase=createClient('https://mbygkqetjrkzygmloxga.supabase.co','sb_publishable_QNN-sfhSKk9vfI3r8ljYkA_-OiKxTnC');
export const statusText={scheduled:'กำหนดการ',ongoing:'กำลังดำเนินการ',completed:'เสร็จสิ้น',cancelled:'ยกเลิก'};
export const esc=value=>String(value??'').replace(/[&<>\"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;',"'":'&#39;'}[ch]));
export const badge=status=>`<span class=\"badge ${status||'scheduled'}\">${statusText[status]||'กำหนดการ'}</span>`;
export const fmtTime=t=>t?String(t).slice(0,5):'ไม่ระบุเวลา';
export const fmtDate=d=>new Date(`${d}T00:00:00`).toLocaleDateString('th-TH',{day:'numeric',month:'long',year:'numeric'});
