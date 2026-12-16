const $=s=>document.querySelector(s);
let lang=load('cs_lang','uz'),done=load('cs_done',{});
const START={html:'<h1>CodeSchool</h1>\n<button onclick="hi()">Click</button>',css:'body { font-family: sans-serif; }',js:'function hi() {\n  console.log("Salom!");\n}'};
let code={...START,...load('cs_code',{})},tab='html';
let DB=load('cs_courses',null)||structuredClone(COURSES);
const tr=a=>a[['uz','ru','en'].indexOf(lang)]??a[0], t=k=>tr(UI[k]);
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function toast(m){const e=$('#toast');e.textContent=m;e.className='show';setTimeout(()=>e.className='',1800)}
function award(key,xp){if(done[key])return;done[key]=xp;if(!store('cs_done',done))toast(t('fail'));else toast('+'+xp+' XP')}
const xp=()=>Object.values(done).reduce((a,b)=>a+b,0);
const progress=c=>c.lessons.filter((_,i)=>done[c.id+':'+i]).length;
const DESC={html:['Veb-sahifa tuzilishi.','Структура веб-страницы.','The structure of web pages.'],css:['Ranglar va joylashuv.','Цвета и расположение.','Colors and layout.'],js:['Sahifaga mantiq va harakat.','Логика и интерактивность.','Logic and interactivity.']};
const cards=()=>'<div class="grid">'+DB.map(c=>`<div class="card course" data-c="${c.id}"><h2>${esc(c.name)}</h2><p>${DESC[c.id]?tr(DESC[c.id]):''}</p><progress max="${c.lessons.length||1}" value="${progress(c)}"></progress><small>${progress(c)} / ${c.lessons.length}</small><a class="btn" href="#course-${c.id}">${t('start')}</a></div>`).join('')+'</div>';
const extra=()=>`<section class="block"><h2>${tr(['Qanday ishlaydi','Как это работает','How it works'])}</h2><div class="grid steps">${[['Darsni o‘qing','Прочитайте урок','Read a lesson'],['Kodni sinab ko‘ring','Попробуйте код','Try the code'],['Testdan o‘tib XP oling','Пройдите тест и получите XP','Pass the quiz and earn XP']].map(x=>`<div class="card"><h2>${tr(x)}</h2></div>`).join('')}</div></section>
<section class="block"><h2>FAQ</h2>${[[['Bilim talab qilinadimi?','Нужны ли знания?','Do I need experience?'],['Yo‘q, darslar noldan boshlanadi.','Нет, уроки начинаются с нуля.','No, lessons start from zero.']],[['Progress qayerda saqlanadi?','Где хранится прогресс?','Where is progress stored?'],['Faqat shu brauzerda.','Только в этом браузере.','Only in this browser.']]].map(([q,a])=>`<details><summary>${tr(q)}</summary><p>${tr(a)}</p></details>`).join('')}</section>`;

