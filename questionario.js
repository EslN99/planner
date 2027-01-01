// Questionario, logica. Metodo Semear, uma area por vez: Solo, Semente, Raiz, Estacao e Cultivo.
// O conteudo fica em questionario-dados.js. Carrega depois de painel.js.
'use strict';
/* Dias de espera desde o primeiro uso. O aquecimento tem uma pergunta por dia. */
const VIR_D=7;
const VY=()=>{const t=now();return +t.slice(0,4)+(+t.slice(5,7)>=11?1:0)}; // de novembro em diante, ja olha para o ano seguinte
const VR=(w)=>{const d=VD().vir??={},y=VY();return w?d[y]??={a:{}}:d[y]||{a:{}}};
/* Primeiro dia de uso. Quem ja usava conta a partir do primeiro habito. */
function virD0(){if(demo)return add(now(),-30);if(!P().d0){P().d0=S.main.habits.map(h=>h.start).filter(Boolean).concat(now()).sort()[0];save()}return P().d0}
const virDia=()=>Math.max(1,diff(virD0(),now())+1),virOk=()=>virDia()>VIR_D;
const brl=n=>'R$ '+Math.round(n||0).toLocaleString('pt-BR');
const vCtx=r=>{const l=r.a.vida||[],c=k=>l.includes(k);c.v=!l.length;return c};
const vX=(r,k)=>r.ar?.[k]||{};
const vW=(r,k)=>(r.ar??={})[k]??={};
/* Areas dela: as que valem para a sua vida e as que ela criou */
const vAs=r=>{const c=vCtx(r);return[...VAR.filter(x=>!x[4]||x[4](c)),...(r.xa||[]).map(x=>[x.id,x.n.split(' ')[0].slice(0,10),x.n,'aviao'])]};
const vAa=(r,k)=>vAs(r).find(x=>x[0]===k)||VAR.find(x=>x[0]===k)||[k,'Área','Área','aviao'];
const vaN=(k,r=VR())=>vAa(r,k)[2],vaC=(k,r=VR())=>vAa(r,k)[1];
const vaL=k=>({fe:'vida com Deus',par:'relacionamento'})[k]||(AR[k]?vaC(k).toLowerCase():vaN(k));
const vAr=k=>AR[k]||ARX;
const vFei=r=>vAs(r).map(x=>x[0]).filter(k=>vX(r,k).ok);
const vOk=r=>!!r.fim&&vFei(r).length>0;
const vNota=(r,k)=>vX(r,k).nota??0;
/* A petala cresce com a nota e, depois, com o avanco da meta */
const vCre=(r,k)=>{const q=vNota(r,k),n=vX(r,k).ok?q+(10-q)*.4:q,m=VD().metas.find(m=>m.vi===VY()+'.'+k+'.'+vX(r,k).meta);return m?n+(10-n)*(m.ok?1:progM(m)):n};
/* Tres areas para comecar: nota mais baixa, com peso extra para o que mais estressou */
const DAR={trabalho:'trabalho',dinheiro:'dinheiro',estudo:'estudo',familia:'amor',rel:'par',saude:'corpo',casa:'casa',comparar:'mente',futuro:'mente',so:'amor'};
const vFoc=r=>{const d=(r.a.dre||[]).map(x=>DAR[x]);return vAs(r).map(([k],i)=>[k,10-vNota(r,k)+(d.includes(k)?1.5:0)-i/100]).sort((a,b)=>b[1]-a[1]).slice(0,3).map(x=>x[0])};

/* ---------- Perguntas gerais ---------- */
const F_PAL=y=>({id:'pal',k:'um',o:VW.map(x=>[x,x])}),F_OCU={id:'ocu',k:'ate',n:3,o:OCU},F_DRE={id:'dre',k:'ate',n:2,o:DRE};
const VQ1=y=>[ // aquecimento, uma por dia
{t:`Se ${y} fosse uma palavra, qual seria?`,...F_PAL(y)},
{t:`Por qual momento de ${y} você agradece a Deus?`,id:'guardar',k:'txt',p:'Pode ser simples. Um café, uma conversa, uma porta que se abriu.'},
{t:'Onde você cresceu, mesmo devagar?',id:'orgulho',k:'txt',p:'O que você sustentou, encerrou ou teve coragem de começar.'},
{t:'O que mais ocupou o seu tempo?',s:'Até 3.',...F_OCU},
{t:'O que mais te estressou?',s:'Até 2.',...F_DRE},
{t:`O que Deus te ensinou em ${y}?`,id:'aprendi',k:'txt',p:'Sobre você, sobre Ele ou sobre alguém.'},
{t:`O que você faria diferente em ${y}?`,id:'deixar',k:'txt',p:'Uma escolha, um limite, um jeito de usar o tempo.'}];
const vINI=y=>[
{t:`Se ${y-1} fosse uma palavra, qual seria?`,f:[F_PAL()]},
{t:'Antes de tudo, gratidão',s:'Poucas palavras bastam. Você pode pular.',f:[{id:'guardar',k:'txt',l:`Um momento de ${y-1} pelo qual você agradece`,p:'Um café, uma conversa, uma porta que se abriu.'},{id:'orgulho',k:'txt',l:'Onde você cresceu, mesmo devagar',p:'Algo que você sustentou, encerrou ou começou.'}]},
{t:`Para onde foi o seu ${y-1}?`,f:[{...F_OCU,l:'O que mais ocupou o seu tempo? Até 3.'},{id:'ocq',k:'um',l:'Foi como você queria?',o:[['sim','Sim'],['parte','Em parte'],['nao','Não']]}]},
{t:'O que mais pesou?',f:[{...F_DRE,l:'De onde veio o estresse? Até 2.'},{id:'deixar',k:'txt',l:'O que você faria diferente?',p:'Uma escolha, um limite, um jeito de usar o tempo.'}]},
{t:'Como é a sua vida hoje?',s:'As perguntas e metas se ajustam a isso.',f:[{id:'vida',k:'ate',n:8,l:'Marque tudo o que for verdade.',o:VID},{id:'livre',k:'um',req:1,l:'Quanto tempo livre por dia você tem para cuidar disso tudo?',o:[['15','15 min'],['30','30 min'],['60','1 hora'],['120','2 horas ou mais']]}]}];
const vFIM=(r,y)=>{const f=vFei(r).sort((a,b)=>vNota(r,a)-vNota(r,b));return[
{t:'Quando uma meta não vai para frente, o que costuma acontecer?',f:[{id:'des',k:'um',o:DES.map(d=>[d[0],d[1]])}]},
{t:`Qual virtude você quer cultivar em ${y}?`,s:'Sugestões a partir das suas áreas.',f:[{id:'palN',k:'um',o:[...new Set([...f.flatMap(k=>VPAL[k]||[]),'Fidelidade','Contentamento','Sabedoria'])].slice(0,8).map(x=>[x,x])}]},
{t:'Escreva uma carta para você',s:`Ela fica guardada e abre em dezembro de ${y}. Opcional.`,f:[{id:'carta',k:'txt',g:1,p:'O que você está pedindo a Deus? O que espera contar a si mesma no fim do ano?'}]}]};
const vTem=(r,q)=>{const v=r.a[q.id];return Array.isArray(v)?v.length>0:!!String(v??'').trim()};

