// SHA-256("login:parol"). O'zgartirish yo'li README da.
const ADMIN_HASH='63b8cf0e760b37b5c4dfe4f1993d777a3f368bf60b2d0f53c6f86543cf85fddb';
const isAdmin=()=>{try{return sessionStorage.getItem('cs_admin')===ADMIN_HASH}catch{return false}};
function adminPage(app){
 if(isAdmin()){
  admin(app);
  app.insertAdjacentHTML('afterbegin','<div class="row"><button id="out">Chiqish</button></div>');
  $('#out').onclick=()=>{try{sessionStorage.removeItem('cs_admin')}catch{}app.onclick=null;render()};
  return;
 }
 app.onclick=null;
 app.innerHTML=`<form class="card login" id="login"><h2>Admin</h2><label>Login<input name="user" autocomplete="username" required></label><label>Parol<input name="pass" type="password" autocomplete="current-password" required></label><button class="main">Kirish</button></form>`;
 $('#login').onsubmit=async e=>{
  e.preventDefault();const f=e.target;
  try{
   const buf=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(f.user.value.trim()+':'+f.pass.value));
   const hex=[...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,'0')).join('');
   if(hex!==ADMIN_HASH)return toast('Login yoki parol noto‘g‘ri');
   sessionStorage.setItem('cs_admin',hex);render();
  }catch{toast('Kirib bo‘lmadi: saytni localhost yoki https orqali oching')}
 };
}
