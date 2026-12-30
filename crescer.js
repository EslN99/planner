// Para crescer: hábitos por fase do ciclo, Google Agenda e retrospectiva. Carrega depois de resumo.js.
'use strict';
/* ---------- Hábitos por fase ---------- */
const FS={men:'Na menstruação',fol:'Na fase folicular',fer:'Na janela fértil',lut:'Na fase lútea',res:'Entre menstruações'};
const FN={men:'a menstruação',fol:'a fase folicular',fer:'a janela fértil',lut:'a fase lútea',res:'os dias entre menstruações'};
const FSQ={
men:['Dias de recolher um pouco o ritmo.',[['Bolsa morna na barriga','corpo','noite','Calor local pode aliviar a cólica.'],['Alongamento leve','corpo','manha','Dez minutos, sem forçar.'],['Deitar meia hora antes','sono','noite','Um descanso a mais, se der.'],['Chá quente sem pressa','mente','tarde','Uma pausa só sua.']]],
fol:['Bom momento para testar algo novo.',[['Treino com mais energia','corpo','manha','Se o corpo pedir movimento.'],['Vinte minutos de algo novo','mente','livre','Aula, receita ou leitura.'],['Planejar a semana','foco','manha','Escolha três prioridades.'],['Caminhada ao ar livre','corpo','tarde','Luz do dia e música boa.']]],
fer:['Aproveite para estar com gente querida.',[['Encontro com quem amo','social','livre','Café, ligação ou jantar.'],['Meu treino preferido','corpo','manha','Aquele que dá alegria.'],['Skincare com calma','pele','noite','Sem etapa extra, só presença.'],['Água sempre por perto','agua','livre','A garrafa vai junto.']]],
lut:['Hora de simplificar o que der.',[['Luz baixa à noite','sono','noite','Uma hora antes de dormir.'],['Yoga suave','corpo','tarde','Quinze minutos bastam.'],['Respirar por cinco minutos','mente','noite','Só inspirar e soltar.'],['Deixar algo para depois','foco','manha','Risque uma tarefa da lista.']]],
res:['Dias de manter o que já funciona.',[['Caminhada ao ar livre','corpo','tarde','Luz do dia e música boa.'],['Skincare com calma','pele','noite','Sem etapa extra, só presença.'],['Vinte minutos de algo novo','mente','livre','Aula, receita ou leitura.'],['Luz baixa à noite','sono','noite','Uma hora antes de dormir.']]]};
let phC=null,phM={};
const phReset=()=>{phC=null;phM={}};
function phaseOf(k){if(!P().cyOn)return'';if(k in phM)return phM[k];phC??=cyc();return phM[k]=cDay(k,phC)?.ph||''}
const phs=()=>CY().goal==='hormonal'?['men','res']:['men','fol','fer','lut'];
const fqHas=(f,t)=>S.main.habits.some(h=>h.status!=='archived'&&h.title===t&&h.freq.t==='fase'&&h.freq.f===f);
const GR={mood:['mais alto','mais baixo'],energy:['mais alta','mais baixa'],skin:['melhor','pior'],sleep:['melhor','pior']};
let faS='',faM='energy';
const fqRow=(f,x,i)=>`<div class="ins"><span>${x[0]}<br><span class="m">${x[3]}</span></span>${fqHas(f,x[0])?'<span class="m">Adicionado</span>':`<button class="btn o" data-a="faAdd" data-v="${f}:${i}" aria-label="Adicionar ${x[0]}">${ic('plus')}Adicionar</button>`}</div>`;
function phAvg(m){const o={};for(const k0 in S.m)for(const k in S.m[k0].days){const v=S.m[k0].days[k][m];if(!v||k<add(now(),-180)||k>now())continue;const f=phaseOf(k);if(f)(o[f]??=[]).push(v)}return phs().map(f=>[f,o[f]?.length>2?o[f].reduce((a,b)=>a+b,0)/o[f].length:null])}
function faseSec(){
 const at=phaseOf(now());if(!at)return'';const f=phs().includes(faS)?faS:phs().includes(at)?at:phs()[0],q=FSQ[f],l=phAvg(faM),ok=l.filter(x=>x[1]!=null),s=[...ok].sort((a,b)=>b[1]-a[1]),nm=NIV[faM][0];
 return`<div class="two sec"><section><h2 class="hx">Hábitos para cada fase</h2><div class="row wrap" style="gap:7px">${phs().map(x=>pr('faS',x,x===f,`<i class="dot" style="background:${FA[x][1]}"></i>${FA[x][0]}`)).join('')}</div><p class="gap">${q[0]}${f===at?' Você está aqui hoje.':''}</p><div class="gap">${q[1].map((x,i)=>fqRow(f,x,i)).join('')}</div><p class="m gap">Aparecem só nessa fase. São ideias gerais: siga o que o seu corpo pedir.</p></section>
 <section><h2 class="hx">Como você fica em cada fase</h2><div class="row wrap" style="gap:7px">${Object.keys(NIV).map(k=>pr('faM',k,k===faM,NIV[k][0])).join('')}</div>${ok.length>1?`<div class="gap">${l.map(([k,v])=>`<div class="al fa"><span>${FA[k][0]}</span><b>${v==null?'Poucos dias':nf(Math.round(v*10)/10)+' de 5'}</b><div class="bar"><i style="width:${(v||0)*20}%;background:${FA[k][1]}"></i></div></div>`).join('')}</div><p class="gap">${s[0][1]-s.at(-1)[1]>=.4?`${nm} em média ${GR[faM][0]} n${FN[s[0][0]]} e ${GR[faM][1]} n${FN[s.at(-1)[0]]}.`:`${nm}: quase igual em todas as fases.`}</p><p class="m">Média dos seus registros em 180 dias.</p>`:'<p class="m gap">Marque como você está por alguns dias em fases diferentes.</p>'}</section></div>`;
}
function faseCard(){
 if(!P().cyHome||day!==now())return'';const f=phaseOf(now()),q=FSQ[f];if(!q)return'';const l=q[1].map((x,i)=>[x,i]).filter(([x])=>!fqHas(f,x[0])).slice(0,2);if(!l.length)return'';
 return`<section><h2>Para ${FN[f]}</h2><p class="m">${q[0]}</p><div class="gap">${l.map(([x,i])=>fqRow(f,x,i)).join('')}</div></section>`;
}

