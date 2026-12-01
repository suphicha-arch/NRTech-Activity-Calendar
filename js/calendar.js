import { supabase } from './supabase.js';
const list=document.querySelector('#activityList'),msg=document.querySelector('#message'),search=document.querySelector('#searchInput'),status=document.querySelector('#statusFilter');
const statusLabel={scheduled:'กำหนดการ',ongoing:'กำลังดำเนินการ',completed:'เสร็จสิ้น',cancelled:'ยกเลิก'};
const dateFmt=d=>d?new Date(d+'T00:00:00').toLocaleDateString('th-TH',{dateStyle:'long'}):'ไม่ระบุวันที่';
const timeFmt=t=>t?t.slice(0,5):'ไม่ระบุเวลา';
const {data:{user},error:authError}=await supabase.auth.getUser();if(authError||!user){location.href='index.html';}
document.querySelector('#logoutBtn').onclick=async()=>{await supabase.auth.signOut();location.href='index.html';};
const {data:role}=await supabase.from('user_roles').select('role').eq('user_id',user.id).maybeSingle();if(role?.role==='admin')document.querySelector('#adminLink').classList.remove('hidden');
async function load(){msg.textContent='กำลังโหลด...';let q=supabase.from('activities').select('*').order('activity_date',{ascending:true});if(status.value)q=q.eq('status',status.value);const {data,error}=await q;if(error){msg.textContent='โหลดข้อมูลไม่สำเร็จ: '+error.message;return;}const term=search.value.trim().toLowerCase();const rows=(data||[]).filter(a=>!term||[a.activity_name,a.location,a.description].some(v=>v?.toLowerCase().includes(term)));list.innerHTML=rows.map(a=>`<article class="activity-card"><span class="badge ${a.status}">${statusLabel[a.status]||a.status}</span><h3>${escapeHtml(a.activity_name)}</h3><div class="activity-meta"><div>📅 ${dateFmt(a.activity_date)}</div><div>🕒 ${timeFmt(a.start_time)}${a.end_time?' – '+timeFmt(a.end_time):''}</div><div>📍 ${escapeHtml(a.location||'ไม่ระบุสถานที่')}</div></div><p>${escapeHtml(a.description||'')}</p></article>`).join('')||'<div class="empty">ยังไม่มีกิจกรรมตามเงื่อนไขที่ค้นหา</div>';msg.textContent='';}
function escapeHtml(s=''){return s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
search.addEventListener('input',load);status.addEventListener('change',load);await load();
