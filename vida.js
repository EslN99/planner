// Graficos, movimento e conteudo. Carrega antes de app.js.
'use strict';
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
/* ---------- Graficos: uma cor, dica ao passar o dedo ---------- */
const CH={};
const chart=(id,o)=>{CH[id]=o;return`<div class="ch" data-ch="${id}" style="height:${o.h||200}px" role="img" aria-label="${esc(o.alt)}"></div>`};
function drawCharts(){document.querySelectorAll('[data-ch]').forEach(el=>{const o=CH[el.dataset.ch];if(o)line(el,o)})}
function line(el,o){
 const W=el.clientWidth,H=o.h||200,l=o.left||42,r=o.right||46,t=16,b=28,n=o.pts.length,x=i=>l+(W-l-r)*(n>1?i/(n-1):.5),y=v=>t+(H-t-b)*(1-(v-o.min)/(o.max-o.min));
 if(W<80)return;const seg=[];let c=[];o.pts.forEach((p,i)=>{if(p.v==null){if(c.length)seg.push(c);c=[]}else c.push([x(i),y(p.v)])});if(c.length)seg.push(c);
 const path=s=>s.map(([a,b],i)=>{if(!i)return`M${a} ${b}`;const[p,q]=s[i-1],m=(a-p)/2;return`C${p+m} ${q} ${a-m} ${b} ${a} ${b}`}).join('');
 const base=y(o.min),li=o.pts.findLastIndex(p=>p.v!=null),every=Math.ceil(n/Math.max(2,Math.floor((W-l-r)/64)));
 el.innerHTML=`<svg width="${W}" height="${H}"><defs><linearGradient id="g-${el.dataset.ch}" x2="0" y2="1"><stop style="stop-color:var(--ac)" stop-opacity=".34"/><stop offset="1" style="stop-color:var(--ac)" stop-opacity="0"/></linearGradient></defs>${o.ticks.map(([v,s])=>`<path d="M${l} ${y(v)}H${W-r}" stroke="var(--line)"/><text x="0" y="${y(v)+4}">${esc(s)}</text>`).join('')}${o.pts.map((p,i)=>p.l&&(n-1-i)%every===0?`<text x="${x(i)}" y="${H-6}" text-anchor="${i===n-1&&n>1?'end':i?'middle':'start'}">${esc(p.l)}</text>`:'').join('')}${o.pts.map((p,i)=>p.d!=null?`<circle class="dt" cx="${x(i)}" cy="${y(p.d)}" r="3"/>`:'').join('')}${seg.map(s=>`${s.length>1?`<path class="af" fill="url(#g-${el.dataset.ch})" d="${path(s)}L${s.at(-1)[0]} ${base}L${s[0][0]} ${base}Z"/>`:''}<path class="ln" pathLength="1" d="${path(s)}"/>`).join('')}${li>=0?`<circle class="ed0" cx="${x(li)}" cy="${y(o.pts[li].v)}" r="5"/>${o.end?`<text class="lb" x="${x(li)+10}" y="${y(o.pts[li].v)+5}">${esc(o.end)}</text>`:''}`:''}<g class="hv" hidden><path stroke="var(--mut)" d="M0 ${t}V${H-b}"/><circle class="ed0" r="5"/></g></svg><div class="tip" hidden></div>`;
 const g=el.querySelector('.hv'),tip=el.querySelector('.tip'),off=()=>{g.setAttribute('hidden','');tip.hidden=true};
 el.onpointermove=el.onpointerdown=e=>{const i=Math.max(0,Math.min(n-1,Math.round((e.clientX-el.getBoundingClientRect().left-l)/(W-l-r)*(n-1)))),p=o.pts[i];if(p.v==null)return off();
  g.removeAttribute('hidden');g.firstChild.setAttribute('transform',`translate(${x(i)} 0)`);g.lastChild.setAttribute('cx',x(i));g.lastChild.setAttribute('cy',y(p.v));tip.hidden=false;tip.textContent='';const s=document.createElement('b');s.textContent=p.tv;tip.append(s,p.t);
  tip.style.left=Math.max(0,Math.min(W-tip.offsetWidth,x(i)-tip.offsetWidth/2))+'px';tip.style.top=Math.max(0,y(p.v)-tip.offsetHeight-14)+'px'};
 el.onpointerleave=off;
}
let wbK='mood';
function chWeeks(){
 const m=monday(now()),pts=[];for(let i=12;i>0;i--){const s=add(m,-7*i),v=rate(live(),s,add(s,6));pts.push({v,l:fmt(s,{day:'numeric',month:'short'}).replace('.','').replace(' de ',' '),t:'Semana de '+fmt(s,{day:'numeric',month:'long'}),tv:pct(v)})}
 const f=pts.filter(p=>p.v!=null);if(f.length<2)return'';const av=l=>l.reduce((a,p)=>a+p.v,0)/l.length,q=Math.min(3,f.length>>1),d=Math.round((av(f.slice(-q))-av(f.slice(0,q)))*100),h=Math.abs(d)<4?'Ritmo estável nas últimas semanas':d>0?`Seu ritmo subiu ${d} pontos`:'Semanas mais leves também contam';
 return`<section class="sec0"><h2>${h}</h2><p class="m">Consistência nas últimas semanas completas. Compara as primeiras com as mais recentes.</p>${chart('sem',{pts,min:0,max:1,ticks:[[0,'0%'],[.5,'50%'],[1,'100%']],end:pct(f.at(-1).v),h:220,alt:`Consistência das últimas ${f.length} semanas, de ${pct(f[0].v)} a ${pct(f.at(-1).v)}`})}</section>`;
}
function chMood(){
 const[n,w]=NIV[wbK],raw=[];for(let i=35;i>=0;i--)raw.push(DY(add(now(),-i))[wbK]||null);
 const pts=raw.slice(6).map((d,i)=>{const k=add(now(),i-29),x=raw.slice(i,i+7).filter(Boolean),v=x.length>1?x.reduce((a,b)=>a+b,0)/x.length:null;return{v,d,l:fmt(k,{day:'numeric',month:'short'}).replace('.','').replace(' de ',' '),t:fmt(k,{day:'numeric',month:'long'})+(d?`. No dia: ${w[d-1].toLowerCase()}`:''),tv:v?'Média '+nf(Math.round(v*10)/10)+' de 5':''}}),ok=pts.filter(p=>p.v).length>2;
 return`<section class="g" style="align-content:start"><h2>Como você se sentiu</h2><div class="row wrap" style="gap:6px">${Object.keys(NIV).map(k=>pr('wbK',k,wbK===k,NIV[k][0])).join('')}</div>${ok?chart('hum',{pts,min:1,max:5,left:86,right:14,ticks:[[1,w[0]],[3,w[2]],[5,w[4]]],alt:`${n} nos últimos 30 dias, média de 7 dias`})+'<p class="m">Pontos são os dias. A linha é a média de 7 dias.</p>':'<p class="m">Marque como você está na tela Hoje. O gráfico nasce em poucos dias.</p>'}</section>`;
}
function chWeekday(){
 const T=Array(7).fill(0),D=Array(7).fill(0);for(let i=1;i<=84;i++){const k=add(now(),-i),s=dayStat(k);if(s.rest||!s.t)continue;const w=(dt(k).getDay()+6)%7;T[w]+=s.t;D[w]+=s.d}
 const r=T.map((t,i)=>t?D[i]/t:0),mx=Math.max(...r);if(!mx)return'<section class="g" style="align-content:start"><h2>Seus dias da semana</h2><p class="m">Aparece depois da primeira semana.</p></section>';
 const b=r.indexOf(mx),nm=['Segunda','Terça','Quarta','Quinta','Sexta','Sábado','Domingo'];
 return`<section class="g" style="align-content:start"><div><h2>${nm[b]} é seu melhor dia</h2><p class="m">Rituais feitos, últimas 12 semanas</p></div><div class="cl">${r.map((v,i)=>`<div class="${i===b?'bs':''}" title="${nm[i]}: ${pct(v)}"><b>${Math.round(v*100)}%</b><i style="height:${Math.max(2,v*100)}%"></i><span>${nm[i].slice(0,3)}</span></div>`).join('')}</div></section>`;
}
function chTime(k){
 const m=monday(k),q={};for(let i=0;i<7;i++)for(const e of evs(add(m,i)))if(!e.all)q[e.area||'']=(q[e.area||'']||0)+mins(e.b)-mins(e.a);
 const l=Object.entries(q).sort((a,b)=>b[1]-a[1]);if(!l.length)return'';const T=l.reduce((a,x)=>a+x[1],0);
 return`<section class="sec"><h2>${dur(T)} de compromissos na semana</h2><div class="tm">${l.map(([a,v])=>`<div><span>${esc(a?areaN(a):'Sem área')}</span><i style="--c:${areaC(a)};width:${v/l[0][1]*100}%"></i><b>${dur(v)}</b></div>`).join('')}</div></section>`;
}
/* ---------- Copo de agua animado ---------- */
let lastW=0;
function glass(){
 const h=live().find(h=>h.type==='num'&&h.unit==='L'&&h.status!=='paused');if(!h||DY(day).mode==='pausa')return'';
 const v=LG(day)[h.id]?.v||0,p=Math.min(1,v/h.target),f=Math.ceil((h.target-v)/.25-1e-6);
 return`<section class="wg"><svg viewBox="0 0 120 150" role="img" aria-label="${nf(v)} de ${nf(h.target)} litros"><defs><clipPath id="gc"><path d="M16 8h88l-11 124a10 10 0 0 1-10 9H37a10 10 0 0 1-10-9z"/></clipPath></defs><path class="gb" d="M16 8h88l-11 124a10 10 0 0 1-10 9H37a10 10 0 0 1-10-9z"/><g clip-path="url(#gc)"><g id="wl" data-p="${p}" style="transform:translateY(${141-lastW*116}px)"><path class="w2" d="M-120 0q15-7 30 0t30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0V160H-120z"/><path class="w1" d="M-120 3q15 7 30 0t30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0V160H-120z"/></g></g><path class="gl" d="M28 22l8 92"/></svg><div><h2>${esc(h.title)}</h2><p><b class="t">${nf(v)}</b> <span class="m">de ${nf(h.target)} L</span></p><p class="m">${f>0?`Faltam ${f} ${f>1?'copos':'copo'} de 250 ml`:'Meta do dia completa'}</p><div class="row"><button class="ib bd" data-a="step" data-v="${h.id}" data-n="-1" aria-label="Tirar água" ${v?'':'disabled'}>${ic('minus')}</button><button class="ib bd" data-a="step" data-v="${h.id}" data-n="1" aria-label="Somar água">${ic('plus')}</button></div></div></section>`;
}
/* ---------- Movimento ---------- */
const PT='M0 0C-9-8-9-24 0-32 9-24 9-8 0 0z';
function petals(x,y,n=9){
 if(calm())return;const p=pal(),cs=[p.a,mix(p.a,p.s,.5),mix(p.a,p.d,.35)],box=document.createElement('div');box.className='pb';document.body.append(box);
 for(let i=0;i<n;i++){const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','-10 -33 20 34');s.innerHTML=`<path d="${PT}" fill="${cs[i%3]}"/>`;s.style.cssText=`left:${x}px;top:${y}px`;box.append(s);
  const a=i/n*Math.PI*2+Math.random(),d=26+Math.random()*38,r=Math.random()*360;s.animate([{transform:`translate(-50%,-50%) rotate(${r}deg) scale(.2)`,opacity:1},{transform:`translate(calc(-50% + ${Math.cos(a)*d}px),calc(-50% + ${Math.sin(a)*d-14}px)) rotate(${r+90}deg) scale(1)`,opacity:1,offset:.4,easing:'ease-in'},{transform:`translate(calc(-50% + ${Math.cos(a)*d*1.5}px),calc(-50% + ${Math.sin(a)*d+70}px)) rotate(${r+230}deg) scale(.8)`,opacity:0}],{duration:1000+Math.random()*450,easing:'cubic-bezier(.1,.7,.3,1)',fill:'both'})}
 setTimeout(()=>box.remove(),1550);
}
const atEl=(e,n)=>{if(!e)return;const r=e.getBoundingClientRect();if(r.width&&r.top<innerHeight&&r.bottom>0)petals(r.left+r.width/2,r.top+r.height/2,n)};
function bloom(){
 const p=pal(),e=document.createElement('div');e.className='bm';e.setAttribute('role','status');const ring=(n,s,c,d,o)=>Array.from({length:n},(_,i)=>`<g transform="rotate(${i*360/n+o})"><path class="bp" style="animation-delay:${d+i*45}ms" transform="scale(${s})" d="M0-8C-26-34-28-84 0-104 28-84 26-34 0-8z" fill="${c}"/></g>`).join('');
 e.innerHTML=`<div><svg viewBox="-120 -120 240 240">${ring(8,1,mix(p.a,p.s,.35),0,0)}${ring(8,.68,p.a,240,22)}<circle class="bp" r="15" fill="${p.d}" style="animation-delay:560ms"/></svg><p class="t">Dia completo</p><span>Cuidado feito, ${esc(P().name)}</span></div>`;
 document.body.append(e);setTimeout(()=>petals(innerWidth/2,innerHeight/2-40,18),700);setTimeout(()=>e.classList.add('bye'),2300);setTimeout(()=>e.remove(),2800);
}
const drift=()=>`<div class="dr" aria-hidden="true">${Array.from({length:11},(_,i)=>`<svg viewBox="-10 -33 20 34" style="left:${(i*37+6)%97}%;width:${13+i*5%14}px;animation-duration:${13+i*3%9}s;animation-delay:-${i*2.7}s"><path d="${PT}"/></svg>`).join('')}</div>`;
let fresh=true,lpD={};
function counters(){
 if(calm())return;document.querySelectorAll('#v [data-brl]').forEach(e=>{const n=+e.dataset.brl,t0=performance.now();let x=false;const f=t=>{if(x)return;const q=Math.min(1,(t-t0)/900);e.textContent=br(Math.round(n*(1-(1-q)**3)*100)/100);if(q<1)requestAnimationFrame(f);else x=true};requestAnimationFrame(f);setTimeout(()=>{x=true;e.textContent=br(n)},1100)});document.querySelectorAll('#v [data-up]').forEach(e=>{const fin=e.textContent,n=parseInt(fin);if(!(n>0))return;const suf=fin.replace(/^\d+/,''),t0=performance.now(),D=800;let done=false;const f=t=>{if(done)return;const q=Math.min(1,(t-t0)/D);e.textContent=Math.round(n*(1-(1-q)**3))+suf;if(q<1)requestAnimationFrame(f);else done=true};requestAnimationFrame(f);setTimeout(()=>{done=true;e.textContent=fin},D+150)});
}
function alive(pid){ // depois de cada tela pronta
 drawCharts();fitV();moInit();rgInit();if(view==='resumo')storyDraw();gAuto();const tb=$('.tabs'),ta=tb?.querySelector('[aria-pressed=true]');if(ta)tb.scrollLeft=ta.offsetLeft-tb.offsetLeft-tb.clientWidth/2+ta.offsetWidth/2;if($('#v').classList.contains('in'))counters();
 const w=$('#wl');if(w){lastW=+w.dataset.p;requestAnimationFrame(()=>requestAnimationFrame(()=>w.style.transform=`translateY(${141-lastW*116}px)`))}
 if(view==='hoje'){const s=dayStat(day),k=lpD;if(pid&&LG(day)[pid]?.d)atEl($(`#v [data-a=check][data-v="${CSS.escape(pid)}"]`));if(k.k===day&&k.p<1&&s.p===1&&s.t>1&&!s.rest&&pid)bloom();lpD={k:day,p:s.p}}
}
/* ---------- Conteudo: ideias curtas. p aponta para um ritual pronto ---------- */
const INS=[
['pele','Três passos bastam','Limpar, hidratar e proteger. O resto é extra para quando der vontade.',2],
['mente','Uma página sem filtro','Escreva por cinco minutos sem reler. Não precisa ficar bonito.',0],
['agua','Garrafa à vista','Deixe a água onde seus olhos passam. O lembrete é o próprio objeto.',0],
['sono','O celular dorme antes','Carregue o aparelho longe da cama. A noite fica mais quieta.',0],
['casa','Dez minutos de reset','Escolha um só canto antes de dormir. A manhã agradece.',1],
['corpo','Movimento que cabe','Uma música inteira se alongando já conta como começo.',2],
['foco','Uma página por vez','Deixe o livro no travesseiro. Ler pouco todo dia vira muito.',0],
['social','Mensagem sem motivo','Mande um oi para alguém que você gosta. Só isso.',0],
['saude','Luz da manhã','Abra a janela antes de abrir o celular.',2],
['pele','Domingo de máscara','Separe quinze minutos, uma playlist e nenhuma pressa.',5],
['mente','Hora sem tela','Escolha um momento do dia para ficar offline de propósito.',2],
['casa','Fronha limpa, sono novo','Escolha um dia fixo para trocar a roupa de cama.',2],
['agua','Prato com cor','Some uma fruta ou um vegetal ao que você já ia comer.',1],
['corpo','Caminhar e ouvir','Junte a caminhada ao podcast que você guarda para depois.',1],
['foco','Um bloco, uma coisa','Feche as abas e fique com uma tarefa só por vinte minutos.',1],
['social','Lista dos desejos','Anote o que quer comprar e espere dois dias para decidir.',2]];
let insI=null;
const insHas=i=>S.main.habits.some(h=>h.status!=='archived'&&h.title===PRE[INS[i][0]][INS[i][3]].title);
const insB=(i,c)=>insHas(i)?`<span class="m">Já está nos seus rituais</span>`:`<button class="${c}" data-a="insAdd" data-v="${i}">${ic('plus')}${esc(PRE[INS[i][0]][INS[i][3]].title)}</button>`;
function insCard(){
 if(insI==null)insI=diff('2026-01-01',now())%INS.length;const x=INS[insI];
 return`<section class="ic">${img('art:'+x[0])}<div><span class="m">Ideia do dia</span><h2>${x[1]}</h2><p>${x[2]}</p><div class="row sp">${insB(insI,'lk')}<button class="ib" data-a="insN" aria-label="Outra ideia">${ic('chevron-right')}</button></div></div></section>`;
}
let insP=0;
const insRow=()=>`<div class="row sp" style="margin-bottom:12px"><h2>Ideias para se inspirar</h2><button class="lk" data-a="insM">${ic('rotate-ccw')}Ver outras</button></div><div class="ir">${INS.map((x,i)=>Math.floor(i/4)!==insP?'':`<article>${img('art:'+x[0])}<h3>${x[1]}</h3><p class="m">${x[2]}</p>${insB(i,'lk')}</article>`).join('')}</div>`;
const VA={
wbK(v){wbK=v;render()},insM(){insP=(insP+1)%Math.ceil(INS.length/4);render()},insN(){insI=(insI+1)%INS.length;render()},
insAdd(v){const x=INS[v],h=newHabit(PRE[x[0]][x[3]],x[0]);S.main.areas.find(a=>a.id===x[0]).on=true;S.main.habits.push(h);save();render();toast('Ritual adicionado',()=>{S.main.habits=S.main.habits.filter(y=>y.id!==h.id);save();render()})}};
function demoMore(){
 const t=now(),m=S.main,L=[[.55,'mood'],[.45,'energy'],[.5,'skin'],[.35,'sleep']];let s=11;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;
 for(let i=60;i>0;i--){const d=mon(add(t,-i)).days[add(t,-i)]??={};if(d.mode)continue;L.forEach(([b,k],n)=>{if(rnd()<.12)return delete d[k];const c=b+(60-i)/60*.35+Math.sin(i/5+n)*.12+(rnd()-.5)*.34;d[k]=Math.max(1,Math.min(5,Math.round(c*4+1)))})}
 const N=['Café na varanda, sem pressa.','Ri muito com a Bia hoje.','Dormi cedo e acordei leve.','Terminei o capítulo que faltava.','Caminhei ouvindo música nova.'];N.forEach((x,i)=>(mon(add(t,-i-1)).days[add(t,-i-1)]??={}).note=x);
 mon(t).days[t].note='Começar a semana com a casa arrumada.';
 const w=monday(t),R=[['Mais calma do que na semana passada.','Deixar a garrafa de água na mesa.','Leitura curta, de 10 minutos.','Mantive o pilates.'],['Corrida, mas presente.','Skincare antes do banho.','Menos coisas na segunda.','Disse não quando precisei.'],['Cansada no começo, bem no fim.','Preparar a roupa na véspera.','O reset da noite.','Fui gentil comigo.'],['Animada com a temporada nova.','Celular fora do quarto.','Nada por enquanto.','Sete noites boas de sono.']];
 R.forEach((r,i)=>m.reviews[add(w,-7*(i+1))]={...r});
 m.seasons.push({id:'s2',title:'Volta ao Movimento',start:add(t,-78),days:60,areas:['corpo','agua']});
 const bd=(id,title,sub,layout,ks,rs)=>m.boards.push({id,title,sub,layout,home:false,season:'',items:ks.map(([k,c],i)=>({id:id+i,s:'art:'+k,c,a:k,r:rs[i%rs.length]}))});
 bd('b2','Verão leve','Sol, água e tempo livre','grid',[['agua','Água gelada sempre'],['saude','Fruta da estação'],['corpo','Yoga ao ar livre'],['social','Tardes com as amigas'],['pele','Protetor na bolsa'],['mente','Noites de vela acesa']],[1]);
 bd('b3','Meu cantinho','O quarto que eu quero','colagem',[['casa','Vaso na cabeceira'],['sono','Cortina que escurece'],['foco','Luminária de leitura'],['mente','Mesa para o diário'],['social','Bandeja de café']],[.8,1.25,1,.9,1.1]);
 S.p.tarefas.items.push(newTask('Renovar a carteirinha da biblioteca',{due:add(t,8)}),newTask('Conta de luz',{due:add(t,6),bill:true,rec:'monthly'}),newTask('Escolher a foto do mês para o mural'),newTask('Separar roupas para doar',{area:'casa'}),newTask('Trocar o filtro da água',{done:add(t,-1),due:add(t,-1)}),newTask('Agendar a revisão do carro',{done:add(t,-2)}));
 S.p.agenda.items.push({id:uid(),title:'Aniversário da Lia',date:add(t,11),all:true,a:'',b:'',area:'social',rec:'yearly',rem:'',note:'',skip:[],ext:null},{id:uid(),title:'Clube de leitura',date:add(t,-20),all:false,a:'19:00',b:'20:30',area:'foco',rec:'biweekly',rem:'60',note:'',skip:[],ext:null},{id:uid(),title:'Café e planejamento',date:add(t,-29),all:false,a:'10:30',b:'11:15',area:'mente',rec:'weekly',rem:'',note:'',skip:[],ext:null});
}