/* ---------- Contas: transforma respostas em plano com numeros ---------- */
const vGs=(k,c)=>vAr(k).g.filter(g=>!g[4]||g[4](c));
const vFs=(k,c)=>vAr(k).f.filter(f=>!f[3]||f[3](c));
const vez=(q,per='semana')=>per==='mês'?`${q} ${q>1?'vezes':'vez'} por mês`:q>=7?'todos os dias':`${q} ${q>1?'vezes':'vez'} por semana`;
const vG=(r,k)=>{const x=vX(r,k),c=vCtx(r);if(x.meta==='own'){const v=cap((x.txt||'').trim())||'Minha meta';return x.tp==='P'?['own',v,'P',{v,m:4,st:['Escrever o resultado que eu quero','Fazer a primeira parte','Chegar à metade','Terminar'],rs:'dar um passo por semana nessa direção'}]:['own',v,'F',{v,h:[{fe:'fe',corpo:'corpo',mente:'mente',amor:'social',casa:'casa',dinheiro:'social',lazer:'mente',igreja:'fe',par:'social',filhos:'social'}[k]||'foco',v.slice(0,50),'livre'],min:20,d:3,rs:`cuidar disto com constância: ${v.charAt(0).toLowerCase()+v.slice(1)}`}]}return vGs(k,c).find(g=>g[0]===x.meta)};
const vRai=(r,k)=>{const x=vX(r,k),p=x.esp==='ab'&&x.pq?.[0]!=null?vAr(k).ab[x.pq[0]]:null;return p?{t:p[0],c:p[1],l:RAI[p[1]],r:RAI[p[1]].find(z=>z[0]===x.rz)}:null};
const fdt=d=>fmt(d,{day:'numeric',month:'long'});
const vBase=()=>{const y=VY()+'-01-01';return now()<y?y:now()};
/* Estacoes do ano: 0 a 3. O plano fica ancorado no dia em que ela terminou ou reviu */
const vIni=r=>{const b=VY()+'-01-01';return r.ini&&r.ini>=b?r.ini:vBase()};
const vQ=d=>Math.min(3,(+d.slice(5,7)-1)/3|0),vQf=i=>VY()+['-03-31','-06-30','-09-30','-12-31'][i],vQi=i=>VY()+['-01-01','-04-01','-07-01','-10-01'][i];
const vQr=(ini,folga=14)=>[0,1,2,3].map(vQf).filter(e=>e===vQf(3)||diff(ini,e)>=folga); // fins de estacao que ainda cabem
const MESN=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
const vQt=(t,q)=>{const m=t.match(/(?:até|em) (?:\d+º? de )?([a-zç]+)$/),i=m?MESN.indexOf(m[1]):-1;return i<0?q:i/3|0}; // estacao de um passo, pela data escrita nele
const CAM=[['aumento','Pedir aumento ou promoção',['Levantar meus resultados do último ano','Marcar a conversa','Fazer o pedido com número e motivo']],['troca','Trocar de trabalho',['Atualizar o currículo','Falar com três pessoas da área','Enviar dez candidaturas']],['extra','Ter uma renda extra',['Escolher um serviço ou produto','Vender para a primeira pessoa','Repetir por três meses']],['clientes','Ter mais clientes ou vendas',['Ver de onde vieram os últimos clientes','Fazer uma oferta por semana','Pedir indicação a cinco clientes']],['estudo','Me qualificar antes',['Escolher a formação que paga melhor','Concluir a formação','Usar o certificado em uma proposta']]];
const SIT=[['0','Ainda não comecei'],['1','Já dei o primeiro passo'],['2','Estou no meio']];
function vNum(r,k){ // numeros, com valores de partida
 const x=vX(r,k),g=vG(r,k);if(!g)return{};const c=g[3],n=x.num||{};
 if(g[2]==='F')return{hoje:n.hoje??0,meta:n.meta??c.d,min:c.min?n.min??Math.min(c.min,Math.max(5,+(r.a.livre||30))):c.mn??15,mx:c.mx||(c.per==='mês'?8:7)};
 if(g[2]==='N')return{hoje:n.hoje??0,meta:n.meta??c.d};
 if(g[2]==='P')return{sit:n.sit??'0',m:n.m??c.m??4};
 return{renda:r.a.renda||0,tem:n.tem||0,mes:n.mes||0,quer:n.quer||0,cam:n.cam||''};
}
/* Devolve {n, lv: ok|mid|no|'', tx, sug, wk, passos, hab, fin...}. ini = quando comeca */
function vPlano(r,k,ini=vIni(r)){
 const x=vX(r,k),g=vG(r,k);if(!g)return null;
 const y=VY(),fim=y+'-12-31',[gid,,tp,c]=g,q=vNum(r,k),v=typeof c.v==='function'?c.v(vCtx(r)):c.v,R=vRai(r,k),W=Math.max(1,Math.round(diff(ini,fim)/7)),M=Math.max(1,Math.round(diff(ini,fim)/30.4)),d=n=>{const z=add(ini,n);return z>fim?fim:z},p1=R?.r?.[2]||'Separar o que preciso para começar';
 const o={k,gid,tp,lv:'',tx:'',sug:null,wk:15,passos:[],k0:fim,p1,rs:x.rs?.trim()||`Com a ajuda de Deus, resolvo ${c.rs}.`,lim:x.lim&&x.lim!=='nada'?VLIM.find(z=>z[0]===x.lim)[1]:'',se:x.se?`Se ${x.se}, então ${x.en||'volto no dia seguinte'}.`:'',mom:VMOM.find(m=>m[0]===x.mom)?.[1]||''};
 if(tp==='F'){
  const per=c.per,S=Math.min(q.meta,q.hoje+(q.hoje?1:per?1:2)),mid=Math.round((S+q.meta)/2),dl=q.meta-q.hoje;
  o.wk=Math.round(S*q.min/(per?4.3:1));o.wkf=Math.round(q.meta*q.min/(per?4.3:1));
  o.n=`${v} ${vez(q.meta,per)}${c.min?`, ${q.min} min`:''}`;
  const ex=c.min?` São ${vH(q.meta*q.min)} por ${per||'semana'}.`:'';
  if(dl<=0){o.lv='ok';o.tx=`Você já faz isso. A meta é manter.${ex}`;o.passos=[p1,...vQr(ini).map(e=>`Manter ${vez(q.meta,per)} até ${fdt(e)}`)]}
  else{o.esc=[[`Semanas 1 a 4`,S],...(mid>S&&mid<q.meta?[['Semanas 5 a 8',mid]]:[]),[mid>S&&mid<q.meta?'Da semana 9 em diante':S<q.meta?'Da semana 5 em diante':'',q.meta]].filter(e=>e[0]&&(e[1]!==S||e[0]==='Semanas 1 a 4'));
   o.lv=dl<=(per?1:3)?'ok':dl<=5?'mid':'no';o.tx=(o.lv==='ok'?`Cabe.${ex}`:o.lv==='mid'?`Dá, em etapas.${ex} Comece com ${vez(S,per)} e suba aos poucos.`:`É um salto grande, de ${q.hoje} para ${q.meta}.${ex} Comece com ${vez(S,per)} e só suba depois de quatro semanas.`);
   if(o.lv==='no')o.sug=[`Usar ${vez(q.hoje+3,per)}`,{meta:q.hoje+3}];
   const sb=[[S,'Começar com',28],...(mid>S&&mid<q.meta?[[mid,'Subir para',56]]:[])].filter((z,i)=>!i||add(ini,z[2])<fim),ult=d(sb[sb.length-1][2]),qs=vQr(ini,1).filter(e=>diff(ult,e)>=14);
   o.passos=[p1,...sb.map(z=>`${z[1]} ${vez(z[0],per)}, até ${fdt(d(z[2]))}`),...qs.map((e,i)=>i||S===q.meta?`Manter ${vez(q.meta,per)} até ${fdt(e)}`:`Chegar a ${vez(q.meta,per)} e manter até ${fdt(e)}`)]}
  if(gid==='biblia'){const cp=Math.round(q.meta*W*q.min/4);o.tx+=` Nesse ritmo, são cerca de ${cp>=1189?'1.189 capítulos: a Bíblia inteira':`${cp} capítulos até dezembro${cp>=260?', mais do que o Novo Testamento inteiro, que tem 260':''}`}.`}
  if(c.h)o.hab=[c.h[0],{title:c.h[1],time:x.mom?{acordar:'manha',cafe:'manha',almoco:'tarde',tarde:'tarde',jantar:'noite',dormir:'noite'}[x.mom]||'livre':c.h[2],freq:S>=7?{t:'daily'}:{t:'week',n:S},...(c.min?{type:'num',target:q.min,unit:'min',step:5}:{type:'bool'})}];
 }else if(tp==='N'){
  const u=n=>`${n} ${c.u[n>1?1:0]}`,t=q.meta;o.n=`${v} ${u(t)} em ${y}`;
  if(c.pg){const dy=c.h[3],pg=Math.ceil(t*c.pg/(W*dy)),mn=Math.max(5,Math.ceil(pg*2/5)*5);o.wk=mn*dy;o.lv=pg<=12&&t<=q.hoje+8?'ok':pg<=25?'mid':'no';o.tx=`São cerca de ${pg} páginas por dia, ${dy} dias por semana. Uns ${mn} minutos.${q.hoje&&t>q.hoje*2?` Em ${y-1} foram ${q.hoje}.`:''}`;if(o.lv==='no')o.sug=[`Usar ${Math.max(4,q.hoje+4)} livros`,{meta:Math.max(4,q.hoje+4)}];o.hab=[c.h[0],{title:c.h[1],time:c.h[2],type:'num',target:mn,unit:'min',step:5,freq:{t:'week',n:dy}}]}
  else{o.wk=30;const s=Math.max(1,Math.round(W/t));o.lv=s>=3?'ok':s>=2?'mid':'no';o.tx=`Uma a cada ${s>1?s+' semanas':'semana'}.`;if(o.lv==='no')o.sug=['Usar 12',{meta:12}];o.hab=[c.h[0],{title:c.h[1],time:c.h[2],type:'bool',freq:{t:'week',n:c.h[3]}}]}
  let ant=0;const ms=vQr(ini,20).filter(e=>e<fim).map(e=>[Math.round(t*diff(ini,e)/diff(ini,fim)),e]).filter(([n])=>n>ant&&n<t&&(ant=n));o.passos=[p1,...ms.map(([n,e])=>`Chegar a ${u(n)} até ${fdt(e)}`),`Completar ${u(t)} até ${fdt(fim)}`];
 }else if(tp==='G'){
  const f=q.quer-q.tem,pm=f>0?Math.ceil(f/M/10)*10:0,pc=q.renda?Math.round(pm/q.renda*100):0;o.n=`${v} ${brl(q.quer)} ${c.fim}`;
  if(!q.quer)o.tx='Preencha quanto você quer juntar e eu faço a conta.';
  else if(f<=0){o.lv='ok';o.tx='Você já tem esse valor. Que tal um próximo degrau?'}
  else{o.lv=q.renda?(pc<=10||pm<=q.mes?'ok':pc<=20?'mid':'no'):pm<=q.mes*1.3?'ok':pm<=q.mes*2?'mid':q.mes?'no':'';
   o.tx=`Faltam ${brl(f)}. São ${brl(pm)} por mês${pc?`, ${pc}% do que entra`:''}.${q.mes?pm>q.mes?` Hoje você guarda ${brl(q.mes)}.`:' Você já guarda isso ou mais.':''}`;
   if(o.lv==='no'){const alvo=Math.round((q.tem+M*Math.max(q.mes*1.2,q.renda*.1))/100)*100;if(alvo>q.tem&&alvo<q.quer)o.sug=[`Usar ${brl(alvo)}, que cabe melhor`,{quer:alvo}]}}
  o.pm=pm;if(pm&&!x.rs?.trim())o.rs=gid==='viajar'?`Com a ajuda de Deus, resolvo separar ${brl(pm)} por mês e esperar a viagem sem dívida.`:`Com a ajuda de Deus, resolvo guardar ${brl(pm)} por mês, antes de gastar.`;const z=n=>brl(Math.round((q.tem+f*n)/10)*10);o.passos=f>0?[p1,`Guardar ${brl(pm)} por mês, no dia em que recebo`,...vQr(ini,20).filter(e=>e<fim).map(e=>`Chegar a ${z(diff(ini,e)/diff(ini,fim))} até ${fdt(e)}`),`Completar ${brl(q.quer)} até ${fdt(fim)}`]:[p1,'Definir o próximo valor'];if(f>0)o.fin={n:gid==='viajar'?'Viagem':'Reserva',al:q.quer,v:q.tem,k:fim};
 }else if(tp==='R'){
  const f=q.quer-q.renda,pc=q.renda?Math.round(f/q.renda*100):0,cm=CAM.find(z=>z[0]===q.cam);o.wk=60;o.n=`${v} ${brl(q.quer)} por mês`;
  if(!q.quer)o.tx='Preencha quanto você quer ganhar e eu faço a conta.';else if(f<=0){o.lv='ok';o.tx='Você já ganha isso.'}
  else{o.lv=!q.renda?'':pc<=20?'ok':pc<=50?'mid':'no';o.tx=`São ${brl(f)} a mais por mês${pc?`, ${pc}% acima de hoje`:''}.`+(o.lv==='no'?' Em um ano, isso costuma pedir uma mudança grande. Vale ter um degrau antes.':o.lv==='mid'?' Dá, com um caminho bem definido.':'');if(o.lv==='no')o.sug=[`Usar ${brl(Math.round(q.renda*1.3/100)*100)} como primeiro degrau`,{quer:Math.round(q.renda*1.3/100)*100}]}
  const s=cm?cm[2]:['Escolher o caminho para ganhar mais'];o.passos=[p1,...s.map((t,i)=>`${t}, até ${fdt(d((i+1)*(W*7*.75/s.length)|0))}`),`Chegar a ${brl(q.quer)} por mês até ${fdt(fim)}`];
 }else if(tp==='D'){
  const ms=q.mes?Math.ceil(q.tem/q.mes):0,pc=q.renda&&q.mes?Math.round(q.mes/q.renda*100):0,al=Math.min(q.tem,q.mes*M);o.n=ms>M?`Pagar ${brl(al)} das minhas dívidas`:v;
  if(!q.tem||!q.mes)o.tx='Preencha os dois valores e eu faço a conta.';else{o.lv=ms<=M?(pc&&pc>30?'mid':'ok'):ms<=24?'mid':'no';o.tx=`Você termina em cerca de ${ms} ${ms>1?'meses':'mês'}, sem contar juros${pc?`. São ${pc}% do que entra`:''}.${ms>M?` Até dezembro, dá para pagar ${brl(al)}.`:''}${o.lv==='no'?' Negociar antes muda essa conta.':''}`}
  o.passos=[p1,`Listar todas, com valor e juros, até ${fdt(d(7))}`,`Negociar a mais cara até ${fdt(d(30))}`,...(q.mes?[`Pagar ${brl(q.mes)} por mês`,...vQr(ini,40).filter(e=>e<fim&&diff(ini,e)<ms*30).map(e=>`Ter pago ${brl(Math.min(q.tem,q.mes*Math.round(diff(ini,e)/30.4)))} até ${fdt(e)}`),ms<=M?`Quitar tudo até ${fdt(d(ms*30.4|0))}`:`Ter pago ${brl(al)} até ${fdt(fim)}`]:[])];
 }else{
  const s=c.st.slice(Math.min(+q.sit,c.st.length-1)),D=Math.min(q.m*30.4,diff(ini,fim));o.wk=60;o.n=v;o.k0=d(D|0);o.lv=s.length/q.m<=1.5?'ok':s.length/q.m<=3?'mid':'no';o.tx=`${s.length} ${s.length>1?'passos':'passo'} até ${fdt(o.k0)}. `+(o.lv==='ok'?'Dá tempo de fazer com calma.':o.lv==='mid'?'É justo. Reserve uma hora por semana.':'Está apertado. Um mês a mais deixa mais leve.');if(o.lv==='no')o.sug=['Dar mais um mês',{m:q.m+1}];
  o.passos=[...(+q.sit?[]:[p1]),...s.map((t,i)=>`${t}, até ${fdt(d(D*(i+1)/s.length|0))}`)];
 }
 return o;
}
const vH=m=>m<60?m+' min':`${Math.floor(m/60)}h${m%60?String(m%60).padStart(2,'0'):''}`;
/* Ordem e folego: o que comeca agora e o que espera, conforme o tempo livre dela */
function vOrd(r){
 const cap0=+(r.a.livre||30)*6,l=vFei(r).filter(k=>vG(r,k)).map(k=>({k,s:(10-vNota(r,k))+(vX(r,k).esp==='ab'?2:0)})).sort((a,b)=>b.s-a.s),q0=vQ(vIni(r)),dep=q0<3?vQi(q0+1):'',L=[],gg=z=>r.go?.[z]||vJa(z);l.sort((a,b)=>!!gg(b.k+'.'+vX(r,b.k).meta)-!!gg(a.k+'.'+vX(r,a.k).meta));let t=0,tot=0;
 for(const{k}of l){let p=vPlano(r,k);tot+=p.wk;const ag=!dep||!L.length||!!gg(k+'.'+p.gid)||t+p.wk<=cap0;if(ag)t+=p.wk;else p=vPlano(r,k,dep);L.push({...p,ag})}
 return{L,t,tot,cap0,dep};
}
function vMetas(r){
 const l=vOrd(r).L.map(p=>({id:p.k+'.'+p.gid,n:p.n,q:p.ag?vQ(vIni(r)):vQ(vIni(r))+1,st:p.ag?[p.passos[0],...(p.lim?[`Abrir espaço: ${p.lim.toLowerCase()}`]:[]),...p.passos.slice(1)]:[`Começar em ${MESN[+vQi(vQ(vIni(r))+1).slice(5,7)-1]}`,...p.passos],k:p.k0,hab:p.ag?p.hab:null,rs:p.rs,se:p.se,fin:p.fin,p}));
 return[...l,...(r.own||[])].map(m=>({...m,...r.ed?.[m.id]}));
}
/* O que se repete entre as areas */
function vCau(r){const q={};for(const k of vFei(r)){const x=vX(r,k);if(x.esp==='ab')for(const c of new Set((x.pq||[]).map(i=>vAr(k).ab[i][1])))(q[c]??=[]).push(k)}return Object.entries(q).sort((a,b)=>b[1].length-a[1].length)}
function vAju(r){const q={};for(const k of vFei(r))for(const a of vX(r,k).aj||[])(q[a]??=[]).push(k);return Object.entries(q).sort((a,b)=>b[1].length-a[1].length)}