/* ---------- Google Agenda ---------- */
/* No Claude, le pelo conector. No site, importa o arquivo .ics. Nada vai para o Google sem toque dela. */
AC.google='#8296AB';
const GL={st:'',ev:[],at:0,msg:''},GSV='Google Calendar';
const icsL=()=>S.p.agenda.ics||[];
const hmD=d=>hhmm(d.getHours()*60+d.getMinutes());
const gOn=(e,k)=>e.z?k>=e.date&&k<=e.z:onRec(e.date,e.rec,k)&&!(e.until&&k>e.until)&&!(e.skip||[]).includes(k);
const gEv=k=>[...icsL(),...(demo?[]:GL.ev)].filter(e=>gOn(e,k)).map(e=>({...e,id:'g:'+e.id,area:'google',rem:''}));
function gMap(e){
 if(!e?.start||e.status==='cancelled')return null;const t=String(e.summary||'Sem título').slice(0,120),link=/^https:\/\//.test(e.htmlLink||'')?e.htmlLink:'';
 if(e.start.date){const z=e.end?.date?add(e.end.date,-1):e.start.date;return{id:e.id,title:t,date:e.start.date,z:z<e.start.date?e.start.date:z,all:true,a:'',b:'',link}}
 const a=new Date(e.start.dateTime),b=new Date(e.end?.dateTime||e.start.dateTime);if(isNaN(a))return null;const k=key(a),x=hmD(a),y=key(b)>k?'23:59':hmD(b);
 return{id:e.id,title:t,date:k,all:false,a:x,b:y>x?y:hhmm(Math.min(mins(x)+15,1439)),link};
}
const GER={server_not_connected:'Conecte o Google Calendar no seu Claude e tente de novo.',needs_reauth:'A conexão expirou. Reconecte o Google Calendar no seu Claude.',approval_required:'Permita a leitura da agenda para continuar.',blocked_by_policy:'Sua organização não permite esta conexão.'};
async function gPull(say){
 if(demo||GL.st==='load')return;GL.st='load';soft();
 try{
  if(gWeb()){if(!say&&!gLive()){GL.st='';return}const ev=await gLer();if(demo)return;GL.ev=ev;GL.at=Date.now();GL.st='ok';GL.msg='';gCache(1);if(!P().gcal){P().gcal=true;save()}if(say)toast(`${ev.length} compromissos do Google`);if($('#dlg').open&&$('#gdl'))close();render();return}
  const m=window.claude?.use?await claude.use('mcp').catch(()=>null):null;if(!m)throw{code:'none'};
  const base={startTime:add(now(),-35)+'T00:00:00',endTime:add(now(),92)+'T00:00:00',pageSize:250,orderBy:'startTime'},l=[];let tk='';
  for(let i=0;i<4;i++){const r=await m.callTool(GSV,'list_events',tk?{...base,pageToken:tk}:base),p=r.payload||{};l.push(...(p.events||[]));tk=p.nextPageToken;if(!tk)break}
  if(demo)return;GL.ev=l.map(gMap).filter(Boolean);GL.at=Date.now();GL.st='ok';GL.msg='';if(!P().gcal){P().gcal=true;save()}if(say)toast(`${GL.ev.length} compromissos do Google`);
 }catch(e){if(gWeb()){GL.st='err';GL.msg=gErro(e?.code);render();if(say)gDlg();return}GL.st='err';if(e?.code!=='none'&&!e?.retryable)GL.ev=[];GL.msg=e?.code==='none'?'A conexão direta só funciona dentro do Claude. Aqui, importe o arquivo .ics.':GER[e?.code]||'Não consegui ler a agenda agora. Tente de novo.';if(say)gDlg()}
 if($('#dlg').open&&$('#gdl')&&GL.st==='ok')close();render();
}
const gAuto=()=>{if(ready&&!demo&&P().gcal&&!GL.st&&(window.claude?.use||gWeb()&&gLive()))gPull()};
function gBar(){
 const n=icsL().length+(demo?0:GL.ev.length),t=demo?'Google Agenda, exemplo':GL.st==='load'?'Lendo o Google Agenda':GL.st==='err'&&P().gcal?'Google Agenda sem conexão':GL.at?`Google Agenda, lido às ${hmD(new Date(GL.at))}`:n?'Google Agenda importado':'';
 return`<div class="gb"><button class="lk" data-a="gSet">${ic('calendar-sync')}${t||'Conectar Google Agenda'}</button>${GL.at&&!demo?`<button class="ib" data-a="gPull" aria-label="Atualizar Google Agenda">${ic('refresh-cw')}</button>`:''}</div>`;
}
function gDlg(){
 const w=gWeb(),c=!!window.claude?.use||w,on=P().gcal||icsL().length;
 dlg(`<h2 id="gdl">Google Agenda</h2>${demo?'<p class="gap">Os compromissos em azul são um exemplo do que viria do seu Google. Crie o seu diário para trazer os reais.</p><button class="btn gap" data-a="leaveDemo">'+(bak?'Voltar ao meu':'Criar o meu')+'</button>':`${GL.msg?`<p class="gap"><b>${esc(GL.msg)}</b></p>`:''}${c?`<p class="gap">${w?'Seus compromissos do Google aparecem aqui. Os que você criar no planner podem ir para lá também.':'O app só lê seus compromissos. Eles não são copiados para o diário.'}</p><button class="btn gap" data-a="gPull" data-v="1">${ic('refresh-cw')}${P().gcal?'Ler de novo':'Conectar e ler'}</button>`:''}
 <h3 style="margin-top:22px">Importar arquivo</h3><p class="m gap">No computador, abra o Google Agenda. Em Configurações, vá a Importar e exportar e baixe. Descompacte e escolha o arquivo .ics.</p><label class="drop gap" for="icf">${ic('file-up')}<b>Escolher arquivo .ics</b></label><input type="file" id="icf" data-c="icF" accept=".ics,text/calendar" class="vh"><p class="m gap">É uma cópia. Para atualizar, importe de novo.</p>${on?'<button class="btn o gap" data-a="gOff">Retirar o Google da agenda</button>':''}`}`);
}
const gOpen=id=>{
 const e=[...icsL(),...GL.ev].find(x=>x.id===id);if(!e)return;const per=e.z&&e.z>e.date?`${fmt(e.date,{day:'numeric',month:'long'})} a ${fmt(e.z,{day:'numeric',month:'long'})}`:e.rec?REC.find(r=>r[0]===e.rec)[1]:fmt(e.date,{weekday:'long',day:'numeric',month:'long'});
 dlg(`<h2>${esc(e.title)}</h2><p class="gap">${esc(cap(per))}${e.all?', dia inteiro':`, ${e.a} a ${e.b}`}.</p><p class="m gap">Veio do Google Agenda. Para mudar, edite por lá.</p>${e.link?`<a class="btn gap" href="${esc(e.link)}" target="_blank" rel="noopener">${ic('external-link')}Abrir no Google</a>`:''}`);
};
const RR={daily:'FREQ=DAILY',weekly:'FREQ=WEEKLY',biweekly:'FREQ=WEEKLY;INTERVAL=2',monthly:'FREQ=MONTHLY',yearly:'FREQ=YEARLY'};
function gLink(e){ // abre o Google com o compromisso preenchido. A nota fica no diario
 const d=k=>k.replace(/-/g,''),q=new URLSearchParams({action:'TEMPLATE',text:e.title,dates:e.all?`${d(e.date)}/${d(add(e.date,1))}`:`${d(e.date)}T${e.a.replace(':','')}00/${d(e.date)}T${e.b.replace(':','')}00`,ctz:Intl.DateTimeFormat().resolvedOptions().timeZone});if(e.rec)q.set('recur','RRULE:'+RR[e.rec]);
 return'https://calendar.google.com/calendar/render?'+q;
}
function readIcs(txt){
 const L=txt.replace(/\r\n?/g,'\n').replace(/\n[ \t]/g,'').split('\n'),out=[],ov=[];let v=null,sub=0,part=0;
 const un=s=>s.replace(/\\n/gi,' ').replace(/\\([,;\\])/g,'$1').trim(),D=s=>{const m=s.match(/^(\d{4})(\d\d)(\d\d)(?:T(\d\d)(\d\d)(\d\d)?(Z)?)?$/);if(!m)return null;if(!m[4])return{k:`${m[1]}-${m[2]}-${m[3]}`};if(m[7]){const x=new Date(Date.UTC(m[1],m[2]-1,m[3],m[4],m[5]));return{k:key(x),h:hmD(x)}}return{k:`${m[1]}-${m[2]}-${m[3]}`,h:m[4]+':'+m[5]}};
 for(const l of L){
  if(l==='BEGIN:VEVENT'){v={ex:[]};sub=0;continue}if(!v)continue;if(l.startsWith('BEGIN:')){sub++;continue}if(l.startsWith('END:')&&l!=='END:VEVENT'){sub--;continue}
  if(l==='END:VEVENT'){if(v.s&&v.st!=='CANCELLED')(v.rid?ov:out).push(v);if(v.rid)ov.includes(v)||ov.push({...v,s:null});v=null;continue}
  if(sub)continue;const i=l.search(/:(?=(?:[^"]*"[^"]*")*[^"]*$)/);if(i<0)continue;const n=l.slice(0,i).split(';')[0].toUpperCase(),x=l.slice(i+1);
  if(n==='SUMMARY')v.t=un(x);if(n==='DTSTART')v.s=D(x);if(n==='DTEND')v.e=D(x);if(n==='UID')v.u=x;if(n==='STATUS')v.st=x;if(n==='RRULE')v.r=Object.fromEntries(x.split(';').map(p=>p.split('=')));if(n==='EXDATE')x.split(',').forEach(y=>{const d=D(y);if(d)v.ex.push(d.k)});if(n==='RECURRENCE-ID')v.rid=D(x)?.k}
 for(const o of ov)out.find(x=>x.u===o.u&&x.r)?.ex.push(o.rid);
 const lim=add(now(),-60),res=[],W=['SU','MO','TU','WE','TH','FR','SA'];
 for(const x of[...out,...ov.filter(o=>o.s)]){
  const all=!x.s.h,b0={title:(x.t||'Sem título').slice(0,120),all,a:x.s.h||'',b:''};if(!all)b0.b=x.e?.h&&x.e.k===x.s.k&&x.e.h>x.s.h?x.e.h:x.e&&x.e.k>x.s.k?'23:59':hhmm(Math.min(mins(x.s.h)+30,1439));
  const mk=o=>res.push({id:uid()+res.length,...b0,skip:x.ex,...o});
  if(!x.r||x.rid){const z=all&&x.e?add(x.e.k,-1):x.s.k;if((z>x.s.k?z:x.s.k)>=lim)mk({date:x.s.k,rec:'',...(z>x.s.k?{z}:{})});continue}
  const r=x.r,n=+(r.INTERVAL||1),by=(r.BYDAY||'').split(',').filter(Boolean),f=r.FREQ;let rec='',st=[x.s.k];
  if(f==='DAILY'&&n===1&&!by.length)rec='daily';else if(f==='WEEKLY'&&n<3){rec=n===2?'biweekly':'weekly';if(by.length>1||by.length&&W.indexOf(by[0])!==dt(x.s.k).getDay()){const m0=monday(x.s.k);st=by.map(d=>{let k=add(m0,(W.indexOf(d)+6)%7);if(k<x.s.k)k=add(k,7*n);return k}).sort()}}else if(f==='MONTHLY'&&n===1&&!by.length)rec='monthly';else if(f==='YEARLY'&&n===1)rec='yearly';
  if(!rec){part++;if(x.s.k>=lim)mk({date:x.s.k,rec:''});continue}
  let until=r.UNTIL?D(r.UNTIL)?.k:'';if(r.COUNT){let c=+r.COUNT,k=x.s.k,g=0;while(g++<4000){if(st.some(s=>onRec(s,rec,k))&&--c<1)break;k=add(k,1)}until=k}
  if(until&&until<lim)continue;st.forEach(date=>mk({date,rec,...(until?{until}:{})}))}
 return{l:res.sort((a,b)=>(b.rec?1:0)-(a.rec?1:0)||a.date.localeCompare(b.date)).slice(0,800),part,cut:Math.max(0,res.length-800)};
}
async function icF(v,e){
 const f=e.files[0];if(!f)return;if(f.size>2e7)return toast('Arquivo grande demais. O limite é 20 MB.');
 let r;try{const t=await f.text();if(!/BEGIN:VCALENDAR/.test(t))throw 0;r=readIcs(t)}catch{return toast('Esse arquivo não é um calendário .ics')}
 if(!r.l.length)return toast('Não achei compromissos recentes no arquivo');const o=clone(S.p.agenda);S.p.agenda.ics=r.l;save('agenda');close();render();toast(`${r.l.length} compromissos importados${r.part?`. ${r.part} com repetição especial entraram uma vez`:''}${r.cut?`. ${r.cut} ficaram de fora`:''}`,undoP('agenda',o));
}

/* ---------- Retrospectiva da semana e do mes ---------- */
Object.assign(ST,{p:'dia',w:null,mo:null,as:true});
function rtR(){
 const td=now();if(ST.p==='semana'){ST.w??=diff(monday(td),td)<2?-1:0;const a=add(monday(td),7*ST.w);return{a,z:add(a,6),pa:add(a,-7),pz:add(a,-1),o:ST.w}}
 ST.mo??=+td.slice(8)<4?-1:0;const m=mAdd(td.slice(0,7),ST.mo),q=mAdd(m,-1);return{a:m+'-01',z:m+'-'+mEnd(m),pa:q+'-01',pz:q+'-'+mEnd(q),o:ST.mo};
}
const rtT=(a,z)=>ST.p==='mes'?cap(fmt(a,{month:'long',year:'numeric'})):a.slice(0,7)===z.slice(0,7)?`${dt(a).getDate()} a ${fmt(z,{day:'numeric',month:'long'})}`:`${fmt(a,{day:'numeric',month:'long'})} a ${fmt(z,{day:'numeric',month:'long'})}`;
function retro(){
 const R=rtR(),td=now(),e=R.z<td?R.z:td,ds=[];let feitos=0,at=0,n=0,mo=[];
 for(let k=R.a;k<=R.z;k=add(k,1)){const s=k<=e?dayStat(k):null;ds.push({k,p:s?s.p:null,d:s?.d||0,rest:!!s?.rest});if(s){n++;feitos+=s.d;if(s.d||s.rest)at++;if(DY(k).mood)mo.push(DY(k).mood)}}
 const hs=live(),r=rate(hs,R.a,e),ant=rate(hs,R.pa,R.pz),top=hs.map(h=>{let c=0;for(const x of ds)if(LG(x.k)[h.id]?.d)c++;return{id:h.id,t:h.title,r:rate([h],R.a,e),c,priv:h.area==='saude'||h.freq.t==='fase'}}).filter(x=>x.r>=.5&&x.c>1).sort((a,b)=>b.r-a.r||b.c-a.c).slice(0,6);
 const bs=ds.filter(x=>x.d).sort((a,b)=>b.p-a.p||b.d-a.d)[0],tar=mOn('tarefas')?T_().filter(t=>t.done>=R.a&&t.done<=e&&!t.bill).length:0;
 return{...R,e,ds,feitos,at,n,r:r||0,ant,top,bs,tar,hum:mo.length>2?NIV.mood[1][Math.round(mo.reduce((a,b)=>a+b,0)/mo.length)-1]:''};
}
const rtInc=(R,x)=>ST.off[R.a+ST.p+x.id]??!x.priv;
const rtF=R=>R.r>=.8?'Constância com carinho':R.r>=.5?'Pequenos hábitos somam':'Um passo de cada vez';
function rtBody(R){
 const sem=ST.p==='semana',d=R.ant==null?null:Math.round((R.r-R.ant)*100),q=sem?'a semana anterior':'o mês anterior',cmp=d==null?'':d>=3?`${d} pontos acima d${q}.`:d<=-3?`Um ritmo mais leve que ${q}.`:`No mesmo ritmo d${q}.`;
 return`<section class="g" style="gap:26px;align-content:start"><div class="rsn"><b>${Math.round(R.r*100)}%</b><span>de consistência</span><p class="m" style="margin-top:8px">${cmp}</p></div>
 <div class="rb0 ${sem?'':'mes'}" role="img" aria-label="Hábitos por dia">${R.ds.map((x,i)=>`<div title="${esc(fmt(x.k,{day:'numeric',month:'long'}))}: ${x.rest?'pausa':x.d+(x.d===1?' hábito':' hábitos')}"><u><i class="${x.rest?'rs':''}" style="height:${!x.p&&!x.rest?0:Math.max(4,(x.rest?1:x.p)*100)}%"></i></u><span>${sem?WD[dt(x.k).getDay()]:i%7?'':i+1}</span></div>`).join('')}</div>
 <div class="n3"><div><b>${R.feitos}</b><span class="m">hábitos feitos</span></div><div><b>${R.at} de ${R.n}</b><span class="m">dias com cuidado</span></div>${mOn('tarefas')?`<div><b>${R.tar}</b><span class="m">${R.tar===1?'tarefa concluída':'tarefas concluídas'}</span></div>`:''}</div>
 <div>${R.bs?`<div class="ins"><span>Dia mais completo</span><b>${esc(cap(fmt(R.bs.k,sem?{weekday:'long'}:{day:'numeric',month:'long'})))}</b></div>`:''}${R.hum?`<div class="ins"><span>Humor médio</span><b>${R.hum}</b></div>`:''}</div>
 ${R.top.length?`<div><h2 class="hx">Mais constantes</h2><div class="hs">${R.top.map(x=>{const on=rtInc(R,x);return`<div class="hb"><button class="ck" data-a="rtX" data-v="${x.id}" aria-pressed="${on}" aria-label="Mostrar ${esc(x.t)} na imagem"><i>${ic('check')}</i></button><div class="n"><b>${esc(x.t)}</b><span class="m">${x.c} ${x.c===1?'vez':'vezes'}, ${pct(x.r)}</span></div></div>`}).join('')}</div><p class="m gap">A imagem mostra os três primeiros marcados.</p></div>`:'<p class="m">Seus hábitos mais constantes aparecem aqui depois de alguns dias.</p>'}</section>`;
}
/* Desenho da retrospectiva no mesmo canvas do resumo */
function rtDraw({x,W,st,T,pe,ink,ac,sf,dk,p}){
 const R=retro(),y0=st?290:150,cy=st?786:500,sem=ST.p==='semana',N=R.ds.length;
 T(rtT(R.a,R.z),y0,`400 ${st?38:32}px "Plus Jakarta Sans"`,sf);T(sem?'Minha semana':'Meu mês',y0+(st?120:92),`400 ${st?108:84}px "Gilda Display"`,ink);
 const rr=st?172:122,sc=(st?1.08:.76);R.ds.forEach((d,i)=>{const a=i/N*Math.PI*2,q=d.p==null?0:d.rest?.6:d.p,s=sc*(sem?1.05:.95),xx=W/2+Math.sin(a)*rr,yy=cy-Math.cos(a)*rr;x.save();x.translate(xx,yy);x.rotate(a);x.scale(sem?1.15:.42,1);x.translate(-xx,-yy);x.translate(xx,yy);x.rotate(-a);x.translate(-xx,-yy);pe(xx,yy,a,s*.98,dk?'#FFFFFF':p.a,.16);if(q)pe(xx,yy,a,s*(.35+.63*q),ac,.4+.55*q);x.restore()});
 T(Math.round(R.r*100)+'%',cy+(st?18:12),`400 ${st?100:72}px "Gilda Display"`,ink);T('de consistência',cy+(st?66:46),`400 ${st?29:22}px "Plus Jakarta Sans"`,sf);
 const yp=st?1158:792;T(rtF(R),yp,`italic 400 ${st?48:38}px Lora`,ink);
 const cs=[[R.feitos,'rituais feitos'],[`${R.at} de ${R.n}`,'dias com cuidado'],...(mOn('tarefas')?[[R.tar,'tarefas']]:[])],cw=(W-(st?240:260))/cs.length;
 cs.forEach(([a,b],i)=>{const X=(st?120:130)+cw*(i+.5);T(String(a),yp+(st?116:88),`400 ${st?58:46}px "Gilda Display"`,ink,X,'center',cw-16);T(b,yp+(st?160:124),`400 ${st?28:23}px "Plus Jakarta Sans"`,sf,X,'center',cw-12)});
 const l=R.top.filter(t=>rtInc(R,t)).slice(0,3),fz=st?38:31;if(!l.length)return;x.font=`400 ${fz}px "Plus Jakarta Sans"`;const bw=Math.min(W-300,Math.max(...l.map(t=>x.measureText(t.t).width))+58),x0=(W-bw)/2;
 l.forEach((t,i)=>{const y=yp+(st?250:196)+i*(st?64:52);x.fillStyle=ac;x.save();x.translate(x0+16,y-fz*.05);x.fillStyle=ac;x.beginPath();x.moveTo(0,0);const h=fz*.86;x.bezierCurveTo(-h*.3,-h*.3,-h*.3,-h*.75,0,-h);x.bezierCurveTo(h*.3,-h*.75,h*.3,-h*.3,0,0);x.fill();x.restore();T(t.t,y,`400 ${fz}px "Plus Jakarta Sans"`,ink,x0+50,'left',W-340)});
}
const GA={
faS(v){faS=v;render()},faM(v){faM=v;render()},
faAdd(v){const[f,i]=v.split(':'),x=FSQ[f][1][i],h=newHabit({title:x[0],type:'bool',time:x[2],freq:{t:'fase',f},kw:[norm(x[0])]},x[1]),a=S.main.areas.find(a=>a.id===x[1]),on=a?.on;if(a)a.on=true;S.main.habits.push(h);save();render();toast('Hábito adicionado',()=>{S.main.habits=S.main.habits.filter(y=>y.id!==h.id);if(a)a.on=on;save();render()})},
gSet(){gDlg()},gPull(v){gPull(true)},gOff(){const o=clone(S.p.agenda);delete S.p.agenda.ics;Object.assign(GL,{st:'',ev:[],at:0,msg:''});gSair();P().gcal=false;save();save('agenda');close();render();toast('Google retirado da agenda',icsL.length||o.ics?undoP('agenda',o):null)},
rtP(v){ST.p=v;render()},rtM(v){const k=ST.p==='semana'?'w':'mo',lim=ST.p==='semana'?-52:-12;ST[k]=Math.max(lim,Math.min(0,ST[k]+ +v));render()},rtX(v){const R=retro(),x=R.top.find(i=>i.id===v);ST.off[R.a+ST.p+v]=!rtInc(R,x);render()},rtA(){ST.as=!ST.as;render()}};
/* Dados de exemplo */
function demoCrescer(){
 phReset();const t=now(),m=S.main;let s=23;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;
 const E={men:[2.1,2.9,2.8,2.6],fol:[3.9,4,3.7,4],fer:[4.4,4.3,4.2,4],lut:[3.1,3.2,3.2,3.4]};
 for(let i=150;i>0;i--){const k=add(t,-i),d=mon(k).days[k]??={},f=E[phaseOf(k)];if(!f||d.mode)continue;['energy','mood','skin','sleep'].forEach((n,j)=>{if(d[n]||j<2)d[n]=Math.max(1,Math.min(5,Math.round(f[j]+(rnd()-.5)*1.9)))})}
 for(const[f,i,p]of[['men',0,.85],['fol',2,.7],['lut',0,.8],['lut',1,.6]]){const x=FSQ[f][1][i],h={...newHabit({title:x[0],type:'bool',time:x[2],freq:{t:'fase',f},kw:[norm(x[0])]},x[1]),start:add(t,-120)};m.habits.push(h);for(let j=120;j>0;j--){const k=add(t,-j);if(phaseOf(k)===f&&DY(k).mode!=='pausa'&&rnd()<p)(mon(k).logs[k]??={})[h.id]={v:1,d:true,s:'toque'}}}
 const g=(title,d,a,b,x={})=>({id:uid()+d,title,date:add(t,d),all:!a,a,b,rec:'',skip:[],...x});
 S.p.agenda.ics=[g('Reunião com o time de marketing',0,'09:00','10:00'),g('Call com a agência',1,'14:00','14:45'),g('Alinhamento semanal',-26,'11:00','11:30',{rec:'weekly'}),g('Consulta da Lia no pediatra',3,'10:30','11:15'),g('Confraternização da equipe',2,'19:00','22:00'),g('Feriado: Ano Novo',diff(t,`${+t.slice(0,4)+1}-01-01`),'',''),g('Workshop de fotografia',9,'09:00','12:00'),g('Mentoria com a Renata',-12,'16:00','17:00',{rec:'biweekly'})];
 for(let i=1;i<27;i+=2)S.p.tarefas.items.push(newTask(['Responder e-mails pendentes','Separar a roupa da semana','Pagar a manicure','Regar as plantas','Organizar as fotos do mês','Ligar para a mamãe','Comprar ração do gato'][(i>>1)%7],{done:add(t,-i),due:add(t,-i)}));
 phReset();
}