/* ---------- Sem palavra sozinha na ultima linha ---------- */
function juntar(raiz){
 if(raiz.nodeType===1&&raiz.closest('svg,.cvI,textarea,select,script,style'))return;
 const w=document.createTreeWalker(raiz,NodeFilter.SHOW_TEXT),l=[];if(raiz.nodeType===3)l.push(raiz);while(w.nextNode())l.push(w.currentNode);
 for(const n of l){const t=n.nodeValue;if(t.length<9)continue;const m=t.match(/^([\s\S]*\S) (\S+)(\s*)$/);if(!m||!/ /.test(m[1])||n.parentElement?.closest('svg,.cvI,textarea,select,script,style'))continue;const a=m[1].slice(m[1].lastIndexOf(' ')+1);const q=n.parentElement?.closest('.nm')?0:n.parentElement?.closest('.ti')?14:22;if((a+' '+m[2]).length<=q)n.nodeValue=m[1]+'\u00a0'+m[2].replace(/-(?=\S)/g,'-\u2060')+m[3]}
}
new MutationObserver(l=>{for(const m of l){if(m.target.namespaceURI==='http://www.w3.org/2000/svg')continue;m.addedNodes.forEach(n=>(n.nodeType===1||n.nodeType===3)&&n.isConnected&&juntar(n))}}).observe(document.body,{childList:true,subtree:true});
