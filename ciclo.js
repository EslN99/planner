// Ciclo: registro, previsoes, calendario e historico.
'use strict';
const FL=[[1,'Escape'],[2,'Leve'],[3,'Moderado'],[4,'Intenso']],SY=[['colica','Cólica'],['cabeca','Dor de cabeça'],['inchaco','Inchaço'],['seios','Seios sensíveis'],['acne','Acne'],['cansaco','Cansaço'],['insonia','Insônia'],['ansiedade','Ansiedade'],['irritacao','Irritação'],['fome','Mais fome'],['costas','Dor nas costas'],['nausea','Náusea']],MU=[['seco','Seco'],['pegajoso','Pegajoso'],['cremoso','Cremoso'],['clara','Clara de ovo']];
const GO=[['acompanhar','Acompanhar meu ciclo'],['engravidar','Tentando engravidar'],['hormonal','Uso contraceptivo hormonal']];
const FA={men:['Menstruação','#8A6C65','Dias de sangramento. Calor local e movimento leve podem aliviar a cólica.'],fol:['Fase folicular','#E8DBD3','O corpo se prepara para ovular.'],fer:['Janela fértil','#B29389','Estimativa dos dias com maior chance de engravidar.'],lut:['Fase lútea','#D5BCAF','Vai da ovulação até a próxima menstruação. Sinais de TPM podem surgir aqui.'],res:['Entre menstruações','#E8DBD3','Com contraceptivo hormonal, o app não estima ovulação.']};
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
function cHead(C,i){
 if(!i)return['Comece pelo último período','Marque os dias para ver suas previsões.'];if(i.late)return[`${i.late} ${i.late>1?'dias':'dia'} além da previsão`,'Ciclos variam. Se demorar além do seu normal, vale investigar.'];
 const d=diff(now(),C.nx),f=FA[i.ph];return[i.ph==='men'?`Dia ${i.n} da menstruação`:f[0],i.ph==='men'?f[2]:`Menstruação prevista entre ${range2(C)}${d>0?`, em cerca de ${d} ${d>1?'dias':'dia'}`:''}.`];
}
/* Uma petala por dia do ciclo */
function ringC(k,C,o={}){
 const i=cDay(k,C),N=i?Math.max(i.L,i.n):C.len,st=i?i.st:'',R=o.paper;
 const pt=Array.from({length:N},(_,j)=>{const d=st?add(st,j):'',x=st?cDay(d,C):null,col=x?FA[x.ph][1]:R?'#E3DAD3':'var(--line)',on=d===k,fu=d>now();return`<g transform="rotate(${j*360/N})"><path ${st&&!R?`data-a="cyD" data-v="${d}" class="cp"`:''} d="M0 ${on?-86:-92}c-${(520/N).toFixed(1)} -14 -${(560/N).toFixed(1)} -${on?46:34} 0 -${on?62:46} c${(560/N).toFixed(1)} ${on?16:12} ${(520/N).toFixed(1)} ${on?48:32} 0 ${on?62:46}z" fill="${col}" ${fu?'opacity=".45"':''} ${on?`stroke="${R?'#2C2623':'var(--ink)'}" stroke-width="2"`:''}/>${x?.ov?`<circle cy="-152" r="3.4" fill="${FA.fer[1]}"/>`:''}</g>`}).join(''),ink=R?'#2C2623':'var(--ink)',mu=R?'#736963':'var(--mut)',ff=R?'Georgia,serif':'var(--tit)';
 return`<svg ${R?'xmlns="http://www.w3.org/2000/svg" width="800" height="800"':'class="rg0" role="img" aria-label="'+(i?`Dia ${i.n} do ciclo`:'Ciclo sem registros')+'"'} viewBox="-165 -165 330 330"><g>${pt}</g>${i?`<text y="-22" text-anchor="middle" font-size="15" fill="${mu}" style="font-family:${R?'Arial,sans-serif':'var(--sans)'}">Dia do ciclo</text><text y="32" text-anchor="middle" font-size="58" fill="${ink}" style="font-family:${ff}">${i.n}</text><text y="56" text-anchor="middle" font-size="14" fill="${mu}" style="font-family:${R?'Arial,sans-serif':'var(--sans)'}">de ${i.late?C.len:i.L} previstos</text>`:`<text y="6" text-anchor="middle" font-size="16" fill="${mu}" style="font-family:${R?'Arial,sans-serif':'var(--sans)'}">Sem registros</text>`}</svg>`;
}
const cycArt=()=>uri(ringC(now(),cyc(),{paper:true}));
let cyK='',cyM='';
const leg=()=>`<div class="lg">${(CY().goal==='hormonal'?['men','res']:['men','fol','fer','lut']).map(k=>`<span><i style="background:${FA[k][1]}"></i>${FA[k][0]}</span>`).join('')}</div>`;
function cycCard(){
 if(!P().cyOn||!P().cyHome||day!==now())return'';const C=cyc(),i=cDay(now(),C),h=cHead(C,i);
 return`<button class="cc" data-a="go" data-v="ciclo">${ringM(now(),C)}<span><span class="m">Ciclo</span><b class="t">${esc(h[0])}</b><span class="m">${esc(h[1])}</span></span></button>`;
}
function V_ciclo(){
 const td=now(),k=cyK&&cyK<=td?cyK:td,C=cyc(),y=DY(k),i=cDay(k,C),h=cHead(C,cDay(td,C)),m=cyM||td.slice(0,7),f0=m+'-01',m0=monday(f0),n=Math.ceil((diff(m0,f0)+mEnd(m))/7)*7,G0=CY().goal,ft=G0==='engravidar';
 const chips=(a,l,on)=>`<div class="row wrap" style="gap:7px">${l.map(([v,t])=>pr(a,v,on(v),t)).join('')}</div>`;
 const cal=Array.from({length:n},(_,j)=>{const d=add(m0,j),x=cDay(d,C),z=DY(d),fl=flw(z),o=d.slice(0,7)!==m;return`<button data-a="cyD" data-v="${d}" ${d>td?'disabled':''} class="cx ${o?'out':''} ${fl>=2?'men':fl===1?'esc':x?.ph==='men'?'pm':x?.ph==='fer'?x.ov?'ov':'fer':''} ${d===td?'td':''}" aria-pressed="${d===k}" aria-label="${esc(fmt(d,{day:'numeric',month:'long'}))}${x?', '+FA[x.ph][0]+(x.pred||d>td?' prevista':''):''}"><b>${dt(d).getDate()}</b>${z.sym?.length||z.bbt||z.lh?'<i></i>':''}</button>`}).join('');
 const sy={};for(const mm in S.m)for(const d in S.m[mm].days){const l=S.m[mm].days[d].sym;if(!l?.length)continue;const x=cDay(d,C);if(x)l.forEach(s=>{(sy[s]??={}).t=(sy[s].t||0)+1;sy[s][x.ph]=(sy[s][x.ph]||0)+1})}
 const top=Object.entries(sy).filter(x=>x[1].t>2).sort((a,b)=>b[1].t-a[1].t).slice(0,5).map(([s,o])=>{const p=Object.entries(o).filter(x=>x[0]!=='t').sort((a,b)=>b[1]-a[1])[0];return[SY.find(x=>x[0]===s)?.[1],p[0],p[1],o.t]}).filter(x=>x[0]);
 const al=[];if(C.u.length>=3){const a=C.len;if(a<24||a>38)al.push(`Seu ciclo médio é de ${a} dias. A faixa usual vai de 24 a 38.`);if(C.vr>9)al.push(`Seus ciclos variaram ${C.vr} dias. Até 9 é o esperado.`);if(C.per>8)al.push(`Seu sangramento dura ${C.per} dias em média. Até 8 é o esperado.`)}
 const st=i?i.st:'',bb=st?Array.from({length:Math.min(i.n+(k<td?Math.min(i.L-i.n,diff(k,td)):0),60)},(_,j)=>{const d=add(st,j),v=DY(d).bbt;return{v:v||null,l:String(j+1),t:fmt(d,{day:'numeric',month:'long'}),tv:v?nf(v)+' °C':''}}):[],bv=bb.filter(x=>x.v).map(x=>x.v),mxL=Math.max(1,...C.cs.slice(-6).map(c=>c.len));
 return`<header class="top"><div><h1>Ciclo</h1><p class="m">Só você vê estes registros.</p></div><div class="row wrap"><button class="btn o" data-a="cySet">${ic('sliders-horizontal')}Preferências</button><button class="btn" data-a="cyP">${ic('droplet')}Registrar período</button></div></header>
 <div class="cyg"><section class="cyr">${ringM(k,C,true)}${i?`<button class="btn o" id="rgp" data-a="rgP"></button>`:''}<h2>${esc(h[0])}</h2><p class="m">${esc(h[1])}</p>${leg()}</section>
 <section class="card g cyl"><div class="row sp"><button class="ib" data-a="cyD" data-v="${add(k,-1)}" aria-label="Dia anterior">${ic('chevron-left')}</button><div style="text-align:center"><h2>${k===td?'Hoje':esc(fmt(k,{weekday:'long',day:'numeric',month:'short'}).replace('.',''))}</h2><span class="m">${i?`Dia ${i.n}, ${FA[i.ph][0].toLowerCase()}`:'Sem previsão ainda'}</span></div><button class="ib" data-a="cyD" data-v="${add(k,1)}" ${k===td?'disabled':''} aria-label="Próximo dia">${ic('chevron-right')}</button></div>
 <div class="g" style="gap:8px"><h3>Fluxo</h3>${chips('cyF',FL,v=>flw(y)===v)}</div><div class="g" style="gap:8px"><h3>Sintomas</h3>${chips('cyS',SY,v=>(y.sym||[]).includes(v))}</div>
 <details ${ft||y.muc||y.bbt||y.lh?'open':''}><summary class="lk">Sinais de fertilidade</summary><div class="g gap"><div class="g" style="gap:8px"><h3>Muco cervical</h3>${chips('cyU',MU,v=>y.muc===v)}</div><div class="g" style="gap:8px"><h3>Teste de ovulação</h3>${chips('cyL',[['neg','Negativo'],['pos','Positivo']],v=>y.lh===v)}</div><label>Temperatura basal em °C<input id="bbt" inputmode="decimal" data-c="cyB" value="${y.bbt?nf(y.bbt):''}" placeholder="36,5"></label></div></details>
 <label>Nota do ciclo<textarea id="cyn" data-i="cyN" maxlength="400" style="min-height:64px">${esc(y.cn)}</textarea></label></section></div>
 ${faseSec()}
 ${cycMo()}
 <div class="two sec"><section><div class="row sp an"><button class="ib" data-a="cyMv" data-v="-1" aria-label="Mês anterior">${ic('chevron-left')}</button><h2 class="cap">${esc(fmt(f0,{month:'long',year:'numeric'}))}</h2><button class="ib" data-a="cyMv" data-v="1" aria-label="Próximo mês">${ic('chevron-right')}</button></div><div class="cal">${['S','T','Q','Q','S','S','D'].map(d=>`<span class="m">${d}</span>`).join('')}${cal}</div><p class="m gap">Cheio é registro. Contorno é previsão. ${G0==='hormonal'?'':'<b>Previsões são estimativas e não servem como método contraceptivo.</b>'}</p></section>
 <section><h2 class="hx">Seu padrão</h2><div class="n3"><div><b>${C.u.length?C.len:C.last?C.len:0}</b><span class="m">dias de ciclo${C.u.length?', em média':', estimativa'}</span></div><div><b>${C.per}</b><span class="m">dias de menstruação</span></div><div><b>${C.vr}</b><span class="m">dias de variação</span></div></div>
 ${C.cs.length?`<h3 class="gap">Ciclos anteriores</h3><div class="cs0">${C.cs.slice(-6).reverse().map(c=>`<div><span class="m">${esc(fmt(c.a,{day:'numeric',month:'short'}).replace('.',''))}</span><i style="width:${c.len/mxL*100}%"><u style="width:${c.per/c.len*100}%"></u></i><b>${c.len}</b></div>`).join('')}</div>`:'<p class="m gap">O histórico aparece no segundo ciclo.</p>'}
 ${al.length?`<div class="alr"><h3>Vale conversar com uma ginecologista</h3>${al.map(a=>`<p>${a}</p>`).join('')}<p class="m">Faixas da FIGO. O app não faz diagnóstico.</p></div>`:''}</section></div>
 <div class="two sec"><section><h2 class="hx">O que se repete</h2>${top.map(([s,p,a,t])=>`<div class="ins"><span>${s}<br><span class="m">Mais comum na ${FA[p][0].toLowerCase()}</span></span><b>${a} de ${t}</b></div>`).join('')||'<p class="m">Marque sintomas por alguns dias para ver padrões.</p>'}</section>
 <section><h2>Temperatura basal</h2>${bv.length>2?chart('bbt',{pts:bb,min:Math.floor((Math.min(...bv)-.1)*5)/5,max:Math.ceil((Math.max(...bv)+.1)*5)/5,ticks:[Math.floor((Math.min(...bv)-.1)*5)/5,Math.ceil((Math.max(...bv)+.1)*5)/5].map(v=>[v,nf(v)]),right:16,alt:'Temperatura basal neste ciclo'})+'<p class="m">Por dia do ciclo. Ela costuma subir depois da ovulação.</p>':'<p class="m gap">Registre três dias para ver a curva. Meça ao acordar, antes de levantar.</p>'}</section></div>`;
}
const cyE=fn=>{const k=cyK&&cyK<=now()?cyK:now(),d=mon(k).days[k]??={};fn(d);saveDay(k);render()};
const CYA={
cyD(v){if(v>now())return;RM.play=false;cyK=v;cyM=v.slice(0,7);if(view!=='ciclo')go('ciclo');else render()},cyMv(v){cyM=mAdd(cyM||now().slice(0,7),+v);render()},
cyF(v){cyE(d=>{const c=flw(d);delete d.cycle;if(c===+v)delete d.flow;else d.flow=+v})},cyS(v){cyE(d=>{const l=d.sym||[];d.sym=l.includes(v)?l.filter(x=>x!==v):[...l,v]})},cyU(v){cyE(d=>{d.muc===v?delete d.muc:d.muc=v})},cyL(v){cyE(d=>{d.lh===v?delete d.lh:d.lh=v})},
cyP(){ask('Registrar período',[['a','Primeiro dia','date',now(),'req','half'],['z','Último dia','date',now(),'req']],o=>{const n=diff(o.a,o.z);if(o.a>now()||n<0||n>14){toast('Confira as datas. Até 15 dias.');return false}const z=o.z>now()?now():o.z,ms=new Set;for(let k=o.a;k<=z;k=add(k,1)){const d=mon(k).days[k]??={};if(!flw(d))d.flow=3;ms.add(k.slice(0,7))}ms.forEach(m=>save(m));cyK='';cyM=o.a.slice(0,7);toast('Período salvo')})},
cySet(){const c=CY();ask('Preferências do ciclo',[['goal','Objetivo','sel',c.goal,GO],['len','Duração usual do ciclo, em dias','num',c.len,'','half'],['per','Dias de menstruação','num',c.per],['home','Mostrar na tela Hoje','sw',P().cyHome]],o=>{P().cy={goal:o.goal,len:Math.max(18,Math.min(60,Math.round(o.len)||28)),per:Math.max(1,Math.min(12,Math.round(o.per)||5))};P().cyHome=o.home;save();toast('Preferências salvas')})}};
const CYC={cyB(v,e){const n=num(e.value);if(e.value.trim()&&(n<34||n>40)){toast('Use um valor entre 34 e 40');return}cyE(d=>{if(n)d.bbt=n;else delete d.bbt})}};
const CYI={cyN(v,e){const k=cyK&&cyK<=now()?cyK:now();(mon(k).days[k]??={}).cn=e.value;saveDay(k)}};
function demoCyc(){
 const t=now(),L=[28,29,27,30,28],D=k=>mon(k).days[k]??={};let s=add(t,-(L.reduce((a,b)=>a+b,0)+15));[...L,28].forEach((l,c)=>{for(let j=0;j<l;j++){const k=add(s,j);if(k>t)break;const d=D(k),n=j+1;if(n<=5)d.flow=[3,4,3,2,2][j];const y=[];if(n<=2)y.push('colica');if(n===1)y.push('costas');if(n>l-5)y.push((n+c)%2?'inchaco':'irritacao');if(n>l-4&&c%2)y.push('seios');if(n===l-2)y.push('acne');if(n<=3&&c%2)y.push('cansaco');if(y.length)d.sym=y;if(c===5){d.bbt=Math.round((n<14?36.35+(n*7%5)*.03:36.68+(n*3%4)*.03)*100)/100;if(n===13)d.lh='pos';if(n>=11&&n<=14)d.muc='clara'}}s=add(s,l)});
}
