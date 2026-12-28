// Planner: agenda, tarefas, mercado e leitura de frases. Carrega antes de app.js.
'use strict';
const PARTS=['agenda','tarefas','mercado'];
let newPlan=()=>({agenda:{items:[]},tarefas:{items:[]},mercado:{items:[]}});
const MODS=[['agenda','Agenda','calendar-days'],['tarefas','Tarefas','circle-check'],['mercado','Mercado','shopping-basket']];
const KIND={evento:['Compromisso','agenda'],tarefa:['Tarefa','tarefas'],conta:['Conta a pagar','financas'],mercado:['Mercado','mercado']};
const REC=[['','Não repete'],['daily','Todo dia'],['weekly','Toda semana'],['biweekly','A cada 2 semanas'],['monthly','Todo mês'],['yearly','Todo ano']];
const REM=[['','Sem lembrete'],['10','10 minutos antes'],['30','30 minutos antes'],['60','1 hora antes'],['1440','1 dia antes']];
const PRI=[['1','Baixa'],['2','Média'],['3','Alta']];
const SEC={'Hortifrúti':'banana maca laranja limao tomate alface cebola alho batata cenoura fruta verdura legume abacate mamao uva morango brocolis couve pepino salada','Padaria':'pao paes bolo torrada bisnaguinha','Frios e laticínios':'leite queijo iogurte manteiga requeijao presunto ovo ovos margarina','Carnes':'frango carne peixe file linguica salmao','Despensa':'cafe arroz feijao macarrao acucar sal azeite oleo farinha aveia granola molho atum biscoito bolacha chocolate mel tempero','Bebidas':'agua suco refrigerante cha vinho cerveja','Higiene':'shampoo xampu condicionador sabonete desodorante pasta fio absorvente algodao papel protetor hidratante cotonete','Limpeza':'detergente sabao amaciante desinfetante esponja alvejante saco lixo','Casa':'lampada pilha vela fronha toalha','Outros':''};
const AC={pele:'#C98A8B',corpo:'#C47B64',agua:'#7D98A8',sono:'#9B8FB5',saude:'#D49582',mente:'#B08D72',casa:'#7E9680',foco:'#6F86A6',social:'#C2A05A'};
let mod='agenda',agV='dia',ad='',tkV='hoje';
const noon=s=>norm(s).trim();
const mins=t=>{const[a,b]=t.split(':').map(Number);return a*60+b},hhmm=n=>`${String(Math.floor(n/60)).padStart(2,'0')}:${String(n%60).padStart(2,'0')}`;
const nowM=()=>{const d=new Date();return d.getHours()*60+d.getMinutes()};
const dur=n=>n<60?`${n} min`:`${Math.floor(n/60)}h${n%60?String(n%60).padStart(2,'0'):''}`;
const E_=()=>S.p.agenda.items,T_=()=>S.p.tarefas.items,M_=()=>S.p.mercado.items;
const mods=()=>MODS.filter(m=>P().mods[m[0]]!==false);
const mOn=k=>P().mods[k]!==false;
const areaC=id=>AC[id]||pal().a;
const secOf=s=>{const w=noon(s).split(/[^a-z]+/).flatMap(x=>[x,x.replace(/s$/,'')]);return Object.keys(SEC).find(k=>SEC[k].split(' ').some(x=>x&&w.includes(x)))||'Outros'};
const rel=k=>{const n=diff(now(),k);return n===0?'Hoje':n===1?'Amanhã':n===-1?'Ontem':n>1&&n<7?fmt(k,{weekday:'long'}):fmt(k,{day:'numeric',month:'short'}).replace('.','')};
/* Recorrencia */
function onRec(start,rec,k){
 const n=diff(start,k);if(n<0)return false;if(!rec)return n===0;if(rec==='daily')return true;if(rec==='weekly')return n%7===0;if(rec==='biweekly')return n%14===0;
 const a=dt(start),b=dt(k),end=new Date(b.getFullYear(),b.getMonth()+1,0).getDate(),d=Math.min(a.getDate(),end)===b.getDate();
 return d&&(rec==='monthly'||a.getMonth()===b.getMonth());
}
const nextRec=(start,rec,from)=>{for(let i=1;i<800;i++){const k=add(from,i);if(onRec(start,rec,k))return k}return add(from,1)};
const evs=k=>[...E_().filter(e=>onRec(e.date,e.rec,k)&&!(e.skip||[]).includes(k)),...extEv(k)].sort((x,y)=>(y.all?1:0)-(x.all?1:0)||(x.a||'').localeCompare(y.a||''));
const open_=()=>T_().filter(t=>!t.done);
const byP=(a,b)=>b.pr-a.pr||(a.due||'9').localeCompare(b.due||'9');
const nextEv=()=>{const n=hhmm(nowM());for(let i=0;i<14;i++){const k=add(now(),i),e=evs(k).find(e=>!e.all&&(i||e.b>n));if(e)return{e,k}}};
function free(k){ // minutos livres dentro do dia util da usuaria
 let A0=mins(P().dayA),B0=mins(P().dayB);if(k===now())A0=Math.min(B0,Math.max(A0,nowM()));
 const l=evs(k).filter(e=>!e.all).map(e=>[Math.max(A0,mins(e.a)),Math.min(B0,mins(e.b))]).filter(x=>x[1]>x[0]).sort((a,b)=>a[0]-b[0]);
 let c=A0,f=0;for(const[a,b]of l){if(a>c)f+=a-c;c=Math.max(c,b)}return f+Math.max(0,B0-c);
}
/* Telas */
const evB=(e,k,x='')=>`<button class="ev" style="--c:${areaC(e.area)}" data-a="ev" data-v="${e.id}" data-n="${k}">${e.all?'':`<small>${e.a}</small>`}<span>${esc(e.title)}</span>${x}</button>`;
function taskRow(t){
 const d=t.due&&!t.done?rel(t.due):'',late=t.due&&t.due<now()&&!t.done,mt=[t.done?'Concluída '+rel(t.done).toLowerCase():late?'Era para '+d.toLowerCase():d,t.bill?'Conta':'',t.area?areaN(t.area):'',t.rec?REC.find(r=>r[0]===t.rec)[1]:''].filter(Boolean);
 return`<div class="hb tk"><button class="ck" data-a="tkC" data-v="${t.id}" aria-pressed="${!!t.done}" aria-label="${esc(t.title)}"><i>${ic('check')}</i></button><button class="n" data-a="tk" data-v="${t.id}"><b>${esc(t.title)}</b>${mt.length?`<span class="m">${esc(mt.join(', '))}</span>`:''}</button>${t.pr===3&&!t.done?`<span class="hi">Alta</span>`:''}${late?`<button class="lk" data-a="tkToday" data-v="${t.id}">Trazer para hoje</button>`:''}${t.sub?.length&&!t.done?`<div class="sb">${t.sub.map((s,i)=>`<button data-a="tkS" data-v="${t.id}" data-n="${i}" aria-pressed="${!!s.d}"><i>${s.d?ic('check'):''}</i>${esc(s.t)}</button>`).join('')}</div>`:''}</div>`;
}
const PV={
agenda(){
 const k=ad||(ad=now()),td=now();
 const lab=agV==='mes'?fmt(k,{month:'long',year:'numeric'}):agV==='semana'?`${fmt(monday(k),{day:'numeric',month:'short'})} a ${fmt(add(monday(k),6),{day:'numeric',month:'short'})}`.replace(/\./g,''):fmt(k,{weekday:'long',day:'numeric',month:'long'});
 const head=`<div class="row wrap sp ah"><div class="seg">${[['dia','Dia'],['semana','Semana'],['mes','Mês']].map(([v,n])=>pr('agV',v,agV===v,n,'')).join('')}</div><button class="btn" data-a="ev" data-n="${k}" aria-label="Novo compromisso">${ic('plus')}<span>Compromisso</span></button></div><div class="row an"><button class="ib" data-a="adMv" data-v="-1" aria-label="Anterior">${ic('chevron-left')}</button><h2>${esc(lab)}</h2><button class="ib" data-a="adMv" data-v="1" aria-label="Próximo">${ic('chevron-right')}</button>${k!==td?`<button class="lk" data-a="adGo" data-v="${td}">Hoje</button>`:''}</div>${gBar()}`;
 if(agV==='semana')return head+`<div class="wk">${[0,1,2,3,4,5,6].map(i=>{const d=add(monday(k),i),l=evs(d),t=open_().filter(t=>t.due===d);return`<section class="${d===td?'td':''}"><button class="wh" data-a="adGo" data-v="${d}"><span>${esc(fmt(d,{weekday:'short'}).replace('.',''))}</span><b>${dt(d).getDate()}</b></button>${l.map(e=>evB(e,d)).join('')}${t.map(x=>`<button class="tt" data-a="tk" data-v="${x.id}">${ic('circle-check')}<span>${esc(x.title)}</span></button>`).join('')}${l.length||t.length?'':'<span class="m">Livre</span>'}</section>`}).join('')}</div>`+chTime(k);
 if(agV==='mes'){const f=k.slice(0,7)+'-01',m0=monday(f),n=Math.ceil((diff(m0,f)+new Date(+k.slice(0,4),+k.slice(5,7),0).getDate())/7)*7;
  return head+`<div class="mo">${['S','T','Q','Q','S','S','D'].map(d=>`<span class="m">${d}</span>`).join('')}${Array.from({length:n},(_,i)=>{const d=add(m0,i),l=evs(d);return`<button data-a="adSel" data-v="${d}" class="${d.slice(0,7)!==k.slice(0,7)?'out':''} ${d===td?'td':''}" aria-pressed="${d===k}" aria-label="${esc(fmt(d,{day:'numeric',month:'long'}))}, ${l.length} compromissos"><b>${dt(d).getDate()}</b><span class="ds">${l.slice(0,3).map(e=>`<i style="--c:${areaC(e.area)}"><u>${esc(e.title)}</u></i>`).join('')}${l.length>3?`<em>+${l.length-3}</em>`:''}</span></button>`}).join('')}</div><section class="g sec" style="gap:8px"><div class="row sp"><h2>${esc(rel(k))}</h2><button class="lk" data-a="adGo" data-v="${k}">Abrir dia</button></div>${evs(k).map(e=>evB(e,k)).join('')||'<p class="m">Dia livre.</p>'}</section>`}
 /* dia */
 const l=evs(k),al=l.filter(e=>e.all),tm=l.filter(e=>!e.all),due=open_().filter(t=>t.due===k),fr=free(k),nx=nextEv(),a0=mins(P().dayA),b0=mins(P().dayB);
 const h0=Math.floor(Math.min(a0,...tm.map(e=>mins(e.a)))/60),h1=Math.ceil(Math.max(b0,...tm.map(e=>mins(e.b)))/60),HH=58,y=m=>(m-h0*60)/60*HH;
 const box=tm.map(e=>({e,a:mins(e.a),b:Math.max(mins(e.b),mins(e.a)+25)}));let grp=[],end=-1;const close_=()=>{const n=Math.max(0,...grp.map(x=>x.c))+1;grp.forEach(x=>x.n=n);grp=[]};
 for(const x of box){if(x.a>=end&&grp.length){close_();end=-1}const u=grp.filter(g=>g.b>x.a).map(g=>g.c);x.c=0;while(u.includes(x.c))x.c++;grp.push(x);end=Math.max(end,x.b)}close_();
 const pc=m=>Math.max(0,Math.min(100,(m-a0)/(b0-a0)*100)),nm=nowM();
 return head+`<div class="dg"><section>${al.length||due.length?`<div class="ad">${al.map(e=>evB(e,k)).join('')}${due.map(x=>`<button class="tt" data-a="tk" data-v="${x.id}">${ic('circle-check')}<span>${esc(x.title)}</span></button>`).join('')}</div>`:''}
 <div class="tl" style="height:${(h1-h0)*HH+12}px">${Array.from({length:h1-h0},(_,i)=>`<button class="hr" style="top:${i*HH}px;height:${HH}px" data-a="ev" data-n="${k}" data-h="${h0+i}" aria-label="Criar às ${h0+i}h"><span>${String(h0+i).padStart(2,'0')}:00</span></button>`).join('')}<div class="lay">${box.map(x=>`<button class="ev bl ${x.b-x.a<50?'sm':''}" style="--c:${areaC(x.e.area)};top:${y(x.a)+1}px;height:${(x.b-x.a)/60*HH-3}px;left:${x.c/x.n*100}%;width:calc(${100/x.n}% - 4px)" data-a="ev" data-v="${x.e.id}" data-n="${k}"><span>${esc(x.e.title)}</span><small>${x.e.a} a ${x.e.b}</small></button>`).join('')}${k===td&&nm>=h0*60&&nm<=h1*60?`<div class="nw" style="top:${y(nm)}px"></div>`:''}</div></div></section>
 <aside class="g"><div class="fre"><b>${dur(fr)}</b><span class="m">${k===td?`livres até ${P().dayB}`:'livres no dia'}</span><div class="fb" role="img" aria-label="Mapa do dia, ${dur(fr)} livres">${tm.map(e=>`<i style="--c:${areaC(e.area)};left:${pc(mins(e.a))}%;width:${pc(mins(e.b))-pc(mins(e.a))}%"></i>`).join('')}${k===td?`<u style="left:${pc(nm)}%"></u>`:''}</div><div class="row sp m"><span>${P().dayA}</span><span>${P().dayB}</span></div></div>
 ${nx?`<div><h2 style="font-size:20px;margin-bottom:8px">A seguir</h2><button class="nx" style="--c:${areaC(nx.e.area)}" data-a="ev" data-v="${nx.e.id}" data-n="${nx.k}"><b>${esc(nx.e.title)}</b><span class="m">${esc(rel(nx.k))}, ${nx.e.a} a ${nx.e.b}</span></button></div>`:''}</aside></div>`;
},
tarefas(){
 const td=now(),o=open_(),G={hoje:o.filter(t=>t.due&&t.due<=td),prox:o.filter(t=>t.due>td),inbox:o.filter(t=>!t.due),feitas:T_().filter(t=>t.done).sort((a,b)=>b.done.localeCompare(a.done)).slice(0,80)};
 const l=G[tkV],late=l.filter(t=>t.due<td).sort(byP),box=(t,x)=>x.length?`<div class="grp">${t?`<h2>${esc(t)}</h2>`:''}<div class="hs">${x.map(taskRow).join('')}</div></div>`:'';
 const body=tkV==='hoje'?box('Retomar',late)+box(late.length?'Hoje':'',l.filter(t=>t.due===td).sort(byP)):tkV==='prox'?[...new Set(l.map(t=>t.due))].sort().map(d=>box(rel(d)[0].toUpperCase()+rel(d).slice(1),l.filter(t=>t.due===d).sort(byP))).join(''):box('',tkV==='inbox'?[...l].sort(byP):l);
 const vz={hoje:['Nada para hoje','Aproveite o espaço.'],prox:['Nada agendado','Tarefas com data aparecem aqui.'],inbox:['Inbox vazia','Anote sem pensar em data.'],feitas:['Nada concluído ainda','']}[tkV];
 return`<form id="tq" class="qa"><input id="tqi" data-i="none" maxlength="120" aria-label="Nova tarefa" placeholder="Nova tarefa. Ex.: ligar para a clínica amanhã"><button class="btn" aria-label="Adicionar tarefa">${ic('plus')}</button></form><div class="scroll gap">${[['hoje','Hoje'],['prox','Próximas'],['inbox','Inbox'],['feitas','Concluídas']].map(([k,n])=>pr('tkV',k,tkV===k,n+(k!=='feitas'&&G[k].length?` ${G[k].length}`:''))).join('')}</div>${body||`<div class="none"><h2>${vz[0]}</h2><p class="m">${vz[1]}</p></div>`}`;
},
mercado(){
 const l=M_(),o=l.filter(i=>!i.ok),c=l.filter(i=>i.ok),row=i=>`<li class="${i.ok?'ok':''}"><button class="mi" data-a="mk" data-v="${i.id}" aria-pressed="${!!i.ok}"><i>${ic('check')}</i><span>${esc(i.n)}</span>${i.q?`<small>${esc(i.q)}</small>`:''}</button><button class="ib" data-a="mkE" data-v="${i.id}" aria-label="Editar ${esc(i.n)}">${ic('ellipsis')}</button></li>`;
 return`<form id="mq" class="qa mk"><input id="mqi" data-i="none" maxlength="600" aria-label="Adicionar itens" placeholder="Café, leite, 2 shampoos"><button class="btn" aria-label="Adicionar itens">${ic('plus')}</button></form>${l.length?'':`<div class="none"><h2>Lista vazia</h2><p class="m">Separe por vírgula para adicionar vários.</p></div>`}<div class="ms">${Object.keys(SEC).map(s=>[s,o.filter(i=>i.s===s)]).filter(x=>x[1].length).map(([s,x])=>`<section><h2>${s}</h2><ul>${x.map(row).join('')}</ul></section>`).join('')}</div>${c.length?`<section class="sec"><div class="row sp"><h2>No carrinho</h2><button class="lk" data-a="mkClr">Limpar ${c.length}</button></div><ul class="ms1">${c.map(row).join('')}</ul></section>`:''}`;
}};
const V_planner=()=>{
 const ms=mods();if(!ms.length)return`<div class="none"><h1>Planner</h1><p class="m">Todos os módulos estão ocultos.</p><button class="btn" data-a="go" data-v="ajustes">Escolher módulos</button></div>`;
 if(!mOn(mod))mod=ms[0][0];
 return`<header class="top"><h1>Planner</h1><button class="btn o" data-a="dump">${ic('sparkles')}Organizar minha semana</button></header>${ms.length>1?`<div class="tabs" role="group" aria-label="Módulos">${ms.map(([k,n,i])=>pr('mod',k,mod===k,ic(i)+n,'')).join('')}</div>`:''}${PV[mod]()}`;
};
function planCard(){
 if(!P().planHome||!mods().length)return'';
 const td=now(),nx=mOn('agenda')&&nextEv(),o=mOn('tarefas')?open_():[],hi=o.filter(t=>!t.bill&&(t.pr===3||t.due&&t.due<=td)).sort(byP).slice(0,3),fb=dueBills(7),bl=[...o.filter(t=>t.bill&&t.due&&t.due<=add(td,7)).map(t=>({h:'tkC',id:t.id,o:'tk',n:'',title:t.title,due:t.due})),...fb.map(x=>({h:'txP',id:x.t.id,o:'tx',n:x.k,title:x.t.title,due:x.k,v:x.t.amt}))].sort((a,b)=>a.due.localeCompare(b.due)).slice(0,3),ds=mOn('saude')?doses(td).filter(d=>!d.ok&&!d.m.dep):[],sb=mOn('financas')&&G('financas').tx.length?fin(td.slice(0,7)).sobra:null;
 const n=(nx&&nx.k===td?1:0)+hi.length+bl.length,op=P().planOpen!==false;
 return`<section class="pc"><button class="ph0" data-a="pref" data-v="planOpen" aria-expanded="${op}"><h2>Planner do dia</h2><span class="m">${n?`${n} ${n>1?'itens':'item'}`:'Dia livre'}</span>${ic(op?'chevron-up':'chevron-down')}</button>${op?`<div class="pg0">${nx?`<div><span class="m">Próximo compromisso</span><button class="nx" style="--c:${areaC(nx.e.area)}" data-a="toEv" data-v="${nx.k}"><b>${esc(nx.e.title)}</b><span class="m">${esc(rel(nx.k))}, ${nx.e.a}</span></button></div>`:''}${hi.length?`<div><span class="m">Prioridades</span>${hi.map(t=>`<div class="pti"><button class="ck" data-a="tkC" data-v="${t.id}" aria-pressed="false" aria-label="${esc(t.title)}"><i>${ic('check')}</i></button><button data-a="tk" data-v="${t.id}">${esc(t.title)}</button></div>`).join('')}</div>`:''}${bl.length?`<div><span class="m">Contas próximas</span>${bl.map(t=>`<div class="pti"><button class="ck" data-a="${t.h}" data-v="${t.id}" data-n="${t.n}" aria-pressed="false" aria-label="${esc(t.title)}"><i>${ic('check')}</i></button><button data-a="${t.o}" data-v="${t.id}" data-n="${t.n}">${esc(t.title)}<br><span class="m">${esc(rel(t.due))}${t.v?`, ${br(t.v)}`:''}</span></button></div>`).join('')}</div>`:''}${ds.length?`<div><span class="m">Remédios</span>${ds.slice(0,3).map(d=>`<div class="pti"><button class="ck" data-a="dose" data-v="${d.id}" aria-pressed="false" aria-label="${esc(d.m.n)}"><i>${ic('check')}</i></button><button data-a="toMod" data-v="saude">${esc(d.m.n)}<br><span class="m">${d.t}</span></button></div>`).join('')}</div>`:''}${nx||hi.length||bl.length||ds.length||sb!=null?'':`<button class="lk" data-a="go" data-v="planner">Abrir Planner</button>`}</div>`:''}</section>`;
}
/* Formularios */
const opt=(l,v)=>l.map(([k,n])=>`<option value="${esc(k)}" ${String(k)===String(v??'')?'selected':''}>${esc(n)}</option>`).join('');
const areaOpt=v=>opt([['','Nenhuma'],...S.main.areas.map(a=>[a.id,a.n])],v);
function evForm(id,k,h){
 if(id?.[1]===':')return extOpen(id);
 const e=E_().find(x=>x.id===id),n=!e,s=h!=null?+h*60:Math.min(22*60,(Math.floor(nowM()/60)+1)*60),x=e||{title:'',date:k||now(),a:hhmm(s),b:hhmm(Math.min(s+60,1439)),rem:'30'};
 dlg(`<h2>${n?'Novo compromisso':'Editar compromisso'}</h2><form id="ef" data-id="${id||''}"><label>Título<input id="et" required maxlength="80" value="${esc(x.title)}"></label><button type="button" class="sw" role="switch" id="eall" data-a="evAll" aria-checked="${!!x.all}"><span>Dia inteiro</span><i></i></button><label>${x.rec?'Começa em':'Data'}<input id="ed" type="date" required value="${x.date}"></label><div class="row" id="ehs" ${x.all?'hidden':''}><label style="flex:1">Início<input id="ea" type="time" value="${x.a||'09:00'}"></label><label style="flex:1">Fim<input id="eb" type="time" value="${x.b||'10:00'}"></label></div><label>Área<select id="ear">${areaOpt(x.area)}</select></label><div class="row"><label style="flex:1">Repetição<select id="er">${opt(REC,x.rec)}</select></label><label style="flex:1">Lembrete<select id="em">${opt(REM,x.rem)}</select></label></div><label>Observações<textarea id="en" maxlength="500" style="min-height:70px">${esc(x.note)}</textarea></label><button class="btn">Salvar compromisso</button>${n?'':`<a class="btn o" href="${esc(gLink(x))}" target="_blank" rel="noopener">${ic('external-link')}Levar ao Google Agenda</a>`}${n?'':x.rec?`<div class="row wrap"><button type="button" class="btn o" data-a="evDel" data-v="${id}" data-n="${k}">Excluir só este dia</button><button type="button" class="btn o" data-a="evDel" data-v="${id}">Excluir todos</button></div>`:`<button type="button" class="btn o" data-a="evDel" data-v="${id}">Excluir</button>`}</form>`);
 $('#ea').onchange=()=>{const a=$('#ea').value,b=$('#eb').value;if(a&&b<=a)$('#eb').value=hhmm(Math.min(mins(a)+60,1439))};if(n)$('#et').focus();
}
function tkForm(id){
 const t=T_().find(x=>x.id===id);if(!t)return;
 dlg(`<h2>Editar tarefa</h2><form id="tf" data-id="${id}"><label>Título<input id="tt" required maxlength="120" value="${esc(t.title)}"></label><div class="row"><label style="flex:1">Data<input id="td" type="date" value="${t.due||''}"></label><label style="flex:1">Prioridade<select id="tp">${opt(PRI,t.pr)}</select></label></div><div class="row"><label style="flex:1">Repetição<select id="tr">${opt(REC,t.rec)}</select></label><label style="flex:1">Área<select id="ta">${areaOpt(t.area)}</select></label></div><label>Subtarefas, uma por linha<textarea id="tsb" maxlength="1000">${esc((t.sub||[]).map(s=>s.t).join('\n'))}</textarea></label><button type="button" class="sw" role="switch" id="tb" data-a="togS" aria-checked="${!!t.bill}"><span>É uma conta a pagar</span><i></i></button><button class="btn">Salvar tarefa</button><button type="button" class="btn o" data-a="tkDel" data-v="${id}">Excluir</button></form>`);
}
const newTask=(title,x={})=>({id:uid(),title,due:'',pr:2,rec:'',area:'',sub:[],done:'',...x});
const newItem=(n,how='toque')=>{const m=n.trim().match(/^(\d+(?:[.,]\d+)?\s*(?:kg|g|l|ml|un|x|pacotes?|caixas?|duzias?|dúzias?)?)\s+(?:de\s+)?(.+)$/i);const t=(m?m[2]:n).trim();return{id:uid(),n:(t[0]||'').toUpperCase()+t.slice(1,60),q:m?m[1].trim():'',s:secOf(t),ok:false,by:how}};
const undoP=(p,o)=>()=>{S.p[p]=o;save(p);render()};
function rmP(p,fn,msg){const o=clone(S.p[p]);fn();save(p);close();render();toast(msg,undoP(p,o))}
const PA={toMod(v){mod=v;go('planner')},
mod(v){mod=v;render()},agV(v){agV=v;render()},adGo(v){ad=v;agV='dia';render()},adSel(v){ad=v;render()},toEv(v){mod='agenda';agV='dia';ad=v;go('planner')},
adMv(v){const n=+v,k=ad||now();if(agV==='mes'){const d=dt(k);ad=key(new Date(d.getFullYear(),d.getMonth()+n,1,12))}else ad=add(k,agV==='semana'?7*n:n);render()},
ev(v,b){evForm(v,b.dataset.n,b.dataset.h)},evAll(v,b){A.togS(v,b);$('#ehs').hidden=b.getAttribute('aria-checked')==='true'},
evDel(v,b){const k=b.dataset.n;rmP('agenda',()=>{if(k)(E_().find(e=>e.id===v).skip??=[]).push(k);else S.p.agenda.items=E_().filter(e=>e.id!==v)},'Compromisso excluído')},
tkV(v){tkV=v;render()},tk(v){tkForm(v)},
tkC(v,b){if(!T_().find(x=>x.id===v).done)atEl(b,9);const o=clone(S.p.tarefas),t=T_().find(x=>x.id===v);if(t.done){t.done='';save('tarefas');render();return}
 if(t.rec){const base=t.due||now(),f=base<now()?now():base,nx=nextRec(t.st||base,t.rec,f);T_().push({...clone(t),id:uid(),rec:'',done:now()});t.st=t.st||base;t.due=nx;(t.sub||[]).forEach(s=>s.d=false)}else t.done=now();
 save('tarefas');navigator.vibrate?.(10);render();toast(t.rec?`Feito. Volta ${rel(t.due).toLowerCase()}`:'Tarefa concluída',undoP('tarefas',o))},
tkS(v,b){const s=T_().find(x=>x.id===v).sub[b.dataset.n];s.d=!s.d;save('tarefas');render()},
tkToday(v){const t=T_().find(x=>x.id===v);t.due=now();save('tarefas');render()},
tkDel(v){rmP('tarefas',()=>S.p.tarefas.items=T_().filter(t=>t.id!==v),'Tarefa excluída')},
mk(v){const i=M_().find(x=>x.id===v);i.ok=!i.ok;save('mercado');navigator.vibrate?.(8);render()},
mkClr(){rmP('mercado',()=>S.p.mercado.items=M_().filter(i=>!i.ok),'Carrinho limpo')},
mkE(v){const i=M_().find(x=>x.id===v);dlg(`<h2>Editar item</h2><form id="mf" data-id="${v}"><label>Nome<input id="mn" required maxlength="60" value="${esc(i.n)}"></label><label>Quantidade<input id="mqt" maxlength="16" value="${esc(i.q)}"></label><label>Seção<select id="msx">${opt(Object.keys(SEC).map(s=>[s,s]),i.s)}</select></label><button class="btn">Salvar item</button><button type="button" class="btn o" data-a="mkDel" data-v="${v}">Excluir</button></form>`)},
mkDel(v){rmP('mercado',()=>S.p.mercado.items=M_().filter(i=>i.id!==v),'Item excluído')},
modT(v){P().mods={...P().mods,[v]:!mOn(v)};save();render()},
dump(){aiBox('',true)},
plOn(v,b){const x=revw.plan[v];x.on=!x.on;b.setAttribute('aria-pressed',x.on);cnt()}};
const cnt=()=>{const b=$('#rvb'),n=revw.items.length+Object.keys(revw.day).length+revw.plan.filter(x=>x.on).length;if(b){b.disabled=!n;b.textContent=revw.items.length||Object.keys(revw.day).length||!revw.plan.length?'Salvar meu dia':`Salvar ${n} ${n>1?'itens':'item'}`}};
const PF={
ef(id){const all=$('#eall').getAttribute('aria-checked')==='true',a=$('#ea').value,b=$('#eb').value,t=$('#et').value.trim();if(!t)return;if(!all&&(!a||!b||b<=a))return toast('O fim precisa vir depois do início');
 const o=E_().find(e=>e.id===id),x={title:t,date:$('#ed').value,all,a:all?'':a,b:all?'':b,area:$('#ear').value,rec:$('#er').value,rem:$('#em').value,note:$('#en').value.trim()};if(o){if(o.date!==x.date||o.rec!==x.rec)o.skip=[];Object.assign(o,x)}else{E_().push({id:uid(),skip:[],ext:null,...x});if(view==='planner'&&agV==='dia')ad=x.date}
 save('agenda');close();render();toast('Compromisso salvo')},
tf(id){const o=T_().find(t=>t.id===id),t=$('#tt').value.trim();if(!t)return;const old=o.sub||[],due=$('#td').value,rec=$('#tr').value;if(due!==o.due||rec!==o.rec)delete o.st;Object.assign(o,{title:t,due:rec&&!due?now():due,pr:+$('#tp').value,rec,area:$('#ta').value,bill:$('#tb').getAttribute('aria-checked')==='true',sub:$('#tsb').value.split('\n').map(s=>s.trim()).filter(Boolean).slice(0,20).map(s=>({t:s,d:!!old.find(x=>x.t===s)?.d}))});save('tarefas');close();render();toast('Tarefa salva')},
mf(id){const i=M_().find(x=>x.id===id),n=$('#mn').value.trim();if(!n)return;Object.assign(i,{n,q:$('#mqt').value.trim(),s:$('#msx').value});save('mercado');close();render()},
tq(){const e=$('#tqi'),v=e.value.trim();if(!v)return;const d=dateIn(v),t=newTask(cap(d?d.rest:v)||cap(v),{due:d?.k||(tkV==='hoje'?now():'')});T_().push(t);save('tarefas');const to=!t.due?'inbox':t.due<=now()?'hoje':'prox';e.value='';if(tkV!==to){tkV=to;toast(to==='inbox'?'Guardada na Inbox':'Tarefa para '+rel(t.due).toLowerCase())}render();$('#tqi').focus()},
mq(){const e=$('#mqi'),l=e.value.split(/[,;\n]| e /).map(s=>s.trim()).filter(Boolean).slice(0,60);if(!l.length)return;M_().push(...l.map(x=>newItem(x)));save('mercado');e.value='';render();$('#mqi').focus();if(l.length>1)toast(`${l.length} itens adicionados`)}};
/* Leitura simples de datas e assuntos, sem IA */
const cap=s=>{s=String(s).replace(/\s+/g,' ').replace(/^[\s,.;:]+|[\s,.;:]+$/g,'');return s&&s[0].toUpperCase()+s.slice(1)};
const strip=s=>s.normalize('NFC');
function dateIn(s){
 s=strip(s);const n=[...s].map(c=>norm(c)[0]||' ').join('');let m,k;
 const near=(d,mo)=>{const t=now();for(let i=0;i<400;i++){const x=add(t,i);if(+x.slice(8)===d&&(!mo||+x.slice(5,7)===mo))return x}};
 if(m=n.match(/\bdepois de amanha\b/))k=add(now(),2);else if(m=n.match(/\bamanha\b/))k=add(now(),1);else if(m=n.match(/\bhoje\b/))k=now();
 else if(m=n.match(/\b(?:(?:no|para o|pro) )?(?:dia )?(\d{1,2})\/(\d{1,2})\b/))k=near(+m[1],+m[2]);
 else if(m=n.match(/\b(?:(?:no|para o|pro|todo) )?dia (\d{1,2})\b/))k=near(+m[1]);
 else if(m=n.match(/\b(?:(?:na|no|nesta|neste|proxima|proximo|toda|todo|de) )?(domingo|segunda|terca|quarta|quinta|sexta|sabado)(?:[- ]feira)?\b/)){const w=['domingo','segunda','terca','quarta','quinta','sexta','sabado'].indexOf(m[1]);k=add(now(),((w-dt(now()).getDay()+6)%7)+1)}
 return k?{k,rest:s.slice(0,m.index)+' '+s.slice(m.index+m[0].length),every:/\btod[ao]\b/.test(m[0])}:null;
}
function timeIn(s,dated){
 const n=[...s].map(c=>norm(c)[0]||' ').join(''),m=n.match(/\bas (\d{1,2})(?:(?:h|:)(\d{2})?|\s*horas?)?\b/)||n.match(/\b(\d{1,2})(?:h|:)(\d{2})\b/)||(dated&&n.match(/\b(\d{1,2})h\b/));
 if(!m||+m[1]>23||+(m[2]||0)>59)return null;return{t:hhmm(+m[1]*60+ +(m[2]||0)),rest:s.slice(0,m.index)+' '+s.slice(m.index+m[0].length)};
}
function readPlanSimple(txt,dump){
 const out=[],left=[];let shop=false;
 const cl=strip(txt).split(/[;\n]|,(?!\d)|\.(?!\d)|\s+e\s+(?=(?:comprar|pagar|ligar|marcar|acab|falta|enviar|buscar|levar|preciso)\b)/i).map(s=>s?.trim()).filter(Boolean);
 for(const c of cl){const n=norm(c),d=dateIn(c),t=timeIn(d?d.rest:c,d&&!/\bhoje\b/.test(n)),past=/\b(fiz|tomei|bebi|treinei|dormi|li|caminhei|corri|esqueci|comi|usei|passei|arrumei|estudei|meditei|alonguei)\b/.test(n);
  if(past){shop=false;left.push(c);continue}
  if(/\bvence\b|\bvencimento\b|\bboleto\b|\bfatura\b|^(preciso )?pagar\b/.test(n)){shop=false;out.push({kind:'conta',title:cap((d?d.rest:c).replace(/\b(que )?vence(m)?\b|\b(preciso )?pagar\b|(de )?r\$\s*[\d.,]+|(de )?[\d.,]+\s*reais/gi,'')),date:d?.k||'',rec:d?.every?'monthly':'',amount:brIn((c.match(/(?:r\$\s*)?(\d[\d.,]*)\s*reais|r\$\s*(\d[\d.,]*)/i)||[]).slice(1).find(Boolean)||'')});continue}
  const g=n.match(/^(?:e )?(?:preciso )?(?:de )?(?:comprar|acabou|acabaram|acabando|esta acabando|falta|faltam|faltou)\b/);
  if(g&&!t||shop&&!d&&!t&&n.split(' ').length<4&&!/^\w+(ar|er|ir)\b/.test(n)){shop=true;(g?c.slice(g[0].length):c).split(/\s+e\s+/i).map(x=>x.trim().replace(/^(o|a|os|as|de|e|do|da)\s+/i,'')).filter(Boolean).forEach(x=>out.push({kind:'mercado',title:cap(x)}));continue}
  shop=false;const rest=cap((t?t.rest:d?d.rest:c).replace(/\b(marcar|tenho|tem)\b/gi,m=>dump||!t?m:''));
  if(t||d&&/consulta|reuniao|dentista|medic|dermato|gineco|exame|viagem|aniversario|festa|jantar|almoco|aula|prova|show/.test(n)){out.push({kind:'evento',title:rest||'Compromisso',date:d?.k||now(),time:t?.t||'',rec:d?.every?'weekly':''});continue}
  if(d||dump||/^(preciso |tenho que |lembrar de )?\w+(ar|er|ir)\b/.test(n)){out.push({kind:'tarefa',title:cap(rest.replace(/^(preciso|tenho que|lembrar de)\s+/i,'')),date:d?.k||''});continue}
  left.push(c)}
 return{out,left:left.join(', ')};
}
const kinds=()=>Object.keys(KIND).filter(k=>mOn(KIND[k][1]));
function cleanPlan(l){
 const ks=kinds();if(!ks.length)return[];const dk=x=>/^\d{4}-\d\d-\d\d$/.test(x||'')&&key(dt(x))===x?x:'',tm=x=>/^([01]\d|2[0-3]):[0-5]\d$/.test(x||'')?x:'';
 return(Array.isArray(l)?l:[]).slice(0,40).map(x=>{const title=cap(String(x?.title||'').slice(0,100));let kind=ks.includes(x?.kind)?x.kind:ks.includes('tarefa')?'tarefa':ks[0];const time=tm(x?.time),end=tm(x?.end);return{on:true,kind,title,date:dk(x?.date),time,end:end>time?end:'',rec:REC.some(r=>r[0]===x?.rec)?x.rec:'',qty:String(x?.qty||'').slice(0,16),sec:SEC[x?.section]!=null&&x.section!=='Outros'?x.section:secOf(title),pr:x?.high?3:2,amt:Number(x?.amount)>0?Math.round(x.amount*100)/100:0}}).filter(x=>x.title);
}
const planPrompt=()=>{const t=now();return`"plan" lista o que vai para o planner: {"kind":${kinds().map(k=>`"${k}"`).join('|')},"title":string curto sem data nem hora,"date"?:"AAAA-MM-DD","time"?:"HH:MM","end"?:"HH:MM","rec"?:"daily"|"weekly"|"biweekly"|"monthly"|"yearly","qty"?:string,"section"?:string,"high"?:true,"amount"?:number em reais}.
evento é compromisso com data. tarefa é afazer. conta é algo a pagar, com date no vencimento. mercado é item de compra, um por item, com section entre ${Object.keys(SEC).join(', ')}. Use rec só se a pessoa disser que repete. Use high só se for urgente. Nunca invente data ou hora. Não use travessões.
Calendário: ${Array.from({length:14},(_,i)=>{const k=add(t,i);return`${i?i===1?'amanhã ':'':'hoje '}${WN[dt(k).getDay()]} ${k}`}).join('; ')}.`};
function planRows(){
 return revw.plan.map((x,i)=>`<div class="pr"><button class="ck" data-a="plOn" data-v="${i}" aria-pressed="${x.on}" aria-label="Incluir ${esc(x.title)}"><i>${ic('check')}</i></button><div class="g" style="gap:8px"><input id="pl${i}" data-i="plT" data-v="${i}" value="${esc(x.title)}" maxlength="100" aria-label="Título"><div class="row wrap" style="gap:8px"><select id="pk${i}" data-c="plK" data-v="${i}" aria-label="Destino">${opt(kinds().map(k=>[k,KIND[k][0]]),x.kind)}</select>${x.kind==='mercado'?`<select id="ps${i}" data-c="plS" data-v="${i}" aria-label="Seção">${opt(Object.keys(SEC).map(s=>[s,s]),x.sec)}</select>`:`<input type="date" id="pd${i}" data-c="plD" data-v="${i}" value="${x.date}" aria-label="Data">`}${x.kind==='conta'&&mOn('financas')?`<input id="pa${i}" inputmode="decimal" data-c="plA" data-v="${i}" value="${inTx(x.amt)}" placeholder="Valor R$" aria-label="Valor em reais">`:''}${x.kind==='evento'?`<input type="time" id="ph${i}" data-c="plH" data-v="${i}" value="${x.time}" aria-label="Hora">`:''}</div></div></div>`).join('');
}
const PC={plA(v,e){revw.plan[v].amt=brIn(e.value)},plK(v,e){revw.plan[v].kind=e.value;review()},plS(v,e){revw.plan[v].sec=e.value},plD(v,e){revw.plan[v].date=e.value},plH(v,e){revw.plan[v].time=e.value;revw.plan[v].end=''},dayAB(v,e){const o=P()[v],n=e.value;P()[v]=n;if(!n||P().dayB<=P().dayA){P()[v]=o;toast('O fim precisa vir depois do início')}else save();render()}};
function savePlan(){
 const l=revw.plan.filter(x=>x.on&&x.title.trim()),used=new Set;
 for(const x of l){const t=x.title.trim();
  if(x.kind==='conta'&&mOn('financas')){G('financas').tx.push({id:uid(),title:t,amt:x.amt||0,type:'out',due:x.date||now(),cat:'out',rec:x.rec,rem:'3',paid:{}});used.add('financas')}
  else if(x.kind==='evento'){const a=x.time,e0=a?mins(a):0;E_().push({id:uid(),title:t,date:x.date||now(),all:!a,a,b:a?x.end||hhmm(Math.min(e0+60,1439)):'',area:'',rec:x.rec,rem:'30',note:'',skip:[],ext:null});used.add('agenda')}
  else if(x.kind==='mercado'){const i=newItem(t,'texto');i.s=x.sec;if(x.qty)i.q=x.qty;M_().push(i);used.add('mercado')}
  else{T_().push(newTask(t,{due:x.date,rec:x.date?x.rec:'',pr:x.pr,bill:x.kind==='conta'}));used.add('tarefas')}}
 used.forEach(save);return[...used];
}
/* Lembretes: avisam enquanto o app esta aberto */
const told={};
function remind(){
 if(!ready||demo)return;const t=now(),n=nowM();if(mOn('agenda'))
 for(const[k,o]of[[t,0],[add(t,1),1440]])for(const e of evs(k)){if(!e.rem||e.all)continue;const d=mins(e.a)+o-n,id=e.id+k;if(d>0&&d<=+e.rem&&!told[id]){told[id]=1;toast(`${e.title} ${o?'amanhã':'hoje'} às ${e.a}`);return}}
 remind2(n,t);
}
function demoPlan(){
 const t=now(),ev=(title,d,a,b,area,x={})=>({id:uid(),title,date:add(t,d),all:!a,a,b,area,rec:'',rem:'30',note:'',skip:[],ext:null,...x});
 S.p.agenda.items=[ev('Pilates',-28,'07:30','08:30','corpo',{rec:'weekly'}),ev('Pilates',-26,'07:30','08:30','corpo',{rec:'weekly'}),ev('Reunião de equipe',-28,'10:00','11:00','foco',{rec:'weekly'}),ev('Almoço com a Bia',0,'12:30','13:45','social'),ev('Aula de inglês',0,'13:15','14:00','foco'),ev('Jantar em família',0,'20:30','21:45','social'),ev('Dermatologista',3,'15:00','15:45','pele',{note:'Levar a lista de produtos'}),ev('Viagem para a praia',5,'','','social'),ev('Manicure',2,'17:00','18:00','pele'),ev('Yoga no parque',6,'09:00','10:00','corpo')];
 S.p.tarefas.items=[newTask('Enviar o relatório do mês',{due:t,pr:3,area:'foco',sub:[{t:'Revisar números',d:true},{t:'Exportar PDF',d:false}]}),newTask('Marcar o corte de cabelo',{due:t,area:'pele'}),newTask('Devolver o livro da Bia',{due:add(t,-1)}),newTask('Internet',{due:add(t,4),bill:true,rec:'monthly'}),newTask('Comprar presente da mamãe',{due:add(t,2),pr:3}),newTask('Ideias para o quarto'),newTask('Pesquisar curso de cerâmica',{area:'mente'}),newTask('Lavar os pincéis',{done:t,due:t})];
 S.p.mercado.items=['Café','Shampoo','6 bananas','Tomate','Iogurte natural','Pão integral','Aveia','Detergente'].map(x=>newItem(x));S.p.mercado.items[5].ok=true;
}
