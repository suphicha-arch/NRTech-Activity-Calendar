import { supabase } from './supabase.js';
const loginForm=document.querySelector('#loginForm'),registerForm=document.querySelector('#registerForm'),message=document.querySelector('#message');
const loginEmail=document.querySelector('#loginEmail'),loginPassword=document.querySelector('#loginPassword');
const registerEmail=document.querySelector('#registerEmail'),registerPassword=document.querySelector('#registerPassword');
const studentId=document.querySelector('#studentId'),fullName=document.querySelector('#fullName'),department=document.querySelector('#department');
const loginTab=document.querySelector('#loginTab'),registerTab=document.querySelector('#registerTab');
function setTab(which){const login=which==='login';loginForm.classList.toggle('hidden',!login);registerForm.classList.toggle('hidden',login);loginTab.classList.toggle('active',login);registerTab.classList.toggle('active',!login);message.textContent='';}
loginTab.onclick=()=>setTab('login');registerTab.onclick=()=>setTab('register');
const {data:{session}}=await supabase.auth.getSession();if(session)location.href='calendar.html';
loginForm.addEventListener('submit',async e=>{e.preventDefault();message.textContent='กำลังเข้าสู่ระบบ...';const {error}=await supabase.auth.signInWithPassword({email:loginEmail.value,password:loginPassword.value});if(error){message.textContent=error.message;return;}location.href='calendar.html';});
registerForm.addEventListener('submit',async e=>{e.preventDefault();message.textContent='กำลังสมัครสมาชิก...';const {data,error}=await supabase.auth.signUp({email:registerEmail.value,password:registerPassword.value,options:{data:{student_staff_id:studentId.value,full_name:fullName.value,department:department.value}}});if(error){message.textContent=error.message;return;}message.textContent=data.session?'สมัครสำเร็จ กำลังเข้าสู่ระบบ...':'สมัครสำเร็จ กรุณาตรวจสอบอีเมลเพื่อยืนยันบัญชี';if(data.session)location.href='calendar.html';});