/* ---------- Flor: cada petala e uma area ---------- */
const vPet=n=>(.16+.84*n/10).toFixed(3);
const flor=(r,c='',so)=>{const A=vAs(r),N=A.length,P=360/N,w=Math.min(1,9.4/N).toFixed(2);return`<svg class="flo ${c}" width="320" height="300" viewBox="0 0 320 300" role="img" aria-label="${A.map(x=>`${esc(x[1])} ${vNota(r,x[0])/2} de 5`).join(', ')}">${[1,.57].map(s=>`<circle cx="160" cy="150" r="${(104*s).toFixed(0)}" class="fl0"/>`).join('')}${A.map((x,i)=>[x[0],i]).sort((a,b)=>!!vX(r,a[0]).ok-!!vX(r,b[0]).ok).map(([k,i])=>`<g transform="translate(160 150) rotate(${(i*P).toFixed(1)}) scale(${w} 1)"><path data-p="${k}" class="pet ${vX(r,k).ok?'on':''} ${so===k?'nov':''}" style="transform:scale(${vPet(vCre(r,k))});animation-delay:${so?0:i*60}ms" d="M0 0C-31-26-33-82 0-104 33-82 31-26 0 0z"/></g>`).join('')}<circle cx="160" cy="150" r="7" class="fl1"/>${A.map(([k,n],i)=>{const t=i*P*Math.PI/180,sn=Math.sin(t),cs=Math.cos(t);return`<text x="${(160+sn*112).toFixed(0)}" y="${(150-cs*(cs<0?119:113)+(cs>.9?0:5)).toFixed(0)}" text-anchor="${Math.abs(sn)<.2?'middle':sn>0?'start':'end'}">${esc(n)}</text>`}).join('')}</svg>`};
/* Flor na aba Metas: acompanha o ano */
const florM=()=>{const r=VR();return vOk(r)&&VD().metas.some(m=>String(m.vi||'').startsWith(VY()+'.'))?`<section class="cd0 vfm">${flor(r,'blo')}<div><h2>Sua flor de ${VY()}</h2><p>Cada passo que você marca faz a pétala daquela área crescer.</p><button class="lk" data-a="goM" data-v="questionario">Ver meu plano</button></div></section>`:''};

/* ---------- Pecas ---------- */
const opc=(s,id,v,o,q)=>`<div class="vo ${o.some(x=>x[1].length>26)?'lg':''}">${o.map(([k,n])=>pr('vrO',s+'|'+id+'|'+k,Array.isArray(v)?v.includes(k)||v.includes(+k):v===k||(v!=null&&String(v)===String(k)),`<span>${esc(n)}</span>`,'')).join('')}</div>`;
const fld=(s,v,q)=>`<div class="vf">${q.l?`<p class="vl">${q.l}</p>`:''}${q.k==='txt'?`<textarea id="vt_${q.id}" data-i="vrT" data-v="${s}|${q.id}" maxlength="${q.g?4000:600}" class="${q.g?'vg':q.l?'vp0':''}" placeholder="${q.p||''}" aria-label="${esc(q.l||q.id)}">${esc(v)}</textarea>`:opc(s,q.id,v,q.o)}</div>`;
const step=(k,c,l,v,u='')=>`<div class="vq0"><span>${l}</span><div><button class="ib bd" data-a="vrQ" data-v="${k}|${c}" data-n="-1" aria-label="Diminuir">${ic('minus')}</button><b>${v}</b><button class="ib bd" data-a="vrQ" data-v="${k}|${c}" data-n="1" aria-label="Aumentar">${ic('plus')}</button></div>${u?`<small>${u}</small>`:''}</div>`;
const din=(k,c,l,v)=>`<label class="vdn"><span>${l}</span><div><em>R$</em><input id="vd_${c}" inputmode="numeric" autocomplete="off" data-i="vrD" data-v="${k}|${c}" value="${v?Math.round(v).toLocaleString('pt-BR'):''}" placeholder="0"></div></label>`;
const LV={ok:['Realista','check'],mid:['Pede esforço','flame'],no:['Alta demais','triangle-alert']};
const vSelo=l=>l?`<b class="vlv ${l}">${LV[l][0]}</b>`:'';
const vVer=(r,k)=>{const p=vPlano(r,k);return p?`<h2>${esc(p.n)}</h2>${vSelo(p.lv)}<p>${p.tx}</p>${p.esc?.length>1?`<ol class="ves">${p.esc.map(([t,q])=>`<li style="--q:${Math.round(q/vNum(r,k).meta*100)}%"><i></i><b>${vez(q,vG(r,k)[3].per)}</b><span>${t}</span></li>`).join('')}</ol>`:''}${p.sug?`<button class="btn o" data-a="vrU" data-v="${k}">${esc(p.sug[0])}</button>`:''}`:''};
const vPe=(voltar,cont)=>`<div class="row vb"><button class="btn o" data-a="vrB">${voltar}</button><button class="btn" data-a="vrG">${cont}</button></div>`;

