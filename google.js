// Google Agenda direto no site: le, cria, edita e apaga. Carrega depois de crescer.js.
// G_ID e o ID do cliente OAuth (publico, nao e senha). Vazio, o app segue com a importacao de .ics.
'use strict';
const G_ID='';
const G_API='https://www.googleapis.com/calendar/v3/calendars/primary/events',G_ESC='https://www.googleapis.com/auth/calendar.events';
const gWeb=()=>!!G_ID&&!window.claude?.use;
let gTk=null;try{gTk=JSON.parse(sessionStorage.getItem('md:gtk'))}catch{}
const gLive=()=>gTk&&gTk.z>Date.now()+6e4;
const gLib=()=>window.google?.accounts?.oauth2?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.onload=ok;s.onerror=()=>no({code:'lib'});document.head.append(s)});
/* So abre a janela do Google quando a pessoa toca em conectar ou salvar */
async function gAuth(){
 if(gLive())return gTk.t;await gLib();
 return new Promise((ok,no)=>google.accounts.oauth2.initTokenClient({client_id:G_ID,scope:G_ESC,callback:r=>{if(r.error||!google.accounts.oauth2.hasGrantedAllScopes(r,G_ESC))return no({code:'negado'});gTk={t:r.access_token,z:Date.now()+r.expires_in*1000};try{sessionStorage.setItem('md:gtk',JSON.stringify(gTk))}catch{}ok(gTk.t)},error_callback:()=>no({code:'fechado'})}).requestAccessToken({prompt:P().gcal?'':'consent'}));
}
async function gReq(m,path='',body){
 const t=await gAuth(),r=await fetch(G_API+path,{method:m,headers:{Authorization:'Bearer '+t,...(body?{'Content-Type':'application/json'}:{})},body:body&&JSON.stringify(body)});
 if(r.status===401){gTk=null;try{sessionStorage.removeItem('md:gtk')}catch{}throw{code:'expirou'}}
 if(m==='DELETE'&&(r.ok||r.status===404||r.status===410))return{};if(!r.ok)throw{code:'http',s:r.status};return r.json();
}
async function gLer(){
 const l=[];let tk='';for(let i=0;i<6;i++){const q=new URLSearchParams({timeMin:dt(add(now(),-35)).toISOString(),timeMax:dt(add(now(),180)).toISOString(),singleEvents:'true',orderBy:'startTime',maxResults:'250',...(tk?{pageToken:tk}:{})});const r=await gReq('GET','?'+q);l.push(...(r.items||[]));tk=r.nextPageToken;if(!tk)break}
 const meus=new Set(E_().map(e=>e.ext).filter(Boolean));
 return l.filter(e=>!meus.has(e.id)&&!meus.has(e.recurringEventId)).map(gMap).filter(Boolean);
}
const gCorpo=e=>({summary:e.title,description:e.note||'',start:e.all?{date:e.date,dateTime:null,timeZone:null}:{date:null,dateTime:`${e.date}T${e.a}:00`,timeZone:Intl.DateTimeFormat().resolvedOptions().timeZone},end:e.all?{date:add(e.date,1),dateTime:null,timeZone:null}:{date:null,dateTime:`${e.date}T${e.b}:00`,timeZone:Intl.DateTimeFormat().resolvedOptions().timeZone},recurrence:e.rec?['RRULE:'+RR[e.rec]]:[],reminders:e.rem?{useDefault:false,overrides:[{method:'popup',minutes:+e.rem}]}:{useDefault:false,overrides:[]}});
const gErro=c=>({fechado:'A janela do Google foi fechada.',negado:'O Google não recebeu a permissão.',expirou:'A conexão expirou. Toque em atualizar.',lib:'Não consegui abrir o Google. Confira a internet.'}[c]||'O Google não respondeu agora.');
/* Um compromisso do planner vai para o Google. Se falhar, ele continua salvo aqui */
async function gEnviar(e){
 if(!gWeb()||demo)return;try{const r=e.ext?await gReq('PATCH','/'+encodeURIComponent(e.ext),gCorpo(e)):await gReq('POST','',gCorpo(e));e.ext=r.id;save('agenda');toast('Salvo aqui e no Google')}catch(x){toast('Salvo só aqui. '+gErro(x?.code))}
}
async function gApagar(id){if(!gWeb()||!id||demo)return;try{await gReq('DELETE','/'+encodeURIComponent(id))}catch(x){toast('Apagado só aqui. '+gErro(x?.code))}}
const gCache=w=>{try{if(w)localStorage.setItem('md:gcal',JSON.stringify({ev:GL.ev,at:GL.at}));else{const o=JSON.parse(localStorage.getItem('md:gcal'));if(o){GL.ev=o.ev||[];GL.at=o.at||0}}}catch{}};
const gSair=()=>{try{if(gLive())window.google?.accounts?.oauth2?.revoke(gTk.t);sessionStorage.removeItem('md:gtk');localStorage.removeItem('md:gcal')}catch{}gTk=null};
if(gWeb())gCache();
