const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
const store=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
const Q=(uz,ru,en,o,a)=>({t:[uz,ru,en],o,a});
const EXTRA={
html:[Q('Paragraf tegi qaysi?','Какой тег создаёт абзац?','Which tag makes a paragraph?',['<p>','<br>','<pg>'],0),
Q('Havola manzili qaysi atributda?','В каком атрибуте адрес ссылки?','Which attribute holds a link address?',['src','href','link'],1),
Q('Rasm tavsifi qaysi atributda?','Какой атрибут описывает картинку?','Which attribute describes an image?',['name','info','alt'],2),
Q('Tartibsiz ro‘yxat tegi qaysi?','Какой тег создаёт маркированный список?','Which tag makes an unordered list?',['<ul>','<ol>','<li>'],0)],
css:[Q('Fonni qaysi xususiyat belgilaydi?','Какое свойство задаёт фон?','Which property sets the background?',['color','background','border'],1),
Q('Class selektori qaysi belgi bilan boshlanadi?','С какого знака начинается селектор класса?','Which symbol starts a class selector?',['#','@','.'],2),
Q('Flexbox qanday yoqiladi?','Как включить Flexbox?','How do you turn on Flexbox?',['display: flex','position: flex','flex: on'],0),
Q('Ichki bo‘shliq xususiyati qaysi?','Какое свойство задаёт внутренний отступ?','Which property sets inner spacing?',['margin','padding','gap'],1)],
js:[Q('Qayta tayinlanmaydigan o‘zgaruvchi?','Переменная без переприсваивания?','Which binding cannot be reassigned?',['let','var','const'],2),
Q('Konsolga chiqarish buyrug‘i qaysi?','Как вывести в консоль?','How do you print to the console?',['console.log()','print()','echo'],0),
Q('2 + "2" natijasi?','Что даст 2 + "2"?','What is 2 + "2"?',['4','"22"','Error'],1),
Q('Funksiyadan qiymat qaytaruvchi so‘z?','Что возвращает значение из функции?','Which keyword returns a value?',['break','yield','return'],2)]};
let qi=load('cs_qi',{}),busy=false;
const questions=c=>[c.q,...(EXTRA[c.id]||[])];
function quizHTML(c){
 const all=questions(c),n=qi[c.id]||0,q=all[n];
 if(!q)return `<h2>${t('quiz')}</h2><p>🎉 ${tr(['Test tugadi!','Тест пройден!','Quiz complete!'])} ${all.length}/${all.length}</p><button data-again="1">${tr(['Qaytadan','Заново','Restart'])}</button>`;
 return `<h2>${t('quiz')} ${n+1}/${all.length}</h2><p>${esc(tr(q.t))}</p><div class="row">${q.o.map((o,i)=>`<button data-answer="${i}">${esc(o)}</button>`).join('')}</div>`;
}
function quizClick(c,el){
 const box=document.getElementById('quiz'),{answer,again}=el.dataset;
 if(again){qi[c.id]=0;store('cs_qi',qi);box.innerHTML=quizHTML(c);return}
 if(answer===undefined||busy)return;
 if(+answer!==questions(c)[qi[c.id]||0].a){el.classList.add('bad');toast(t('wrong'));return}
 busy=true;el.classList.add('good');toast(t('right'));
 setTimeout(()=>{busy=false;qi[c.id]=(qi[c.id]||0)+1;store('cs_qi',qi);
  if(qi[c.id]>=questions(c).length){award('q'+c.id,20);render()}
  else if(box.isConnected)box.innerHTML=quizHTML(c)},800);
}