/* ---------- Telas ---------- */
let vP=null; // onde ela esta: {v:'ini'|'hub'|'area'|'fim',i,k}
function vEspera(r){
 const d=virDia(),y=VY(),q=VQ1(y-1),f=q.slice(0,d).filter(x=>!vTem(r,x)),i=r.w!=null&&r.w<d?r.w:Math.max(0,f.length?q.indexOf(f[f.length-1]):d-1),x=q[i],ab=fmt(add(virD0(),VIR_D),{day:'numeric',month:'long'}),ft=VIR_D+1-d;
 return ban('questionario',VNOME,`Abre em ${ab}. ${ft===1?'Falta 1 dia':`Faltam ${ft} dias`}.`)+`<div class="vw"><section class="cd0 vq"><p class="vkh">Aquecimento, dia ${i+1} de ${VIR_D}</p><h2>${x.t}</h2>${x.s?`<p class="m">${x.s}</p>`:''}${fld('g',r.a[x.id],x)}<p class="m">Salvo enquanto você responde. Já conta para o seu questionário.</p></section>
 <div class="vd" role="group" aria-label="Dias do aquecimento">${q.map((z,j)=>`<button data-a="vrW" data-v="${j}" ${j>=d?'disabled':''} aria-current="${j===i}" aria-label="Dia ${j+1}${vTem(r,z)?', respondido':''}">${vTem(r,z)?ic('check'):j+1}</button>`).join('')}</div>
 <section class="vl0"><h2 class="hx">O que vem em ${ab}</h2><ul>${[['A flor da sua vida','Cada área é uma pétala. Você vê onde está e cuida de uma por vez.'],['Metas com números reais','Quanto você faz hoje, quanto quer e se cabe na rotina e no bolso.'],['O que se repete','A causa que aparece em várias áreas e por onde começar.'],['Seu ano em quatro estações','O que fazer esta semana e o ano inteiro, de três em três meses.']].map(([a,b])=>`<li><b>${a}</b><span class="m">${b}</span></li>`).join('')}</ul></section></div>`;
}
const vEst=()=>`<details class="vme"><summary>De onde vem este método</summary><p>O ${VMET} parte da parábola do semeador, em Mateus 13. O caminho é nosso. As técnicas vêm de pesquisas sobre metas e de autores cristãos que pensaram a vida com ordem diante de Deus.</p><h3>Autores cristãos</h3><ul>${VINS.map(e=>`<li><b>${e[0]}</b><p>${e[1]}</p><a href="${e[2]}" target="_blank" rel="noopener">Conhecer</a></li>`).join('')}</ul><h3>Pesquisas</h3><ul>${EST.map(e=>`<li><b>${e[0]}</b><p>${e[1]}</p><a href="${e[3]}" target="_blank" rel="noopener">${e[2]}</a></li>`).join('')}</ul><p class="m">Os autores e pesquisadores citados não participaram deste planner.</p></details>`;
const vComeu=r=>!!(r.vp||r.g0);
function vIntro(r){
 const y=VY(),c=vComeu(r);return ban('questionario',VNOME,'')+`<div class="vw"><section class="cd0 vq vst0">${vEmb()}<h1>${c?'Continue de onde parou':`Vamos planejar o seu ${y}?`}</h1><p>${c?'Suas respostas estão guardadas.':`Você responde perguntas rápidas sobre ${y-1}. No final, recebe suas metas e o seu ${y} inteiro planejado, uma estação por vez.`}</p><button class="btn" data-a="${c?'vrC':'vrI'}">${c?'Continuar':'Responder o questionário'}</button><p class="m">${c?'':'Cerca de 10 minutos. Dá para parar e voltar.'}${demo?' Aqui é o exemplo. As respostas somem ao fechar.':''}</p></section>${vCartas()}</div>`;
}
/* Flor sem nomes, so enfeite */
const vEmb=()=>`<svg class="vem" width="120" height="120" viewBox="-60 -60 120 120" aria-hidden="true">${[...Array(10)].map((_,i)=>`<path class="pet on" transform="rotate(${i*36}) scale(.5)" d="M0 0C-31-26-33-82 0-104 33-82 31-26 0 0z"/>`).join('')}<circle r="5" class="fl1"/></svg>`;
/* Progresso do questionario inteiro: 5 gerais, 1 de notas, 3 areas de 5 e 3 finais */
function vPos(r){
 const{v,i,k}=vP,fo=r.foco||[],a=fo.indexOf(k);if(v==='ini')return[i+1,24];if(v==='not')return[6,24];if(v==='fim')return[22+i,24];
 return !r.fim&&a>=0?[6+a*5+Math.min(i,4)+1,24]:[Math.min(i,4)+1,5]}
