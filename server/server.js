// Node 18+. Ishga tushirish: node server/server.js
const http=require('http'),fs=require('fs'),path=require('path');
const ROOT=path.resolve(__dirname,'..'),PORT=+process.env.PORT||3000,KEY=process.env.ANTHROPIC_API_KEY;
const LANG={uz:'Uzbek (Latin)',ru:'Russian',en:'English'},hits=[];
const TYPES={'.html':'text/html','.js':'text/javascript','.css':'text/css'};
const send=(res,code,data)=>{res.writeHead(code,{'Content-Type':'application/json; charset=utf-8'});res.end(JSON.stringify(data))};

async function ask(messages,lang){
 const system=`You are CodeSchool's programming tutor. Answer in ${LANG[lang]||LANG.uz}. Explain simply, step by step. Put code in triple backticks.`;
 const url=KEY?'https://api.anthropic.com/v1/messages':'http://127.0.0.1:11434/api/chat';
 const headers={'Content-Type':'application/json',...(KEY&&{'x-api-key':KEY,'anthropic-version':'2023-06-01'})};
 const body=KEY?{model:process.env.AI_MODEL||'claude-haiku-5-5',max_tokens:2000,system,messages}
  :{model:process.env.OLLAMA_MODEL||'llama3.2',stream:false,messages:[{role:'system',content:system},...messages]};
 const r=await fetch(url,{method:'POST',headers,body:JSON.stringify(body),signal:AbortSignal.timeout(120000)});
 if(!r.ok)throw new Error(`AI ${r.status}: ${(await r.text()).slice(0,300)}`);
 const d=await r.json();
 return KEY?d.content.filter(x=>x.type==='text').map(x=>x.text).join('\n'):d.message.content;
}

http.createServer((req,res)=>{
 if(![`localhost:${PORT}`,`127.0.0.1:${PORT}`].includes(req.headers.host))return send(res,403,{error:'Forbidden'});
 const url=req.url.split('?')[0];
 if(req.method==='POST'&&url==='/api/ai'){
  if(!(req.headers['content-type']||'').startsWith('application/json'))return send(res,415,{error:'JSON only'});
  const now=Date.now();while(hits.length&&now-hits[0]>60000)hits.shift();
  if(hits.length>=15)return send(res,429,{error:'1 daqiqada 15 tadan ko‘p so‘rov yuborildi'});
  hits.push(now);
  let raw='';req.setEncoding('utf8');
  req.on('data',c=>{raw+=c;if(raw.length>60000)req.destroy()});
  req.on('end',async()=>{
   let b;try{b=JSON.parse(raw);if(!b.messages.length||!b.messages.every(m=>['user','assistant'].includes(m.role)&&typeof m.content==='string'))throw 0}catch{return send(res,400,{error:'Noto‘g‘ri so‘rov'})}
   try{send(res,200,{text:await ask(b.messages,b.lang)})}
   catch(e){console.error(e.message);send(res,502,{error:KEY?'AI xizmati javob bermadi. API kalit va balansni tekshiring.':'Ollama javob bermadi. Ollama ishlayotganini va model yuklanganini tekshiring.'})}
  });return;
 }
 const rel=url==='/'?'index.html':url.slice(1);
 if(!/^(index\.html|(css|js)\/[\w-]+\.(css|js))$/.test(rel))return send(res,404,{error:'Not found'});
 fs.readFile(path.join(ROOT,rel),(err,data)=>{if(err)return send(res,404,{error:'Not found'});res.writeHead(200,{'Content-Type':TYPES[path.extname(rel)]+'; charset=utf-8'});res.end(data)});
}).listen(PORT,'127.0.0.1',()=>console.log(`CodeSchool: http://localhost:${PORT}  (AI: ${KEY?'Claude':'Ollama'})`));