function render(){
 document.documentElement.lang=lang;$('#lang').value=lang;
 $('#nav').innerHTML=['home','courses','editor'].map(k=>`<a href="${document.body.dataset.page==='admin'?'index.html':''}#${k}" class="${(location.hash.slice(1)||'home')===k?'on':''}">${t(k)}</a>`).join('');
 const levels=['Beginner','Learner','Coder','Developer'];
 $('#xp').textContent=`${xp()} XP, ${levels[Math.min(3,Math.floor(xp()/40))]}`;
 const [page,id]=location.hash.slice(1).split('-'),app=$('#app');
 const c=DB.find(x=>x.id===id);
 if(document.body.dataset.page==='admin')return adminPage(app);
 if(page==='editor')return editor(app);
 if(page==='course'&&c){
  app.innerHTML=`<h1>${esc(c.name)}</h1>`+c.lessons.map((l,i)=>i&&!done[c.id+':'+(i-1)]?`<div class="card"><h2>🔒 ${esc(tr(l.title))}</h2></div><br>`:
  `<div class="card"><h2>${esc(tr(l.title))}</h2><p>${esc(tr(l.text))}</p><pre>${esc(l.code)}</pre><div class="row"><button data-try="${i}">${t('try')}</button><button class="main" data-done="${i}" ${done[c.id+':'+i]?'disabled':''}>${done[c.id+':'+i]?t('completed'):t('done')}</button></div></div><br>`).join('')+
  `<div class="card" id="quiz">${quizHTML(c)}</div>`;
  app.onclick=e=>{const d=e.target.dataset;
   if(d.done){award(c.id+':'+d.done,10);render()}
   if(d.try){const l=c.lessons[d.try];code[l.lang]=l.code;tab=l.lang;location.hash='editor'}
   quizClick(c,e.target)};
  return;
 }
 app.onclick=null;
 const search=`<input id="find" type="search" placeholder="🔍 HTML, CSS..." aria-label="Search">`;
 app.innerHTML=(page==='courses'?`<h1>${t('courses')}</h1>${search}<br>`:`<section class="hero"><div><h1>${t('hero')}</h1><p>${t('sub')}</p><a class="btn" href="#courses">${t('start')}</a><a href="#editor">${t('editor')}</a></div><div class="window" aria-hidden="true"><div class="bar">index.html</div><pre>&lt;h1&gt;Hello, developer!&lt;/h1&gt;\n&lt;button&gt;Run&lt;/button&gt;</pre><div class="out"><h2>Hello, developer!</h2><span class="btn">Run</span></div></div></section><section class="block"><h2>${t('courses')}</h2></section>`)+cards()+(page==='courses'?'':extra());
 const f=$('#find');if(f)f.oninput=()=>app.querySelectorAll('.course').forEach(x=>x.hidden=!x.querySelector('h2').textContent.toLowerCase().includes(f.value.toLowerCase()));
}

function editor(app){
 app.onclick=null;
 app.innerHTML=`<div class="row">${['html','css','js'].map(k=>`<button data-tab="${k}">${k.toUpperCase()}</button>`).join('')}</div>
 <div class="grid"><textarea id="src" spellcheck="false" aria-label="Code"></textarea><iframe id="frame" sandbox="allow-scripts" title="Preview"></iframe></div>
 <div class="row">${['run','save','reset','clear','download'].map(k=>`<button data-act="${k}" ${k==='run'?'class="main"':''}>${t(k)}</button>`).join('')}</div><h3>Console</h3><div id="console"></div>`;
 const src=$('#src');
 const show=()=>{src.value=code[tab];app.querySelectorAll('[data-tab]').forEach(b=>b.classList.toggle('main',b.dataset.tab===tab))};
 const build=(withLog)=>{
  const hook=withLog?`<script>const s=(...a)=>parent.postMessage({log:a.map(x=>{try{return typeof x==='object'?JSON.stringify(x):String(x)}catch{return String(x)}}).join(' ')},'*');console.log=console.warn=console.error=s;onerror=(m,_,l)=>s('Error: '+m+' (line '+l+')')<\/script>`:'';
  return `<!doctype html><meta charset="utf-8">${hook}<style>${code.css}</style>${code.html}<script>${code.js.replace(/<\/script/gi,'<\\/script')}<\/script>`};
 const run=()=>{$('#console').textContent='';$('#frame').srcdoc=build(true)};
 src.oninput=()=>code[tab]=src.value;
 app.onclick=e=>{const {tab:k,act}=e.target.dataset;
  if(k){tab=k;show()}
  if(act==='run')run();
  if(act==='save')toast(store('cs_code',code)?t('saved'):t('fail'));
  if(act==='reset'){code={...START};show();run()}
  if(act==='clear'){code[tab]='';show()}
  if(act==='download'){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([build(false)],{type:'text/html'}));a.download='project.html';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}};
 show();run();
}
addEventListener('message',e=>{const f=$('#frame'),c=$('#console');if(f&&c&&e.source===f.contentWindow&&typeof e.data?.log==='string')c.textContent+=e.data.log+'\n'});
$('#lang').onchange=e=>{lang=e.target.value;store('cs_lang',lang);render()};
const theme=v=>document.documentElement.dataset.theme=v;
theme(load('cs_theme','dark'));
$('#theme').onclick=()=>{const v=document.documentElement.dataset.theme==='dark'?'light':'dark';theme(v);store('cs_theme',v)};
addEventListener('hashchange',()=>{render();scrollTo(0,0)});
render();
