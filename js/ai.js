let chat=load('cs_chat',[]),waiting=false,aiError='';
const MODES=[['Kodni tushuntir','Объясни код','Explain this code'],['Xatolarni top','Найди ошибки','Find the errors'],['Kodni tuzat','Исправь код','Fix this code'],['Kodni tekshir (review)','Сделай ревью','Review this code'],['Mashq yaratib ber','Составь упражнения','Create exercises']];
const fmt=s=>s.split('```').map((p,i)=>i%2?`<pre>${esc(p.replace(/^[\w+-]*\n/,''))}</pre>`:`<span class="txt">${esc(p)}</span>`).join('');
function ai(app){
 app.innerHTML=`<h1>${tr(['AI yordamchi','AI-помощник','AI assistant'])}</h1>
 <div class="row">${MODES.map((m,i)=>`<button data-mode="${i}">${tr(m)}</button>`).join('')}</div>
 <div>${chat.map((m,i)=>`<div class="card msg ${m.role}">${fmt(m.content)}${m.role==='assistant'?`<div><button data-copy="${i}">${tr(['Nusxalash','Копировать','Copy'])}</button></div>`:''}</div>`).join('')}</div>
 ${waiting?`<p>⏳ ${tr(['Javob yozilmoqda...','Печатает...','Thinking...'])}</p>`:''}${aiError?`<p class="note">${esc(aiError)}</p>`:''}
 <label>${tr(['Savol yoki kod','Вопрос или код','Question or code'])}<textarea id="ask" rows="5"></textarea></label>
 <div class="row"><button class="main" data-send="1" ${waiting?'disabled':''}>${tr(['Yuborish','Отправить','Send'])}</button><button data-editor="1">${tr(['Muharrirdagi kodni qo‘shish','Вставить код из редактора','Add editor code'])}</button><button data-regen="1">${tr(['Qayta javob','Повторить','Regenerate'])}</button><button data-wipe="1">${t('clear')}</button></div>`;
 const box=$('#ask');box.value=load('cs_draft','');box.oninput=()=>store('cs_draft',box.value);
 const redraw=()=>{if(location.hash==='#ai')ai(app)};
 const request=async()=>{
  waiting=true;aiError='';redraw();
  try{
   if(location.protocol==='file:')throw new Error(tr(['AI uchun serverni ishga tushiring (README) va http://localhost:3000 ni oching.','Для AI запустите сервер (README) и откройте http://localhost:3000.','To use AI, start the server (README) and open http://localhost:3000.']));
   const r=await fetch('/api/ai',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({lang,messages:chat.slice(-9)})});
   const d=await r.json();if(!r.ok)throw new Error(d.error);
   chat.push({role:'assistant',content:d.text});store('cs_chat',chat);
  }catch(e){aiError=e.message}
  waiting=false;redraw();
 };
 app.onclick=e=>{const d=e.target.dataset;
  if(d.mode){box.value=tr(MODES[d.mode])+':\n'+box.value;store('cs_draft',box.value);box.focus()}
  if(d.editor){box.value+=`\n\`\`\`${tab}\n${code[tab]}\n\`\`\``;store('cs_draft',box.value)}
  if(d.copy)navigator.clipboard.writeText(chat[d.copy].content).then(()=>toast('OK'),()=>toast(t('fail')));
  if(waiting)return;
  if(d.send&&box.value.trim()){chat.push({role:'user',content:box.value.trim()});store('cs_chat',chat);store('cs_draft','');request()}
  if(d.regen&&chat.length){if(chat.at(-1).role==='assistant')chat.pop();request()}
  if(d.wipe){chat=[];aiError='';store('cs_chat',chat);redraw()}};
}