const vBar=(r,t)=>{const[p,n]=vPos(r);return`<div class="vtp"><p class="vkh">${t}</p><span class="m">${p} de ${n}</span></div><div class="vpg" role="progressbar" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="${n}" aria-label="Progresso"><i style="width:${p/n*100}%"></i></div>`};
/* Telas gerais, antes e depois das areas */
function vGer(r){
 const ini=vP.v==='ini',q=ini?vINI(VY()):vFIM(r,VY()),i=Math.min(vP.i,q.length-1),x=q[i];
 return`<div class="vw vp">${vBar(r,ini?'Seu '+(VY()-1):'Para fechar')}
 <section class="vq" data-q="${x.f[0].id}"><h1>${x.t}</h1>${x.s?`<p class="m">${x.s}</p>`:''}${x.f.map(f=>fld('g',r.a[f.id],f)).join('')}</section>${vPe(i||!ini?'Voltar':'Sair',i===q.length-1?ini?'Continuar':'Ver meu resultado':'Continuar')}</div>`;
}
/* Nota de cada area. A flor responde na hora */
const vSl=(r,k,n)=>{const v=vX(r,k).nota;return`<div class="vnl"><span>${esc(n)}</span><div role="group" aria-label="${esc(n)}, de 1 a 5">${[1,2,3,4,5].map(q=>`<button data-a="vrN" data-v="${k}" data-n="${q}" aria-pressed="${v===q*2}">${q}</button>`).join('')}</div></div>`};
function vNot(r){
 return`<div class="vw vp">${vBar(r,'Sua vida hoje')}<section class="vq" data-q="notas"><h1>Que nota você dá para cada área hoje?</h1><p class="m">1 é muito difícil. 5 é muito bem.</p><div class="vns">${vAs(r).map(([k,,n])=>vSl(r,k,n)).join('')}<button class="lk" data-a="vrX">${ic('plus')}Falta uma área? Criar a minha</button></div></section>${vPe('Voltar','Continuar')}</div>`;
}
/* Mapa das areas */
function vHub(r){
 const f=vFei(r),n=f.length,A=vAs(r),fo=vFoc(r),c=([k,,nm,ft])=>{const x=vX(r,k),p=x.ok&&vPlano(r,k);return`<button data-a="vrA0" data-v="${k}" class="${x.ok?'on':''}"><img src="fotos/${ft}.webp" alt="" loading="lazy"><span><b>${esc(nm)}</b><small>${p?esc(p.n):x.esp?'Continuar':x.nota?`Nota ${x.nota/2} de 5`:''}</small></span>${x.ok?`<i>${ic('check')}</i>`:''}</button>`},de=A.filter(x=>fo.includes(x[0])||vX(r,x[0]).ok||vX(r,x[0]).esp),re=A.filter(x=>!de.includes(x));
 return ban('questionario','Suas áreas',r.fim?'Escolha mais uma para cuidar.':'Toque na área que você quer responder agora.')+`<div class="vhb"><aside><div class="cd0">${flor(r,'blo')}<p class="m">Cada pétala é uma área. Ela fica rosa quando você responde.</p><button class="lk" data-a="vrN0">${ic('sliders-horizontal')}Mudar as notas</button></div></aside><div class="g"><section><div class="hx"><h2>${n?'Suas áreas':'Por onde começar'}</h2></div><div class="vma">${de.map(c).join('')}</div></section>${re.length?`<section><div class="hx"><h2>Outras áreas</h2></div><div class="vma mi0">${re.map(c).join('')}</div></section>`:''}<button class="lk" data-a="vrX">${ic('plus')}Criar a minha área</button></div></div>
 <div class="vcta">${r.fim?'<button class="btn" data-a="vrF">Ver meu plano</button>':''}</div><div class="row wrap"><button class="lk" data-a="vrI">${ic('rotate-ccw')}Responder do começo</button></div>`;
}
/* Uma area, cinco passos */
function vArea(r){
 const{k,i}=vP,x=vX(r,k),c=vCtx(r),y=VY(),A=vAr(k),nm=vaN(k),ft=vAa(r,k)[3],g=vG(r,k),q=g?vNum(r,k):{},R=vRai(r,k);let b='';
 if(i===0)b=`<h1>${esc(nm)}: como foi em ${y-1}?</h1><div class="vft">${vFs(k,c).map(([id,n,o])=>`<div><p class="vl">${n}</p><div class="vsg" role="group" aria-label="${n}">${o.map((t,j)=>pr('vrO',`${k}|f.${id}|${j}`,x.f?.[id]===j,t,'')).join('')}</div></div>`).join('')}</div>
 <div class="vf"><p class="vl">Foi como você esperava?</p>${opc(k,'esp',x.esp,[['ab','Ficou abaixo'],['de','Como eu esperava'],['ac','Foi melhor']])}</div>${k[0]==='x'&&!AR[k]?`<button class="lk" data-a="vrX" data-v="${k}">${ic('pencil')}Mudar nome ou excluir</button>`:''}`;
 if(i===2)b=x.esp==='ab'?`<h1>O que mais te impediu em ${y-1}?</h1><p class="m">Até 2. Comece pelo principal.</p>${opc(k,'pq',x.pq||[],A.ab.map((a,j)=>[j,a[0]]))}${R?`<div class="vf vrz"><div><p class="m">${R.t}</p><p class="vl">O que está por trás?</p></div>${opc(k,'rz',x.rz,R.l.map(z=>[z[0],z[1]]))}</div>`:''}${fld(k,x.dif,{id:'dif',k:'txt',l:'O que você teria feito diferente?',p:'Opcional. Uma frase basta.'})}`
  :`<h1>O que ajudou?</h1><p class="m">Até 3. Vamos usar isso nas outras áreas.</p>${opc(k,'aj',x.aj||[],AJU)}${fld(k,x.dif,{id:'dif',k:'txt',l:'O que ainda pode melhorar?',p:'Opcional. Uma frase basta.'})}`;
 if(i===1)b=`<h1>O que você quer em ${y}?</h1><p class="m">Uma meta por área. O resto pode vir depois.</p>${opc(k,'meta',x.meta,[...vGs(k,c).map(z=>[z[0],z[1]]),['own','Outra meta']])}${x.meta==='own'?`<div class="vf"><input id="vx_txt" data-i="vrT" data-v="${k}|txt" maxlength="90" value="${esc(x.txt)}" placeholder="Escreva a sua meta" aria-label="Sua meta">${opc(k,'tp',x.tp||'F',[['F','É algo que se repete'],['P','É algo que termina']])}</div>`:''}<div class="vf"><p class="vl">O que isso muda na sua vida?</p>${opc(k,'gan',x.gan,A.gn.map((t,j)=>[j,t]))}</div>`;
 if(i===3&&g){const[,,tp,z]=g,pm=z.per==='mês'?'por mês':'por semana';
  b=`<h1>Quanto cabe na sua vida?</h1>${['F','N'].includes(tp)?'<p class="m">Deixei uma sugestão. Ajuste para a sua realidade.</p>':''}${tp==='F'?`<div class="vqs">${step(k,'hoje','Hoje você faz',q.hoje,q.hoje===1?'vez '+pm:'vezes '+pm)}${step(k,'meta','Você quer fazer',q.meta,q.meta===1?'vez '+pm:'vezes '+pm)}</div>${z.min?`<div class="vf"><p class="vl">Quanto tempo de cada vez?</p>${opc(k,'n.min',q.min,[5,10,15,20,30,45,60].map(m=>[m,m+' min']))}</div>`:''}`
  :tp==='N'?`<div class="vqs">${step(k,'hoje',`Em ${y-1}, foram`,q.hoje,z.u[1].split(' ')[0])}${step(k,'meta',`Em ${y}, você quer`,q.meta,z.u[1].split(' ')[0])}</div>`
  :tp==='G'?`<div class="vds">${din(k,'renda','Quanto entra por mês',q.renda)}${din(k,'mes','Quanto você guarda por mês hoje',q.mes)}${din(k,'tem',g[0]==='viajar'?'Quanto já tem para a viagem':'Quanto você já tem guardado',q.tem)}${din(k,'quer',g[0]==='viajar'?'Quanto a viagem custa':`Quanto quer ter até dezembro`,q.quer)}</div>`
  :tp==='R'?`<div class="vds">${din(k,'renda','Quanto você ganha por mês hoje',q.renda)}${din(k,'quer',`Quanto quer ganhar até dezembro`,q.quer)}</div><div class="vf"><p class="vl">Qual é o caminho mais provável?</p>${opc(k,'n.cam',q.cam,CAM.map(m=>[m[0],m[1]]))}</div>`
  :tp==='D'?`<div class="vds">${din(k,'tem','Quanto você deve no total',q.tem)}${din(k,'mes','Quanto consegue pagar por mês',q.mes)}${din(k,'renda','Quanto entra por mês',q.renda)}</div>`
  :`<div class="vf"><p class="vl">Em que ponto você está?</p>${opc(k,'n.sit',q.sit,SIT)}</div><div class="vf"><p class="vl">Em quanto tempo quer terminar?</p>${opc(k,'n.m',q.m,[[1,'1 mês'],[2,'2 meses'],[3,'3 meses'],[4,'4 meses'],[6,'6 meses'],[12,'Até dezembro']])}</div>`}${['G','R','D'].includes(tp)?'<p class="m">Os valores ficam só no seu planner.</p>':''}<section class="cd0 vvr" id="vrv" aria-live="polite">${vVer(r,k)}</section>${['F','N','P'].includes(tp)?`<div class="vf"><p class="vl">Que espaço você vai abrir para isso?</p>${opc(k,'lim',x.lim,VLIM)}</div>`:''}`}
 if(i===4&&g){const se=[...(R?.r?[[R.r[3],R.r[4]]]:[]),...SEG].filter((z,j,l)=>l.findIndex(w=>w[0]===z[0])===j),en=[...new Set([...(se.filter(z=>z[0]===x.se).map(z=>z[1])),...se.map(z=>z[1])])].slice(0,4);
  b=`<h1>Quando você vai fazer?</h1><div class="vf"><p class="vl">Qual é o melhor momento?</p>${opc(k,'mom',x.mom,VMOM)}</div><div class="vf"><p class="vl">E se algo atrapalhar? Se…</p>${opc(k,'se',x.se,se.map(z=>[z[0],z[0]]))}</div><div class="vf"><p class="vl">Então…</p>${opc(k,'en',x.en,en.map(z=>[z,z]))}</div>${x.se?`<p class="vrs vsx">Se ${esc(x.se)}, então ${esc(x.en)}.</p>`:''}`}
 if(i===5){const p=vPlano(r,k);
  const fo2=r.foco||[],nx=r.fim?null:fo2.find(z=>!vX(r,z).ok),a=fo2.indexOf(k);
  return`<div class="vw vp">${vBar(r,`${esc(nm)}`)}<section class="cd0 vq vpr">${flor(r,'',k)}<h1>${esc(nm)}: pronto</h1><p>Sua meta: ${esc(p.n.charAt(0).toLowerCase()+p.n.slice(1))}.</p><p class="m">${nx?`Agora, ${vaL(nx)}.`:r.fim?'Ela já entrou no seu plano.':'Faltam só três perguntas.'}</p></section>${vPe('Voltar',nx?'Próxima área':r.fim?'Ver meu plano':'Continuar')}</div>`}
 const n3=(r.foco||[]).indexOf(k);
 return`<div class="vw vp">${vBar(r,`${esc(nm)}${!r.fim&&n3>=0?`<span class="m">, área ${n3+1} de ${r.foco.length}</span>`:''}`)}<section class="vq" data-q="${k}.${i}">${b}${i===0&&!r.fim?`<button class="lk" data-a="vrH0">Prefiro responder outra área</button>`:''}</section>${vPe('Voltar','Continuar')}</div>`;
}
const vJa=id=>VD().metas.some(m=>m.vi===VY()+'.'+id);
const vSel=r=>vMetas(r).filter(m=>(r.sel||[]).includes(m.id)&&!vJa(m.id));
const vCta=r=>{const n=vSel(r).length;return`<button class="btn" data-a="vrM" ${n?'':'disabled'}>${n?`Levar ${n} ${n>1?'metas':'meta'} para o planner`:'Marque suas metas'}</button>`};
function vCartas(){return Object.entries(VD().vir||{}).filter(([y,r])=>r.fim&&r.a.carta?.trim()).map(([y,r])=>{const ab=y+'-12-01',ok=now()>=ab;return`<section class="cd0 vc ${ok?'':'fe'}">${ok?`<h2>Sua carta de ${esc(fmt(r.fim,{month:'long',year:'numeric'}))}</h2><p class="vct">${esc(r.a.carta)}</p>`:`${ic('mail')}<div><h2>Sua carta está guardada</h2><p class="m">Abre em 1 de dezembro de ${y}.</p></div>`}</section>`}).join('')}
/* Ano em quatro estacoes. Meta que ja foi para o planner mostra os passos de la */
function vAno(r){
 const y=VY(),hj=vQ(vBase()),q0=Math.min(r.q0??vQ(vIni(r)),hj),by=[[],[],[],[]];
 for(const m of vMetas(r)){const re=VD().metas.find(z=>z.vi===y+'.'+m.id),q=m.q??hj,l=re?re.st.map(z=>[z.t,z.d||!!re.ok]):m.st.map(t=>[t,0]),nm=m.p?vaC(m.p.k):'Sua meta';let at=q;for(const[t,d]of l){at=Math.max(re?0:q,vQt(t,at));by[at].push({id:m.id,nm,t,d})}}
 const li=l=>{let u='';return`<ul>${l.map(z=>{const c=u===z.id?'':`<span class="m">${esc(z.nm)}</span>`;u=z.id;return`<li class="${z.d?'ok':''}">${c}${esc(z.t)}</li>`}).join('')}</ul>`};
 const at=by.slice(0,hj+1).flat().filter(z=>!z.d),vi={},sm=[],rs=[];for(const z of at){const n=vi[z.id]=(vi[z.id]||0)+1;(n===1||(n===2&&z.t.startsWith('Abrir espaço'))?sm:rs).push(z)}
 const fd=fdt(vQf(hj)),E=ESTQ[hj];
 return`<section class="v4e"><div class="hx"><h2>Seu ${y} em quatro estações</h2><p class="m">Você foca em uma por vez. A cada três meses, revê e ajusta.</p></div>
 <article class="cd0 v4a"><div><span class="vkr">Agora, ${E[1].toLowerCase()}</span><h3>${E[0]}</h3><p>${E[2]}</p></div>${at.length?`<div class="v2"><div><h4>Esta semana</h4>${li(sm)}</div>${rs.length?`<div><h4>Até ${fd}</h4>${li(rs)}</div>`:''}</div>`:'<p class="m">Tudo desta estação está feito.</p>'}</article>
 <div class="v3">${[0,1,2,3].filter(i=>i>=q0&&i!==hj).map(i=>`<article class="${i<hj?'v4p':''}"><span class="m">${ESTQ[i][1]}</span><h3>${ESTQ[i][0]}</h3><p>${ESTQ[i][2]}</p>${i<hj?'<p class="m">Estação concluída.</p>':by[i].length?li(by[i]):'<p class="m">Você define na revisão.</p>'}</article>`).join('')}</div></section>`;
}
/* Revisao de cada estacao */
const vLig=r=>VD().metas.filter(m=>String(m.vi||'').startsWith(VY()+'.')&&!m.ok);
const vTri=r=>{if(!vOk(r)||now()<VY()+'-01-01'||!vLig(r).length)return false;const h=vQ(now());return h>(r.q??vQ(r.ini||(r.fim<VY()+'-01-01'?VY()+'-01-01':r.fim)))};
const vNov=r=>vMetas(r).filter(m=>m.p&&!vJa(m.id));
const TRI=[['bem','Está indo bem'],['leve','Está pesada'],['zero','Parei'],['ok','Já concluí']];
function vRev(r){
 const E=ESTQ[vQ(now())],w=r.rvw||{},n=vNov(r);
 return`<div class="vw vp"><section class="vq" data-q="rev"><p class="vkh">Nova estação: ${E[0]}</p><h1>Como está cada meta?</h1><p class="m">Eu ajusto o plano pela sua resposta.</p>${vLig(r).map(m=>`<div class="vf"><p class="vl">${esc(m.n)}</p><p class="m">${Math.round(progM(m)*100)}% dos passos feitos</p><div class="vo">${TRI.map(([k,t])=>pr('vrR',m.id+'|'+k,w[m.id]===k,`<span>${t}</span>`,'')).join('')}</div></div>`).join('')}${n.length?`<div class="vf"><p class="vl">Quer começar alguma agora?</p><div class="vo lg">${n.map(m=>pr('vrR','n.'+m.id+'|1',!!w['n.'+m.id],`<span>${esc(m.n)}</span>`,'')).join('')}</div></div>`:''}</section>${vPe('Depois','Ajustar meu plano')}</div>`;
}
/* Aplica a resposta: refaz os passos que faltam, mantem os feitos */
function vRevF(r){
 const w=r.rvw||{},y=VY(),l=vLig(r);if(l.some(m=>!w[m.id])){toast('Responda todas as metas');return false}
 const mt=G('financas').mt||[];r.q=vQ(now());r.ini=now();
 for(const m of l){const a=w[m.id],[,k,g]=m.vi.split('.');if(a==='ok'){m.ok=now();continue}if(a==='bem')for(const z of m.st||[])if(vQt(z.t,9)<r.q)z.d=true;if(k==='o'||vX(r,k).meta!==g)continue;if(a==='bem'){const p=vPlano(r,k),h=p?.tp==='F'&&p.hab&&live().find(x=>norm(x.title)===norm(p.hab[1].title)),q=h&&vNum(r,k).meta;if(h)h.freq=q>=7?{t:'daily'}:{t:'week',n:q};continue}
  const G0=vG(r,k);if(!G0)continue;const tp=G0[2],q=vNum(r,k),n=(vW(r,k).num??={}),va=vPlano(r,k),fi=va.fin&&mt.find(x=>norm(x.n)===norm(va.fin.n)),ce=x=>Math.round(x/100)*100||100;
  if(tp==='F'){if(a==='leve')n.meta=Math.max(1,Math.ceil(q.meta*.6));n.hoje=a==='zero'?0:Math.min(q.hoje||1,n.meta??q.meta)}
  else if(tp==='N'&&a==='leve')n.meta=Math.max(1,Math.ceil(q.meta*.7));
  else if(tp==='G'){if(fi)n.tem=fi.v||0;if(a==='leve')n.quer=Math.max(ce(n.tem??q.tem)+100,ce(q.quer*.75))}
  else if(tp==='D'&&a==='leve')n.mes=Math.max(10,Math.round(q.mes*.07)*10);
  else if(tp==='R'&&a==='leve')n.quer=Math.max(ce(q.renda)+100,ce(q.renda+(q.quer-q.renda)*.6));
  else if(tp==='P'){n.m=12;if(!['0','1'].includes(q.sit))n.sit='1'}
  const p=vPlano(r,k);if(!p)continue;const fe=m.st.filter(z=>z.d),ft=new Set(fe.map(z=>z.t));if(r.ed)delete r.ed[k+'.'+g];m.n=p.n;m.k=p.k0;m.rs=p.rs;m.st=[...fe,...p.passos.filter(t=>!ft.has(t)&&!(tp==='P'&&fe.some(z=>z.t.split(', até')[0]===t.split(', até')[0]))).map(t=>({t,d:false}))];
  if(fi&&p.fin)fi.al=p.fin.al;const h=p.hab&&live().find(x=>norm(x.title)===norm(p.hab[1].title));if(h){h.freq=p.hab[1].freq;if(p.hab[1].target)h.target=p.hab[1].target}}
 const nv=Object.keys(w).filter(z=>z.startsWith('n.')&&w[z]).map(z=>z.slice(2));r.sel=(r.sel||[]).filter(z=>vJa(z)||String(z).startsWith('o.'));for(const z of nv){(r.go??={})[z]=1;r.sel.push(z)}
 delete r.rvw;if(nv.length)vLeva(r,nv);save('vida');save();save('financas');vP=null;toast('Plano ajustado para a nova estação');return true}
