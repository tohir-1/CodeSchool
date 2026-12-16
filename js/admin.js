let sel=0;
function download(name,text){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text]));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
const str=x=>typeof x==='string';
const tri=a=>Array.isArray(a)&&a.length===3&&a.every(str);
const valid=d=>Array.isArray(d)&&d.length&&d.every(c=>c&&/^[a-z0-9]+$/.test(c.id)&&str(c.name)&&Array.isArray(c.lessons)&&c.lessons.every(l=>l&&tri(l.title)&&tri(l.text)&&str(l.code)&&['html','css','js'].includes(l.lang))&&c.q&&tri(c.q.t)&&Array.isArray(c.q.o)&&c.q.o.every(str)&&Number.isInteger(c.q.a));
const blank=v=>[v,v,v];
const newLesson=()=>({title:blank('Yangi dars'),text:blank('Dars matni'),code:'<p>Kod</p>',lang:'html'});

function admin(app){
 sel=Math.min(sel,DB.length-1);
 const c=DB[sel],i=['uz','ru','en'].indexOf(lang);
 const field=(id,label,v,area)=>`<label>${label}${area?`<textarea id="${id}" rows="${area}">${esc(v)}</textarea>`:`<input id="${id}" value="${esc(v)}">`}</label>`;
 const stat=(n,l)=>`<div class="card stat"><b>${n}</b>${l}</div>`;
 app.innerHTML=`<h1>Admin panel</h1>
 <p class="note">Lokal rejim: server yo‘q. O‘zgarishlar faqat shu brauzerda saqlanadi. Hammaga chiqarish uchun data.js ni yuklab, saytdagi js/data.js o‘rniga qo‘ying. Matnlar tanlangan tilda (${lang}) tahrirlanadi.</p>
 <div class="grid">${stat(DB.length,'Kurslar')}${stat(DB.reduce((n,x)=>n+x.lessons.length,0),'Darslar')}${stat(DB.reduce((n,x)=>n+progress(x),0),'Siz tugatgan darslar')}${stat(xp(),'Sizning XP')}</div>
 <div class="row"><select id="pick">${DB.map((x,n)=>`<option value="${n}" ${n===sel?'selected':''}>${esc(x.name)}</option>`).join('')}</select><button data-a="addCourse">+ Kurs</button><button data-a="delCourse">Kursni o‘chirish</button></div>
 <div class="card">${field('cname','Kurs nomi',c.name)}
 ${c.lessons.map((l,n)=>`<details><summary>${n+1}. ${esc(l.title[i])}</summary>${field('t'+n,'Sarlavha',l.title[i])}${field('x'+n,'Matn',l.text[i],4)}${field('k'+n,'Kod',l.code,5)}<label>Kod turi<select id="g${n}">${['html','css','js'].map(g=>`<option ${g===l.lang?'selected':''}>${g}</option>`).join('')}</select></label><button data-a="delLesson" data-n="${n}">Darsni o‘chirish</button></details>`).join('')}
 <button data-a="addLesson">+ Dars</button>
 <h3>Test</h3>${field('qt','Savol',c.q.t[i])}${c.q.o.map((o,n)=>field('o'+n,'Variant '+(n+1),o)).join('')}
 <label>To‘g‘ri variant<select id="qa">${c.q.o.map((_,n)=>`<option value="${n}" ${n===c.q.a?'selected':''}>${n+1}</option>`).join('')}</select></label></div>
 <div class="row"><button class="main" data-a="save">Saqlash</button><button data-a="data">data.js yuklab olish</button><button data-a="backup">Zaxira (JSON)</button><label class="btn">JSON import<input type="file" id="imp" accept=".json" hidden></label><button data-a="restore">Asl kurslarni tiklash</button><button data-a="wipe">Progressni o‘chirish</button></div>`;
 const read=()=>{const v=id=>$('#'+id).value;c.name=v('cname').trim()||c.name;
  c.lessons.forEach((l,n)=>{l.title[i]=v('t'+n);l.text[i]=v('x'+n);l.code=v('k'+n);l.lang=v('g'+n)});
  c.q.t[i]=v('qt');c.q.o=c.q.o.map((_,n)=>v('o'+n));c.q.a=+v('qa')};
 const persist=()=>{toast(store('cs_courses',DB)?t('saved'):t('fail'));render()};
 $('#pick').onchange=e=>{read();store('cs_courses',DB);sel=+e.target.value;render()};
 $('#imp').onchange=async e=>{try{const d=JSON.parse(await e.target.files[0].text());if(!valid(d))throw 0;DB=d;sel=0;persist()}catch{toast('Fayl formati noto‘g‘ri')}};
 app.onclick=e=>{const {a,n}=e.target.dataset;if(!a)return;read();
  if(a==='addCourse'){DB.push({id:'c'+Date.now().toString(36),name:'Yangi kurs',lessons:[newLesson()],q:{t:blank('Savol?'),o:['A','B','C'],a:0}});sel=DB.length-1}
  if(a==='delCourse'){if(DB.length<2||!confirm('Kurs o‘chirilsinmi?'))return;DB.splice(sel,1);sel=0}
  if(a==='addLesson')c.lessons.push(newLesson());
  if(a==='delLesson'){if(!confirm('Dars o‘chirilsinmi?'))return;
   for(let k=+n;k<c.lessons.length;k++){const next=done[c.id+':'+(k+1)];if(next)done[c.id+':'+k]=next;else delete done[c.id+':'+k]}
   store('cs_done',done);c.lessons.splice(+n,1)}
  if(a==='data')return download('data.js',`const UI=${JSON.stringify(UI)};\nconst COURSES=${JSON.stringify(DB)};\n`);
  if(a==='backup')return download('codeschool-backup.json',JSON.stringify(DB));
  if(a==='restore'){if(!confirm('O‘zgarishlar o‘chirilsinmi?'))return;DB=structuredClone(COURSES);sel=0}
  if(a==='wipe'){if(confirm('Progress o‘chirilsinmi?')){done={};qi={};store('cs_done',done);store('cs_qi',qi);render()}return}
  persist()};
}
