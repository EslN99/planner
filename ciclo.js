// Ciclo: registro, previsoes, calendario e historico.
'use strict';
const FL=[[1,'Escape'],[2,'Leve'],[3,'Moderado'],[4,'Intenso']],SY=[['colica','Cólica'],['cabeca','Dor de cabeça'],['inchaco','Inchaço'],['seios','Seios sensíveis'],['acne','Acne'],['cansaco','Cansaço'],['insonia','Insônia'],['ansiedade','Ansiedade'],['irritacao','Irritação'],['fome','Mais fome'],['costas','Dor nas costas'],['nausea','Náusea']],MU=[['seco','Seco'],['pegajoso','Pegajoso'],['cremoso','Cremoso'],['clara','Clara de ovo']];
const GO=[['acompanhar','Acompanhar meu ciclo'],['engravidar','Tentando engravidar'],['hormonal','Uso contraceptivo hormonal']];
const FA={men:['Menstruação','#DDABAE','Dias de sangramento. Calor local e movimento leve podem aliviar a cólica.'],fol:['Fase folicular','#EBE5DC','O corpo se prepara para ovular.'],fer:['Janela fértil','#BFB8AD','Estimativa dos dias com maior chance de engravidar.'],lut:['Fase lútea','#F1DDDB','Vai da ovulação até a próxima menstruação. Sinais de TPM podem surgir aqui.'],res:['Entre menstruações','#EBE5DC','Com contraceptivo hormonal, o app não estima ovulação.']};
const CY=()=>P().cy,flw=y=>y.flow||(y.cycle?3:0);
function cyc(){
 const ds=Object.keys(S.m).sort().flatMap(m=>Object.keys(S.m[m].days).sort()).filter(k=>flw(DY(k))>=2),ps=[];
 for(const k of ds){const p=ps.at(-1);if(p&&diff(p.z,k)<=3)p.z=k;else if(!p||diff(p.a,k)>=15)ps.push({a:k,z:k})}
 const cs=ps.slice(0,-1).map((p,i)=>({a:p.a,z:p.z,len:diff(p.a,ps[i+1].a),per:diff(p.a,p.z)+1})),u=cs.filter(c=>c.len<=90).slice(-6),avg=l=>l.reduce((a,b)=>a+b,0)/l.length,pp=ps.filter(p=>p.z<add(now(),-2)).slice(-6).map(p=>diff(p.a,p.z)+1);
 const len=u.length?Math.round(avg(u.map(c=>c.len))):CY().len,per=pp.length?Math.max(1,Math.round(avg(pp))):CY().per,vr=u.length>1?Math.max(...u.map(c=>c.len))-Math.min(...u.map(c=>c.len)):0,last=ps.at(-1);
 let nx='',late=0;if(last){nx=add(last.a,len);late=Math.max(0,diff(nx,now()))}
 return{ps,cs,u,len,per,vr,last,nx,late,np:late?now():nx};
}
function cDay(k,C){
 const i=C.ps.findLastIndex(p=>p.a<=k);if(i<0)return null;const p=C.ps[i],q=C.ps[i+1];let st=p.a,L=q?diff(p.a,q.a):C.len,pred=false,real=true;
 if(!q&&k>=C.np&&(k>now()||(!C.late&&k>=C.np))){const n=Math.floor(diff(C.np,k)/C.len);st=add(C.np,n*C.len);L=C.len;pred=true;real=false}else if(!q&&C.late)L=diff(p.a,now())+1;
 let ov=add(st,(!q&&!pred?C.len:L)-14);if(real)for(let j=0;j<Math.min(L,60);j++){const d=add(st,j);if(DY(d).lh==='pos'&&d<=now()){ov=add(d,1);break}}
 const n=diff(st,k)+1,h=CY().goal==='hormonal',men=pred?n<=C.per:k>=p.a&&k<=p.z,f=!h&&k>=add(ov,-5)&&k<=ov;
 return{n,L,st,pred,ov:!h&&k===ov,ph:men?'men':h?'res':f?'fer':k<ov?'fol':'lut',late:!q&&!pred&&k>C.nx?diff(C.nx,k):0};
}
const range2=(C)=>{const e=C.u.length>1?Math.min(5,Math.max(1,Math.round(C.vr/2))):2,s=k=>fmt(k,{day:'numeric',month:'short'}).replace('.','');return`${s(add(C.nx,-e))} e ${s(add(C.nx,e))}`};
/* Anel do ciclo: um arco por fase e um ponto em hoje */
function anel(k,C,tam=220,papel){
 const i=cDay(k,C),N=i?Math.max(i.L,i.n):C.len,R=78,P2=2*Math.PI*R,ink=papel?'#54514C':'var(--ink)',mu=papel?'#77736D':'var(--mut)',tr=papel?'#EEEBE5':'var(--line)',seg=[];
 if(i)for(let j=0;j<N;j++){const p=(cDay(add(i.st,j),C)||i).ph,u=seg.at(-1);u&&u.p===p?u.n++:seg.push({p,a:j,n:1})}
 const x=n=>P2*n/N,A=i?(i.n-.5)/N*2*Math.PI:0;
 return`<svg class="anl" width="${tam}" height="${tam}" ${papel?'xmlns="http://www.w3.org/2000/svg"':''} viewBox="0 0 200 200" role="img" aria-label="${i?`Dia ${i.n} do ciclo, ${FA[i.ph][0].toLowerCase()}`:'Ciclo sem registros'}"><g fill="none" stroke-width="13" transform="rotate(-90 100 100)">${i?seg.map(s=>`<circle cx="100" cy="100" r="${R}" stroke="${FA[s.p][1]}" stroke-dasharray="${Math.max(1,x(s.n)-3).toFixed(2)} ${P2.toFixed(2)}" stroke-dashoffset="${(-x(s.a)-1.5).toFixed(2)}"/>`).join(''):`<circle cx="100" cy="100" r="${R}" stroke="${tr}"/>`}</g>${i?`<circle cx="${(100+Math.sin(A)*R).toFixed(1)}" cy="${(100-Math.cos(A)*R).toFixed(1)}" r="10.5" fill="${papel?'#FFFFFF':'var(--card)'}" stroke="${ink}" stroke-width="2.2"/><text x="100" y="76" text-anchor="middle" font-size="13" fill="${mu}" style="font-family:${papel?'Arial,sans-serif':'var(--sans)'}">Dia</text><text x="100" y="122" text-anchor="middle" font-size="54" fill="${ink}" style="font-family:${papel?'Georgia,serif':'var(--tit)'};font-variant-numeric:lining-nums">${i.n}</text><text x="100" y="142" text-anchor="middle" font-size="13" fill="${mu}" style="font-family:${papel?'Arial,sans-serif':'var(--sans)'}">de ${i.late?C.len:i.L}</text>`:`<text x="100" y="105" text-anchor="middle" font-size="13" fill="${mu}" style="font-family:var(--sans)">Sem registros</text>`}</svg>`;
}
const cycArt=()=>uri(anel(now(),cyc(),800,true));
const ESP={men:'Pegue leve. Calor na barriga e descanso ajudam.',fol:'A energia costuma subir. Bom momento para começar algo.',fer:'Dias de maior chance de engravidar, por estimativa.',lut:'O ritmo pode cair. Priorize sono e pausas.',res:'Com contraceptivo hormonal, o app não estima ovulação.'};
/* O essencial em uma frase: quanto falta */
function resumoC(C,i){
 if(!i)return{t:'Vamos começar',s:'Registre o primeiro dia da sua última menstruação.'};
 if(i.ph==='men'&&!i.pred){const f=C.per-i.n;return{t:`Dia ${i.n} da menstruação`,s:f>0?`Pela sua média, faltam ${f} ${f>1?'dias':'dia'}.`:'Pela sua média, deve terminar hoje.'}}
 if(i.late)return{t:`${i.late} ${i.late>1?'dias':'dia'} de atraso`,s:'Ciclos variam. Se passar muito do seu normal, procure uma ginecologista.'};
 const d=diff(now(),C.nx);return{t:d>0?`${d>1?'Faltam':'Falta'} ${d} ${d>1?'dias':'dia'}`:'Prevista para hoje',s:`Próxima menstruação entre ${range2(C)}.`};
}
let cyK='',cyM='';
function cycCard(){
 if(!P().cyOn||!P().cyHome||day!==now())return'';const C=cyc(),i=cDay(now(),C),h=resumoC(C,i);
 return`<button class="cc" data-a="go" data-v="ciclo">${anel(now(),C,92)}<span><span class="m">Meu ciclo${i?`, ${FA[i.ph][0].toLowerCase()}`:''}</span><b class="t">${esc(h.t)}</b><span class="m">${esc(h.s)}</span></span></button>`;
}
const SYB=['colica','cabeca','inchaco','cansaco','irritacao','acne'];
function V_ciclo(){
 const td=now(),k=cyK&&cyK<=td?cyK:td,C=cyc(),y=DY(k),i=cDay(k,C),i0=cDay(td,C),h=resumoC(C,i0),m=cyM||td.slice(0,7),f0=m+'-01',m0=monday(f0),n=Math.ceil((diff(m0,f0)+mEnd(m))/7)*7,G0=CY().goal,ft=G0==='engravidar',hor=G0==='hormonal';
 const chips=(a,l,on)=>`<div class="row wrap" style="gap:7px">${l.map(([v,t])=>pr(a,v,on(v),t)).join('')}</div>`,tem=v=>(y.sym||[]).includes(v),mais=SY.filter(s=>!SYB.includes(s[0]));
 const cal=Array.from({length:n},(_,j)=>{const d=add(m0,j),x=cDay(d,C),z=DY(d),fl=flw(z),o=d.slice(0,7)!==m;return`<button data-a="cyD" data-v="${d}" ${d>td?'disabled':''} class="cx ${o?'out':''} ${fl>=2?'men':fl===1?'esc':x?.ph==='men'?'pm':x?.ph==='fer'?'fer':''} ${d===td?'td':''}" aria-pressed="${d===k}" aria-label="${esc(fmt(d,{day:'numeric',month:'long'}))}${x?', '+FA[x.ph][0]+(x.pred||d>td?' prevista':''):''}"><b>${dt(d).getDate()}</b>${z.sym?.length?'<i></i>':''}</button>`}).join('');
 const sy={};for(const mm in S.m)for(const d in S.m[mm].days)for(const s of S.m[mm].days[d].sym||[])sy[s]=(sy[s]||0)+1;const top=Object.entries(sy).filter(x=>x[1]>2).sort((a,b)=>b[1]-a[1]).slice(0,4).map(([s,q])=>[SY.find(x=>x[0]===s)?.[1],q]).filter(x=>x[0]);
 const al=[];if(C.u.length>=3){if(C.len<24||C.len>38)al.push(`Seu ciclo médio é de ${C.len} dias. A faixa usual vai de 24 a 38.`);if(C.vr>9)al.push(`Seus ciclos variaram ${C.vr} dias. Até 9 é o esperado.`);if(C.per>8)al.push(`Seu sangramento dura ${C.per} dias em média. Até 8 é o esperado.`)}
 const mx=Math.max(1,...C.cs.slice(-6).map(c=>c.len)),novo=!i0||i0.n>=15;
 return ban('ciclo','Meu ciclo','Onde você está hoje e o que vem depois.')+`<section class="cd0 cyH">${anel(td,C,220)}<div><span class="m">${i0?`Hoje, ${FA[i0.ph][0].toLowerCase()}`:'Seu ciclo'}</span><h2>${esc(h.t)}</h2><p>${esc(h.s)}</p>${i0&&!i0.late?`<p class="m">${ESP[i0.ph]}</p>`:''}<div class="row wrap">${novo?`<button class="btn" data-a="cyIn">${ic('droplet')}Começou hoje</button><button class="btn o" data-a="cyP">Outra data</button>`:`<button class="btn o" data-a="cyP">${ic('droplet')}Registrar período</button>`}<button class="ib" data-a="cySet" aria-label="Preferências do ciclo" title="Preferências">${ic('sliders-horizontal')}</button></div></div></section>
 <div class="two fsx"><section class="cd0"><div class="row sp an" style="margin:0 0 8px"><button class="ib" data-a="cyMv" data-v="-1" aria-label="Mês anterior">${ic('chevron-left')}</button><h2 class="cap">${esc(fmt(f0,{month:'long',year:'numeric'}))}</h2><button class="ib" data-a="cyMv" data-v="1" aria-label="Próximo mês">${ic('chevron-right')}</button></div><div class="cal">${['S','T','Q','Q','S','S','D'].map(d=>`<span class="m">${d}</span>`).join('')}${cal}</div><div class="lg"><span><i style="background:${FA.men[1]}"></i>Menstruação</span><span><i class="pv0"></i>Prevista</span>${hor?'':`<span><i style="background:${FA.fer[1]}"></i>Janela fértil</span>`}</div></section>
 <section class="cd0 g cyl"><div class="row sp"><button class="ib" data-a="cyD" data-v="${add(k,-1)}" aria-label="Dia anterior">${ic('chevron-left')}</button><div style="text-align:center"><h2>${k===td?'Como você está hoje':esc(cap(fmt(k,{weekday:'long',day:'numeric',month:'short'}).replace('.','')))}</h2>${i&&k!==td?`<span class="m">Dia ${i.n}, ${FA[i.ph][0].toLowerCase()}</span>`:''}</div><button class="ib" data-a="cyD" data-v="${add(k,1)}" ${k===td?'disabled':''} aria-label="Próximo dia">${ic('chevron-right')}</button></div>
 <div class="g" style="gap:8px"><h3>Fluxo</h3>${chips('cyF',FL,v=>flw(y)===v)}</div><div class="g" style="gap:8px"><h3>Sintomas</h3>${chips('cyS',SY.filter(s=>SYB.includes(s[0])),tem)}<details ${mais.some(s=>tem(s[0]))?'open':''}><summary class="lk">Mais sintomas</summary><div class="gap">${chips('cyS',mais,tem)}</div></details></div>
 ${ft?`<details ${y.muc||y.bbt||y.lh?'open':''}><summary class="lk">Sinais de fertilidade</summary><div class="g gap"><div class="g" style="gap:8px"><h3>Muco cervical</h3>${chips('cyU',MU,v=>y.muc===v)}</div><div class="g" style="gap:8px"><h3>Teste de ovulação</h3>${chips('cyL',[['neg','Negativo'],['pos','Positivo']],v=>y.lh===v)}</div><label>Temperatura basal em °C<input id="bbt" inputmode="decimal" data-c="cyB" value="${y.bbt?nf(y.bbt):''}" placeholder="36,5"></label></div></details>`:''}
 <label>Anotação<textarea id="cyn" data-i="cyN" maxlength="400" style="min-height:64px" placeholder="Opcional">${esc(y.cn)}</textarea></label></section></div>
 <section class="cd0 fsx"><div class="cdH"><h2>Seu padrão</h2></div><div class="n3"><div><b>${C.len}</b><span class="m">dias de ciclo</span></div><div><b>${C.per}</b><span class="m">dias de menstruação</span></div><div><b>${C.vr}</b><span class="m">dias de variação</span></div></div>
 ${al.length?`<div class="alr"><h3>Vale conversar com uma ginecologista</h3>${al.map(a=>`<p>${a}</p>`).join('')}<p class="m">Faixas da FIGO. O app não faz diagnóstico.</p></div>`:''}
 ${C.cs.length||top.length?`<details class="gap"><summary class="lk">Ver histórico</summary><div class="two gap"><div><h3>Ciclos anteriores</h3><div class="cs0">${C.cs.slice(-6).reverse().map(c=>`<div><span class="m">${esc(fmt(c.a,{day:'numeric',month:'short'}).replace('.',''))}</span><i style="width:${c.len/mx*100}%"><u style="width:${c.per/c.len*100}%"></u></i><b>${c.len}</b></div>`).join('')||'<p class="m">Aparece no segundo ciclo.</p>'}</div></div><div><h3>O que mais se repete</h3>${top.map(([s,q])=>`<div class="ins"><span>${s}</span><b>${q} dias</b></div>`).join('')||'<p class="m gap">Marque sintomas por alguns dias.</p>'}</div></div></details>`:''}<p class="m gap">Previsões são estimativas.${hor?'':' Não servem como método contraceptivo.'}</p></section>`;
}
const cyE=fn=>{const k=cyK&&cyK<=now()?cyK:now(),d=mon(k).days[k]??={};fn(d);saveDay(k);render()};
const CYA={
cyIn(){const k=now(),o=clone(DY(k));(mon(k).days[k]??={}).flow=3;delete mon(k).days[k].cycle;saveDay(k);cyK='';cyM='';render();toast('Primeiro dia registrado',()=>{mon(k).days[k]=o;saveDay(k);render()})},
cyD(v){if(v>now())return;cyK=v;cyM=v.slice(0,7);if(view!=='ciclo')go('ciclo');else render()},cyMv(v){cyM=mAdd(cyM||now().slice(0,7),+v);render()},
cyF(v){cyE(d=>{const c=flw(d);delete d.cycle;if(c===+v)delete d.flow;else d.flow=+v})},cyS(v){cyE(d=>{const l=d.sym||[];d.sym=l.includes(v)?l.filter(x=>x!==v):[...l,v]})},cyU(v){cyE(d=>{d.muc===v?delete d.muc:d.muc=v})},cyL(v){cyE(d=>{d.lh===v?delete d.lh:d.lh=v})},
cyP(){ask('Registrar período',[['a','Primeiro dia','date',now(),'req','half'],['z','Último dia','date',now(),'req']],o=>{const n=diff(o.a,o.z);if(o.a>now()||n<0||n>14){toast('Confira as datas. Até 15 dias.');return false}const z=o.z>now()?now():o.z,ms=new Set;for(let k=o.a;k<=z;k=add(k,1)){const d=mon(k).days[k]??={};if(!flw(d))d.flow=3;ms.add(k.slice(0,7))}ms.forEach(m=>save(m));cyK='';cyM=o.a.slice(0,7);toast('Período salvo')})},
cySet(){const c=CY();ask('Preferências do ciclo',[['goal','Objetivo','sel',c.goal,GO],['len','Duração usual do ciclo, em dias','num',c.len,'','half'],['per','Dias de menstruação','num',c.per],['home','Mostrar na tela Hoje','sw',P().cyHome]],o=>{P().cy={goal:o.goal,len:Math.max(18,Math.min(60,Math.round(o.len)||28)),per:Math.max(1,Math.min(12,Math.round(o.per)||5))};P().cyHome=o.home;save();toast('Preferências salvas')})}};
const CYC={cyB(v,e){const n=num(e.value);if(e.value.trim()&&(n<34||n>40)){toast('Use um valor entre 34 e 40');return}cyE(d=>{if(n)d.bbt=n;else delete d.bbt})}};
const CYI={cyN(v,e){const k=cyK&&cyK<=now()?cyK:now();(mon(k).days[k]??={}).cn=e.value;saveDay(k)}};
function demoCyc(){
 const t=now(),L=[28,29,27,30,28],D=k=>mon(k).days[k]??={};let s=add(t,-(L.reduce((a,b)=>a+b,0)+15));[...L,28].forEach((l,c)=>{for(let j=0;j<l;j++){const k=add(s,j);if(k>t)break;const d=D(k),n=j+1;if(n<=5)d.flow=[3,4,3,2,2][j];const y=[];if(n<=2)y.push('colica');if(n===1)y.push('costas');if(n>l-5)y.push((n+c)%2?'inchaco':'irritacao');if(n>l-4&&c%2)y.push('seios');if(n===l-2)y.push('acne');if(n<=3&&c%2)y.push('cansaco');if(y.length)d.sym=y;if(c===5){d.bbt=Math.round((n<14?36.35+(n*7%5)*.03:36.68+(n*3%4)*.03)*100)/100;if(n===13)d.lh='pos';if(n>=11&&n<=14)d.muc='clara'}}s=add(s,l)});
}