/* Resultado */
function vRes(r){
 const y=VY(),a=r.a,O=vOrd(r),C=vCau(r),J=vAju(r),f=vFei(r).sort((p,q)=>vNota(r,p)-vNota(r,q)),M=vMetas(r),s=r.sel||[],d=DES.find(x=>x[0]===a.des),pw=a.palN,ag=O.L.filter(p=>p.ag),dp=O.L.filter(p=>!p.ag),c1=C[0],nm=(l,o)=>(l||[]).map(k=>o.find(x=>x[0]===k)?.[1].toLowerCase()).filter(Boolean).join(', ').replace(/, ([^,]*)$/,' e $1');
 const FC=(k)=>vFs(k,vCtx(r)).filter(z=>vX(r,k).f?.[z[0]]!=null).sort((p,q)=>vX(r,k).f[p[0]]-vX(r,k).f[q[0]]);
 return ban('questionario',VNOME,`Seu retrato de ${y-1} e o plano de ${y}.`)+`<div class="vr">${vTri(r)?virH():''}
 <section class="cd0 vrt"><div>${flor(r,'blo')}</div><div class="g"><h2 class="vbg">${a.pal?`Seu ano de <em>${esc(a.pal.toLowerCase())}</em>`:`Seu ${y-1}`}</h2>${a.ocu?.length?`<p>Seu tempo foi para ${nm(a.ocu,OCU)}${a.ocq==='nao'?', e não era o que você queria':a.ocq==='parte'?', em parte como você queria':''}.${a.dre?.length?` O que mais pesou: ${nm(a.dre,DRE)}.`:''}</p>`:''}${a.orgulho?.trim()?`<blockquote>${esc(a.orgulho.trim())}<cite>Onde você cresceu</cite></blockquote>`:''}${a.guardar?.trim()?`<blockquote>${esc(a.guardar.trim())}<cite>Sua gratidão</cite></blockquote>`:''}</div></section>
 ${M.some(m=>m.rs)?`<section class="vrr"><div class="hx"><h2>Suas resoluções</h2><p class="m">Ajuste com as suas palavras. Elas voltam toda semana, na Revisão.</p></div>${M.filter(m=>m.p).map(m=>`<label><span class="m">${vaN(m.p.k)}</span><textarea data-i="vrT" data-v="${m.p.k}|rs" maxlength="300" rows="2">${esc(m.rs)}</textarea></label>`).join('')}</section>`:''}
 <section><div class="hx"><h2>Sua realidade hoje</h2><p class="m">O que foi, o porquê e o que está por trás.</p></div><div class="vrl">${f.map(k=>{const x=vX(r,k),R=vRai(r,k),F=FC(k);return`<article><div class="vrn"><b>${vNota(r,k)/2}<small>de 5</small></b><div><h3>${vaN(k)}</h3><span class="m">${{ab:'Abaixo do esperado',de:'Dentro do esperado',ac:'Além do esperado'}[x.esp]}</span></div></div><div>${F.length?`<p><span class="m">Ponto mais frágil</span>${F[0][1]}: ${F[0][2][x.f[F[0][0]]].toLowerCase()}</p>`:''}</div><div>${R?`<p><span class="m">Por quê</span>${R.t}${R.r?`. ${R.r[1]}.`:''}</p>`:x.aj?.length?`<p><span class="m">O que ajudou</span>${x.aj.map(j=>AJU.find(z=>z[0]===j)[1]).join(', ')}</p>`:''}</div>${x.dif?.trim()?`<blockquote>${esc(x.dif.trim())}</blockquote>`:''}</article>`}).join('')}</div>${vX(r,'mente').ok&&(vNota(r,'mente')<=2)?'<p class="vaj">Se os dias estiverem pesados, fale com alguém de confiança ou um profissional. O CVV atende de graça, 24 horas, no 188.</p>':''}</section>
 ${c1?`<section class="v2"><div class="vpw"><h2>${c1[1].length>1?'O que se repete':'O que mais pesou'}</h2><div class="vcb">${C.slice(0,4).map(([c,l])=>`<div><span>${CAU[c][0]}</span><i><i style="width:${l.length/c1[1].length*100}%"></i></i><em>${l.length} ${l.length>1?'áreas':'área'}</em></div>`).join('')}</div></div><div class="vpw"><h2>Comece por aqui</h2><h3>${CAU[c1[0]][0]}</h3><p>${c1[1].length>1?`Apareceu em ${c1[1].map(k=>vaL(k)).join(', ').replace(/, ([^,]*)$/,' e $1')}. `:''}${CAU[c1[0]][1]}</p>${J[0]?`<p class="vnt"><span class="m">O que já funciona com você</span>${AJU.find(z=>z[0]===J[0][0])[1]}, em ${J[0][1].map(k=>vaL(k)).join(' e ')}. Use também nas outras.</p>`:''}</div></section>`:''}
 <section class="vfo cd0"><div><h2>Cabe na sua semana?</h2><p>${O.tot<=O.cap0?`Cabe. Suas metas começam com ${vH(O.t)} por semana. Você tem cerca de ${vH(O.cap0)}.`:dp.length?`Tudo junto pede ${vH(O.tot)} por semana. Você tem cerca de ${vH(O.cap0)}. Por isso, ${dp.length>1?`${dp.length} metas ficam`:'uma meta fica'} para ${fmt(O.dep,{month:'long'})}.`:`Sua meta começa com ${vH(O.t)} por semana, mais do que as ${vH(O.cap0)} que você tem. Vale diminuir o tempo de cada vez.`}</p></div><div class="vfb" aria-hidden="true"><i style="width:${Math.min(100,O.t/Math.max(O.cap0,O.tot)*100)}%"></i><u style="left:${Math.min(100,O.cap0/Math.max(O.cap0,O.tot)*100)}%"></u></div></section>
 <section class="vmt"><div class="hx"><h2>Suas metas para ${y}</h2><p class="m">Com número, prazo e primeiro passo. Desmarque o que não quiser agora.</p></div>
 <ul>${M.map(m=>{const ja=vJa(m.id),on=s.includes(m.id)||ja,p=m.p;return`<li class="${on?'on':''}"><button class="vck" data-a="vrS" data-v="${m.id}" aria-pressed="${on}" ${ja?'disabled':''}><i>${ic('check')}</i><span><small>${p?vaN(p.k)+(p.ag?'':`, a partir de ${fmt(O.dep,{month:'long'})}`):'Adicionada por você'}</small><b>${esc(m.n)}</b><span class="m">${ja?'Já está em Metas.':p?p.tx:''}</span></span>${p?vSelo(p.lv):''}</button><details data-k="${m.id}"><summary>Ver o plano</summary><ol>${m.st.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>${p?.mom?`<p><b>Quando:</b> ${p.mom.toLowerCase()}.</p>`:''}${m.se?`<p><b>Se travar:</b> ${esc(m.se)}</p>`:''}${m.hab?`<p class="m">Hábito que sustenta: ${esc(m.hab[1].title)}, ${m.hab[1].freq.t==='daily'?'todos os dias':vez(m.hab[1].freq.n)}.</p>`:''}${p?.k==='fe'?`<div class="vje"><h3>Como estudar a passagem</h3><ol>${VJEN.map(z=>`<li><b>${z[0]}</b><span class="m">${z[1]}</span></li>`).join('')}</ol><p class="m">Inspirado em Jen Wilkin, Mulheres da Palavra.</p></div>`:''}${m.fin?'<p class="m">Também entra nas metas de Finanças.</p>':''}<div class="row wrap">${ja?'':`<button class="lk" data-a="vrE" data-v="${m.id}">${ic('pencil')}Ajustar texto e passos</button>`}${p?`<button class="lk" data-a="vrA3" data-v="${p.k}">${ic('sliders-horizontal')}Mudar os números</button>`:''}</div></details></li>`}).join('')}</ul>
 <form id="vrA" class="qa"><input id="vrAi" data-i="none" maxlength="120" placeholder="Adicionar uma meta minha" aria-label="Adicionar uma meta minha"><button class="btn o" aria-label="Adicionar meta">${ic('plus')}</button></form>
 <button type="button" class="sw" role="switch" data-a="vrH" aria-checked="${r.hab!==false}"><span>Criar também os hábitos que sustentam</span><i></i></button><div class="vcta">${vCta(r)}</div></section>
 ${vAnalise(r)}
 ${vAno(r)}
 <section class="v2">${pw?`<div class="vpw"><span class="m">Sua virtude de ${y}</span><b>${esc(pw)}</b>${VIRT[pw]?`<p>${VIRT[pw][0]} <span class="m">${VIRT[pw][1]}.</span></p><p class="vnt"><span class="m">Pergunta para a noite</span>${VIRT[pw][2]}</p>`:''}</div>`:''}${d?`<div class="vpw"><span class="m">Seu jeito de manter</span><h3>${d[2]}</h3><p>${d[3]}</p></div>`:''}</section>
 ${(()=>{const k=f[0],[id,pv]=MUA[k]||MUA.corpo,[n,q,t,fr]=MUL[id];return`<section class="vmu"><span class="m">Uma mulher para caminhar com você em ${vaL(k)}</span><h2>${n}</h2><p class="m">${q}</p>${fr?`<blockquote>${fr}</blockquote>`:''}<p>${t}</p><p><b>${pv}</b></p></section>`})()}
 <section><div class="hx"><h2>O caminho que você fez</h2><p class="m">${VMET}. Em cada área, cinco passos.</p></div><ol class="v5 v5b">${P5.map((p,i)=>`<li><i>${i+1}</i><div><b>${p[0]}</b><span class="m">${p[2]}</span></div></li>`).join('')}</ol><blockquote class="vbb">E não nos cansemos de fazer o bem, pois no tempo próprio colheremos, se não desanimarmos.<cite>Gálatas 6.9, NVI, © Biblica</cite></blockquote></section>${vCartas()}${vEst()}<div class="row wrap"><button class="lk" data-a="vrH0">${ic('pencil')}Responder outra área</button>${VD().metas.length?`<button class="lk" data-a="goM" data-v="metas">${ic('target')}Ver minhas metas</button>`:''}</div></div>`;
}
VN.questionario=()=>{const r=VR();if(!virOk())return vEspera(r);if(vP)return vP.v==='hub'?vHub(r):vP.v==='not'?vNot(r):vP.v==='rev'?vRev(r):vP.v==='area'?vArea(r):vGer(r);return vOk(r)?vRes(r):vIntro(r)};
/* Convite na tela Hoje. Some depois que as metas vao para o planner. */
function virH(){
 if(!verM('questionario'))return'';const r=VR(),y=VY(),c=(t,s,b)=>`<button class="vhj" data-a="goM" data-v="questionario"><span><small>${VNOME} ${y}</small><b>${t}</b><span class="m">${s}</span></span><em>${b}${ic('chevron-right')}</em></button>`;
 const k=Object.entries(VD().vir||{}).find(([a,x])=>x.fim&&x.a.carta?.trim()&&now()>=a+'-12-01'&&now()<=a+'-12-31');if(k)return c('Sua carta está pronta para ler','Você escreveu para este momento.','Abrir');
 if(+now().slice(5,7)>3&&+now().slice(5,7)<11&&!r.g0&&!r.fim&&virDia()>45)return''; // fora da virada do ano, o convite fica so nas primeiras semanas de uso
 if(!virOk()){const q=VQ1(y-1)[virDia()-1];return vTem(r,q)?c('Pergunta de hoje respondida',`Abre em ${fmt(add(virD0(),VIR_D),{day:'numeric',month:'long'})}.`,'Ver'):c(q.t,`Aquecimento, dia ${virDia()} de ${VIR_D}.`,'Responder')}
 const n=vFei(r).length;if(!vOk(r))return c(vComeu(r)?'Continue de onde parou':`Vamos planejar o seu ${y}?`,vComeu(r)?'Suas respostas estão guardadas.':'Responda ao questionário e receba suas metas.',vComeu(r)?'Continuar':'Responder');
 if(vTri(r))return`<button class="vhj" data-a="vrV"><span><small>Nova estação: ${ESTQ[vQ(now())][0]}</small><b>Como estão as suas metas?</b><span class="m">Uma revisão curta para ajustar o plano.</span></span><em>Rever${ic('chevron-right')}</em></button>`;
 return VD().metas.some(m=>String(m.vi||'').startsWith(y+'.'))?'':c('Seu plano está pronto','Escolha as metas que vão para o planner.','Ver');
}

/* ---------- Acoes ---------- */
function vLeva(r,so){
 const l=vSel(r).filter(m=>!so||so.includes(m.id)),y=VY();if(!l.length)return null;const tinha=VD().metas.some(m=>m.star&&!m.ok),nov=l.map((m,i)=>({id:uid(),n:m.n,h:'ano',k:m.k,star:!i&&!tinha,p:0,ok:'',st:m.st.map(t=>({t,d:false})),vi:y+'.'+m.id,rs:m.rs||'',se:m.se||''})),hs=[],mt=G('financas').mt??=[],fs=[];
 if(r.hab!==false)for(const m of l){if(!m.hab)continue;const[a,h]=m.hab;if([...live(),...hs].some(x=>norm(x.title)===norm(h.title)))continue;const ar=S.main.areas.find(x=>x.id===a);if(ar)ar.on=true;hs.push(newHabit({...h,kw:[norm(h.title)]},a))}
 for(const m of l)if(m.fin&&!mt.some(x=>norm(x.n)===norm(m.fin.n)))fs.push({id:uid(),...m.fin});
 VD().metas.push(...nov);S.main.habits.push(...hs);mt.push(...fs);return{nov,hs,fs}
}
const vTopo=()=>{fresh=true;render();scrollTo(0,0)};
const vAlvo=(r,s)=>s==='g'?r.a:vW(r,s);
function vFecha(r){r.fim=now();r.ini??=vBase();r.q0??=vQ(r.ini);vP=null;const ja=new Set(r.vis||[]);for(const p of vOrd(r).L){const id=p.k+'.'+p.gid;if(!ja.has(id)&&p.ag)(r.sel??=[]).includes(id)||r.sel.push(id);ja.add(id)}r.vis=[...ja]}
/* Proxima area da fila ou as perguntas finais */
const vSeg=r=>{const k=(r.foco||[]).find(z=>!vX(r,z).ok);return k?{v:'area',k,i:0}:{v:'fim',i:0}};
function vProx(){
 const r=VR(1);if(vP.v==='rev'){if(vRevF(r))vTopo();return}
 if(vP.v==='ini'){const q=vINI(VY())[vP.i];if(q.f.some(f=>f.req&&!vTem(r,f)))return toast('Diga quanto tempo livre você tem');if(vP.i>=vINI(VY()).length-1)vP={v:'not'};else vP.i++}
 else if(vP.v==='not'){const f=vAs(r).filter(x=>!vX(r,x[0]).nota);if(f.length)return toast(f.length>1?`Faltam ${f.length} áreas`:`Falta ${f[0][2]}`);r.g0=1;if(r.fim)vP={v:'hub'};else{if(!r.foco||r.nm){const d=(r.foco||[]).filter(k=>vX(r,k).ok);r.foco=[...d,...vFoc(r).filter(k=>!d.includes(k))].slice(0,3)}delete r.nm;vP=vSeg(r)}}
 else if(vP.v==='fim'){if(vP.i>=2)vFecha(r);else vP.i++}
 else if(vP.v==='area'&&vP.i===5){if(r.fim){vFecha(r)}else vP=vSeg(r)}
 else if(vP.v==='area'){const{k,i}=vP,x=vW(r,k);
  if(i===0){if(!x.esp)return toast('Diga se ficou abaixo, dentro ou além')}
  if(i===2&&x.esp==='ab'){if(!x.pq?.length)return toast('Escolha o que mais pesou');if(!x.rz)return toast('Escolha o que está por trás')}
  if(i===1){if(!x.meta)return toast('Escolha uma meta');if(x.meta==='own'&&!x.txt?.trim())return toast('Escreva a sua meta')}
  if(i===3){const t=vG(r,k)[2],q=vNum(r,k);if((t==='G'||t==='R')&&!q.quer)return toast('Preencha quanto você quer');if(t==='D'&&(!q.tem||!q.mes))return toast('Preencha os dois valores');x.num={...q,...x.num};const R=vRai(r,k),z=R?.r?[R.r[3],R.r[4]]:SEG[0];if(!x.se){x.se=z[0];x.en=z[1]}}
  if(i===4){x.ok=1;x.nota??=5}
  vP.i++}
 r.vp=vP?{...vP}:null;save('vida');vTopo()}
Object.assign(NI,{
vrT(v,e){const[s,id]=v.split('|'),r=VR(1);vAlvo(r,s)[id]=e.value;save('vida')},
vrD(v,e){const[k,c]=v.split('|'),r=VR(1),n=Math.min(1e8,+e.value.replace(/\D/g,'')||0);e.value=n?n.toLocaleString('pt-BR'):'';if(c==='renda')r.a.renda=n;else(vW(r,k).num??={})[c]=n;save('vida');const b=$('#vrv');if(b)b.innerHTML=vVer(r,k)}});
Object.assign(NA,{
vrI(){vP={v:'ini',i:0};VR(1);save('vida');vTopo()},
vrW(v){VR(1).w=+v;save('vida');render()},
vrH0(){vP={v:'hub'};vTopo()},
vrF(){const r=VR(1);if(r.fim){vFecha(r);save('vida')}else vP={v:'fim',i:0};vTopo()},
vrA0(k){const r=VR(1);if(!r.fim&&r.foco&&!r.foco.includes(k)){const i=r.foco.findIndex(z=>!vX(r,z).ok);i<0?r.foco.push(k):r.foco[i]=k;save('vida')}vP={v:'area',k,i:0};vTopo()},
vrA3(k){vP={v:'area',k,i:3};vTopo()},
vrN(k,b){const r=VR(1);vW(r,k).nota=+b.dataset.n*2;r.nm=1;save('vida');for(const z of b.parentElement.children)z.setAttribute('aria-pressed',z===b)},
vrC(){const r=VR();vP=r.vp?{...r.vp}:{v:'not'};if(vP.k&&!vAs(r).some(x=>x[0]===vP.k))vP=vSeg(r);vTopo()},
vrN0(){vP={v:'not'};vTopo()},
vrX(v){const c=VR().xa?.find(x=>x.id===v);ask(c?'Sua área':'Criar a minha área',[['n','Nome da área','text',c?.n||'','req']],o=>{const r=VR(1),n=cap(o.n.trim()).slice(0,28);if(!n)return;if(c)r.xa.find(x=>x.id===v).n=n;else{const id='x'+uid();(r.xa??=[]).push({id,n});vW(r,id).meta='own'}save('vida');render()},c?['Excluir área',()=>{const r=VR(1);r.xa=r.xa.filter(x=>x.id!==v);delete r.ar[v];vP={v:'hub'};save('vida');vTopo()}]:undefined)},
vrR(v){const[i,k]=v.split('|'),w=VR(1).rvw??={};if(i.startsWith('n.')){if(w[i])delete w[i];else w[i]=1}else w[i]=k;save('vida');render()},
vrV(){vP={v:'rev'};if(view==='questionario')vTopo();else go('questionario')},
vrB(){
 const r=VR(),fo=r.foco||[];
 if(vP.v==='rev'){vP=null;return vTopo()}
 if(vP.v==='ini'){if(vP.i)vP.i--;else vP=null}
 else if(vP.v==='not')vP=r.fim?{v:'hub'}:{v:'ini',i:vINI(VY()).length-1};
 else if(vP.v==='fim'){if(vP.i)vP.i--;else vP=r.fim||!fo.length?{v:'hub'}:{v:'area',k:fo[fo.length-1],i:5}}
 else if(vP.i)vP.i--;
 else{const a=fo.indexOf(vP.k);vP=r.fim?{v:'hub'}:a>0?{v:'area',k:fo[a-1],i:5}:{v:'not'}}
 vTopo()},
vrG(){vProx()},
vrO(v){const[s,id,k]=v.split('|'),r=VR(1),o=vAlvo(r,s);
 if(id.startsWith('f.')){const f=id.slice(2),m=o.f??={};if(m[f]===+k)delete m[f];else m[f]=+k;save('vida');return render()}
 if(id.startsWith('n.')){const c=id.slice(2);(o.num??={})[c]=/^\d+$/.test(k)&&c!=='sit'?+k:k;save('vida');return render()}
 const mu={pq:2,aj:3,ocu:3,dre:2,vida:8}[id];
 if(mu){const w=id==='pq'?+k:k,l=o[id]??=[],a=l[0];if(l.includes(w))l.splice(l.indexOf(w),1);else if(l.length>=mu)return toast(`Escolha até ${mu}`);else l.push(w);if(id==='pq'&&l[0]!==a){delete o.rz;delete o.se;delete o.en}save('vida');return render()}
 const ant=o[id];o[id]=id==='gan'?+k:k;
 if(id==='meta'&&ant!==k)delete o.num;if(id==='tp'&&ant!==k)delete o.num;
 if(id==='rz'&&ant!==k){delete o.se;delete o.en}
 if(id==='esp'&&ant!==k){delete o.pq;delete o.rz;delete o.aj;delete o.se;delete o.en}
 if(id==='se'){const R=vRai(r,s);o.en=[...(R?.r?[[R.r[3],R.r[4]]]:[]),...SEG].find(z=>z[0]===k)?.[1]||o.en}
 if(id==='meta'&&ant!==k)delete o.rs;save('vida');render();
 if(s==='g'&&virOk()&&vP&&(id==='pal'||id==='des'||id==='palN')){const i=vP.i,w=vP.v;setTimeout(()=>{if(view==='questionario'&&vP?.v===w&&vP.i===i&&VR().a[id]===k)vProx()},320)}},
vrQ(v,b){const[k,c]=v.split('|'),r=VR(1),q=vNum(r,k),d=+b.dataset.n,mx=q.mx||60;(vW(r,k).num??={})[c]=Math.max(c==='meta'?1:0,Math.min(mx,q[c]+d));save('vida');render()},
vrU(k){const r=VR(1),s=vPlano(r,k).sug;if(!s)return;Object.assign(vW(r,k).num??={},s[1]);save('vida');render()},
vrS(v,b){const r=VR(1),s=r.sel??=[];if(s.includes(v))s.splice(s.indexOf(v),1);else{s.push(v);atEl(b.querySelector('i'),6)}save('vida');const on=s.includes(v);b.setAttribute('aria-pressed',on);b.parentElement.classList.toggle('on',on);$('.vcta').innerHTML=vCta(r)},
vrH(){const r=VR(1);r.hab=r.hab===false;save('vida');render()},
vrE(v){const m=vMetas(VR()).find(x=>x.id===v),own=v.startsWith('o.');ask('Ajustar meta',[['n','O que você quer alcançar','text',m.n,'req'],['k','Prazo','date',m.k],['st','Passos, um por linha','area',m.st.join('\n'),1500]],o=>{const r=VR(1);(r.ed??={})[v]={n:o.n.trim(),k:o.k||m.k,st:o.st.split('\n').map(s=>s.trim()).filter(Boolean).slice(0,30)};if(!(r.sel??=[]).includes(v))r.sel.push(v);save('vida');render();toast('Meta ajustada')},own?['Excluir meta',()=>{const r=VR(1);r.own=r.own.filter(x=>x.id!==v);r.sel=(r.sel||[]).filter(x=>x!==v);save('vida');render()}]:undefined)},
vrM(){
 const r=VR(1),z=vLeva(r);if(!z)return;const{nov,hs,fs}=z;save('vida');if(hs.length)save();if(fs.length)save('financas');go('metas');
 toast(`${nov.length} ${nov.length>1?'metas':'meta'}${hs.length?` e ${hs.length} ${hs.length>1?'hábitos':'hábito'}`:''} no planner`,()=>{const a=new Set(nov.map(x=>x.id)),b=new Set(hs.map(x=>x.id)),c=new Set(fs.map(x=>x.id));VD().metas=VD().metas.filter(x=>!a.has(x.id));S.main.habits=S.main.habits.filter(x=>!b.has(x.id));G('financas').mt=G('financas').mt.filter(x=>!c.has(x.id));save('vida');save();save('financas');go('questionario')})}});
PF.vrA=()=>{const e=$('#vrAi'),n=e.value.trim();if(!n)return;const r=VR(1),y=VY(),id='o.'+uid();(r.own??=[]).push({id,n:cap(n),st:['Escrever o resultado com número e data','Fazer o primeiro passo esta semana','Rever daqui a um mês'],k:y+'-12-31'});(r.sel??=[]).push(id);save('vida');render();$('#vrAi').focus({preventScroll:true})};
