// Humor diario, vida com Deus, macros, cartoes, dividas e analise da rotina. Carrega antes de app.js.
'use strict';
const seg=(t,b,extra='')=>`<section class="cd0 fsx"><div class="cdH"><h2>${t}</h2>${extra}</div>${b}</section>`;
const lk=(a,t,v='')=>`<button class="lk" data-a="${a}" data-v="${v}">${ic('plus')}${t}</button>`;
const diaW=k=>(mon(k).days[k]??={});

/* ---------- Agua: fica na Saude e no resumo de Hoje, fora dos habitos ---------- */
const eAgua=h=>aguaH()?.id===h.id;

/* ---------- Mapeador de humor ---------- */
const HUM=[['feliz','Feliz','#E9C46A',5],['grata','Grata','#D9A066',5],['animada','Animada','#E89A7D',5],['confiante','Confiante','#C98BA7',4],['esperancosa','Esperançosa','#9DBF9E',4],['calma','Calma','#A8C4D6',4],['sensivel','Sensível','#E3B7C2',3],['apatica','Apática','#BDB8B0',2],['cansada','Cansada','#A99FB8',2],['ansiosa','Ansiosa','#C9A66B',2],['sobrecarregada','Sobrecarregada','#9C8A7A',2],['irritada','Irritada','#C7776A',1],['estressada','Estressada','#B86F5C',1],['triste','Triste','#7F93B0',1]];
const humD=k=>DY(k).humores||[];
const humI=id=>HUM.find(h=>h[0]===id);
function humor(){const l=humD(day);return`<div class="hu"><p class="m">Como você está? Marque o que sentir.</p><div role="group" aria-label="Humor">${HUM.map(([id,n,c])=>`<button type="button" data-a="huT" data-v="${id}" aria-pressed="${l.includes(id)}" style="--c:${c}">${n}</button>`).join('')}</div></div>`}
function humMapa(){
 const m=day.slice(0,7),n=mEnd(m),ini=(dt(m+'-01').getDay()+6)%7,qt={};let cel='<i></i>'.repeat(ini);
 for(let d=1;d<=n;d++){const k=`${m}-${String(d).padStart(2,'0')}`,l=humD(k),old=!l.length&&DY(k).mood;l.forEach(h=>qt[h]=(qt[h]||0)+1);
  const cs=l.map(h=>humI(h)?.[2]).filter(Boolean),bg=cs.length>1?`linear-gradient(135deg,${cs.map((c,i)=>`${c} ${i/cs.length*100}% ${(i+1)/cs.length*100}%`).join(',')})`:cs[0]||'';
  cel+=`<button data-a="djG" data-v="${k}" ${k>now()?'disabled':''} class="${k===day?'on':''} ${old?'ant':''}" style="${bg?'background:'+bg:''}" aria-label="${d}: ${l.map(h=>humI(h)?.[1]).join(', ')||(old?'registro antigo':'sem registro')}">${d}</button>`}
 const top=Object.entries(qt).sort((a,b)=>b[1]-a[1]).slice(0,5);
 return`<div class="cd0"><h2 class="hx">Mapa de humor</h2><div class="hmp">${['S','T','Q','Q','S','S','D'].map(x=>`<em>${x}</em>`).join('')}${cel}</div><p class="hml">${top.map(([h,q])=>`<span><i class="dot0" style="background:${humI(h)[2]}"></i>${humI(h)[1]} ${q}</span>`).join('')||'<span class="m">Os humores do mês aparecem aqui.</span>'}</p></div>`;
}

/* ---------- Vida com Deus ---------- */
const doDia=l=>l[((diff('2026-01-01',day)%l.length)+l.length)%l.length];
const pedidos=()=>VD().pedidos??=[];
/* Verso do dia (NVI) do BibleGateway. O script de fora roda isolado num iframe, sem acesso aos dados. */
const VK='md:verso';let vodOk=null,vodT=0;
const vodLe=()=>{try{const v=JSON.parse(localStorage.getItem(VK));if(v?.dia===now())return v}catch{}return vodOk?.dia===now()?vodOk:null};
function vodBusca(){
 if(vodLe()||Date.now()-vodT<6e4)return;vodT=Date.now();
 const f=document.createElement('iframe');f.hidden=true;f.sandbox='allow-scripts';
 f.srcdoc='<script>function cb(d){parent.postMessage({vod:d.votd},"*")}<\/script><script src="https://www.biblegateway.com/votd/get/?format=json&version=NVI-PT&callback=cb&d='+now()+'"><\/script>';
 const ouvir=e=>{if(e.source!==f.contentWindow)return;const v=e.data?.vod;if(!v?.rawtext||!v.display_ref)return;
  const limpa=t=>{const x=document.createElement('textarea');x.innerHTML=String(t);return x.value.replace(/^["“]|["”]$/g,'').trim()};
  vodOk={dia:now(),r:limpa(v.display_ref),t:limpa(v.rawtext)};
  /* de madrugada o site ainda pode mandar o verso de ontem: nao guarda */
  if(+v.day===+now().slice(8))try{localStorage.setItem(VK,JSON.stringify(vodOk))}catch{}
  removeEventListener('message',ouvir);f.remove();soft()};
 addEventListener('message',ouvir);setTimeout(()=>{removeEventListener('message',ouvir);f.remove()},15000);document.body.append(f);
}
function palavraDia(){const v=vodLe();if(!v)setTimeout(vodBusca,0);const[r,t]=v?[v.r,v.t]:doDia(VERSOS);
 return`<blockquote class="vbb">${esc(t)}<cite><a href="https://www.biblegateway.com/passage/?search=${encodeURIComponent(r.replace('.',':'))}&version=NVI-PT" target="_blank" rel="noopener">${esc(r)}, NVI</a>, © Biblica</cite></blockquote>`}
const campoD=(id,k,l,p)=>`<label>${l}<textarea id="${id}" data-i="dj" data-v="${k}" rows="2" placeholder="${p}">${esc(DY(day)[k])}</textarea></label>`;
const pedL=l=>l.map(p=>`<div class="hb"><button class="ck" data-a="pdC" data-v="${p.id}" aria-pressed="${!!p.ok}" aria-label="Respondido: ${esc(p.t)}"><i>${ic('check')}</i></button><div class="n"><b>${esc(p.t)}</b><span class="m">${p.ok?'Respondido em '+esc(fmt(p.ok,{day:'numeric',month:'short'})):'Orando desde '+esc(fmt(p.d,{day:'numeric',month:'short'}))}</span></div><button class="ib" data-a="pdX" data-v="${p.id}" aria-label="Excluir pedido">${ic('x')}</button></div>`).join('');
const pedF=()=>`<form id="pdF" class="qa"><input id="pdI" data-i="none" maxlength="140" aria-label="Novo pedido de oração" placeholder="Novo pedido de oração"><button class="btn" aria-label="Adicionar pedido">${ic('plus')}</button></form>`;
const cartaoVerso=()=>`<section class="cd0" data-c0="fe" aria-label="Versículo do dia">${palavraDia()}</section>`;
function cartaoGrat(){return cd('grat','Gratidão e pedidos','','fe',`${campoD('fev0','verso','Versículo que lembrei hoje','Referência ou o trecho')}${campoD('feg0','grat','Gratidão de hoje','Uma linha já basta')}${pedF()}${pedL(pedidos().filter(p=>!p.ok).slice(0,3))}`)}
function V_fe(){
 day=now();const ab=pedidos().filter(p=>!p.ok),re=pedidos().filter(p=>p.ok);
 const hist=[];for(let i=1;i<=90&&hist.length<12;i++){const k=add(day,-i),d=DY(k);if(d.grat||d.verso||d.ensino)hist.push([k,d])}
 return ban('fe','Vida com Deus','Um pouco por dia, com constância.')+`<div class="two"><section class="g">${palavraDia()}${campoD('feg1','grat','Gratidão','Pelo que você agradece hoje?')}${campoD('fev1','verso','Versículo que lembrei hoje','Referência ou o trecho')}${campoD('fee1','ensino','O que Deus me ensinou','Na leitura, no culto, no dia')}</section>
 <section class="g"><div class="cd0"><h2 class="hx">Pedidos de oração</h2>${pedF()}${pedL(ab)||'<p class="m">Escreva o que você está pedindo.</p>'}${re.length?`<details class="gap"><summary class="lk">Respondidos (${re.length})</summary>${pedL(re)}</details>`:''}</div>
 <div><h2 class="hx">Dias anteriores</h2>${hist.map(([k,d])=>`<div class="ins"><span><b>${esc(fmt(k,{day:'numeric',month:'short'}))}</b><br>${esc([d.grat,d.verso,d.ensino].filter(Boolean).join(' · '))}</span></div>`).join('')||'<p class="m">Seus registros aparecem aqui.</p>'}</div></section></div><p class="m sec">Versículos: Nova Versão Internacional (NVI), © Biblica.</p>`;
}

/* ---------- Macros, TACO e codigo de barras ---------- */
const MC=[['kcal','Calorias','kcal'],['p','Proteína','g'],['c','Carboidrato','g'],['f','Gordura','g'],['fib','Fibra','g']];
let TACO=null,tcR='a',tcSel=null,alD='';
const loadTaco=()=>TACO?Promise.resolve():fetch('taco.json').then(r=>{if(!r.ok)throw 0;return r.json()}).then(l=>{TACO=l.map(([n,kcal,p,c,f,fib])=>({n,kcal,p,c,f,fib}))});
const comida=k=>DY(k).comida||[];
const porcao=(x,k)=>x[k]==null?null:x[k]*x.g/100;
const soma=(l,k)=>l.reduce((a,x)=>a+(porcao(x,k)||0),0);
const mcT=(x,k,u)=>porcao(x,k)==null?'sem dado':`${nf(Math.round(porcao(x,k)))} ${u}`;
function pratoH(){
 const k=alD||(alD=now()),l=comida(k),mt=VD().macro||{};
 return seg('No prato',`<div class="row an"><button class="ib" data-a="alD" data-v="-1" aria-label="Dia anterior">${ic('chevron-left')}</button><h3>${k===now()?'Hoje':esc(fmt(k,{day:'numeric',month:'long'}))}</h3><button class="ib" data-a="alD" data-v="1" ${k>=now()?'disabled':''} aria-label="Próximo dia">${ic('chevron-right')}</button></div>
 <div class="mac">${MC.map(([id,n,u])=>{const v=Math.round(soma(l,id));return`<div><span class="m">${n}</span><b>${nf(v)} ${u}</b>${mt[id]?`<small>de ${nf(mt[id])}</small><span class="bar"><i style="width:${Math.min(100,v/mt[id]*100)}%"></i></span>`:''}</div>`}).join('')}</div>
 ${l.some(x=>MC.some(([id])=>x[id]==null))?'<p class="m">Há itens sem algum dado. O total é parcial.</p>':''}
 ${RF.map(([r,n])=>{const it=l.filter(x=>x.r===r);return`<div class="grp"><div class="row sp"><h3>${n}</h3><button class="ib" data-a="tcA" data-v="${r}" aria-label="Adicionar em ${n}">${ic('plus')}</button></div>${it.map(x=>`<div class="hb"><div class="n"><b>${esc(x.n)}</b><span class="m">${nf(x.g)} g · ${mcT(x,'kcal','kcal')} · P ${mcT(x,'p','g')} · C ${mcT(x,'c','g')} · G ${mcT(x,'f','g')}</span></div><button class="ib" data-a="tcX" data-v="${x.id}" aria-label="Remover ${esc(x.n)}">${ic('x')}</button></div>`).join('')}</div>`}).join('')}
 <p class="m">Alimentos: tabela TACO (NEPA, Unicamp). Produtos: Open Food Facts.</p>`,`<button class="lk" data-a="mcM">Minhas metas</button>`);
}
const tcList=q=>{const p=norm(q).split(/\s+/).filter(Boolean);if(!p.length)return'<p class="m">Digite o nome do alimento.</p>';const l=TACO.filter(x=>p.every(w=>norm(x.n).includes(w))).slice(0,30);return l.map(x=>`<button type="button" class="chip tci" data-a="tcP" data-v="${TACO.indexOf(x)}">${esc(x.n)}</button>`).join('')||'<p class="m">Não está na TACO. Use o código de barras ou digite à mão.</p>'};
function tcBusca(){dlg(`<h2>Adicionar alimento</h2><div class="row wrap gap"><button class="btn" data-a="bcA">Ler código de barras</button><button class="btn o" data-a="tcM">Digitar à mão</button></div><label>Buscar na TACO<input id="tcQ" data-i="tcQ" autocomplete="off" placeholder="Arroz, feijão, banana"></label><div id="tcL" class="tcl">${tcList('')}</div>`)}
function tcQtd(x){tcSel=x;dlg(`<h2>${esc(x.n)}</h2><p class="m">Por 100 g: ${MC.map(([id,n,u])=>`${n} ${x[id]==null?'sem dado':nf(x[id])+' '+u}`).join(', ')}.</p><form id="tcF"><label>Quantidade em gramas ou ml<input id="tcG" inputmode="decimal" required placeholder="100"></label><button class="btn">Adicionar</button></form>`)}
PF.tcF=()=>{const g=num($('#tcG').value);if(!(g>0))return toast('Informe a quantidade');(diaW(alD).comida??=[]).push({id:uid(),r:tcR,g,...tcSel});saveDay(alD);close();render()};
function tcManual(n=''){ask('Alimento à mão',[['n','Nome','text',n,'req'],['g','Quantidade em g','num','','req'],['kcal','Calorias por 100 g','text',''],['p','Proteína por 100 g','text',''],['c','Carboidrato por 100 g','text',''],['f','Gordura por 100 g','text',''],['fib','Fibra por 100 g','text','']],o=>{if(!(o.g>0)){toast('Informe a quantidade');return false}const x={id:uid(),r:tcR,n:o.n,g:o.g};MC.forEach(([id])=>x[id]=o[id]===''?null:num(o[id]));(diaW(alD).comida??=[]).push(x);saveDay(alD)})}
/* Leitor: usa o do navegador quando existe. No iPhone, carrega a ZXing. */
let bcStop=null;
const bcFim=()=>{bcStop?.();bcStop=null};
const loadZx=()=>window.ZXing?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src='lib/zxing.min.js';s.onload=ok;s.onerror=no;document.head.append(s)});
async function bcAbrir(){
 bcFim();dlg(`<h2>Código de barras</h2><video id="bcV" playsinline muted></video><p class="m" id="bcM">Aponte a câmera para o código.</p><form id="bcF" class="qa"><input id="bcI" inputmode="numeric" maxlength="14" placeholder="Ou digite os números" aria-label="Código de barras"><button class="btn">Buscar</button></form>`);
 const v=$('#bcV');let vivo=true,st=null,zx=null;bcStop=()=>{vivo=false;st?.getTracks().forEach(t=>t.stop());zx?.reset()};
 try{
  st=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}});if(!vivo||!v.isConnected){st.getTracks().forEach(t=>t.stop());return}
  if('BarcodeDetector'in window){v.srcObject=st;await v.play();const d=new BarcodeDetector({formats:['ean_13','ean_8','upc_a','upc_e']});
   const ciclo=async()=>{if(!vivo||!v.isConnected)return bcFim();const r=await d.detect(v).catch(()=>[]);if(r[0])return bcBusca(r[0].rawValue);setTimeout(ciclo,250)};ciclo()}
  else{await loadZx();if(!vivo)return;zx=new ZXing.BrowserMultiFormatReader();zx.decodeFromStream(st,v,r=>{if(r&&vivo)bcBusca(r.getText())})}
 }catch{if($('#bcM'))$('#bcM').textContent='Não consegui abrir a câmera. Digite os números.'}
}
async function bcBusca(cod){
 bcFim();cod=String(cod).replace(/\D/g,'');if(cod.length<8)return toast('Código incompleto');
 dlg(`<h2>Buscando produto</h2><p class="m">${cod}</p>`);
 try{const r=await fetch(`https://world.openfoodfacts.org/api/v2/product/${cod}.json?fields=product_name,product_name_pt,brands,nutriments`),j=await r.json();
  if(!$('#dlg').open)return;const p=j.product;if(j.status!==1||!p){toast('Produto não encontrado');return tcManual()}
  const q=p.nutriments||{},n=k=>q[k]===undefined||q[k]===''?null:Math.round(+q[k]*10)/10,nome=[p.product_name_pt||p.product_name,p.brands?.split(',')[0]].filter(Boolean).join(', ')||'Produto '+cod;
  tcQtd({n:nome,kcal:n('energy-kcal_100g'),p:n('proteins_100g'),c:n('carbohydrates_100g'),f:n('fat_100g'),fib:n('fiber_100g')});
 }catch{toast('Sem conexão com o Open Food Facts');tcManual()}
}
PF.bcF=()=>bcBusca($('#bcI').value);
document.getElementById('dlg').addEventListener('close',bcFim);

/* ---------- Cartoes, faturas e dividas ---------- */
const FZ=()=>{const g=G('financas');g.cards??=[];g.cc??=[];g.dv??=[];if(!g.cats.some(c=>c.id==='div'))g.cats.push({id:'div',n:'Dívidas',c:'#C9B6A8',t:'out',lim:0});return g};
const noDia=(m,d)=>`${m}-${String(Math.min(d,mEnd(m))).padStart(2,'0')}`;
/* Mes do vencimento da primeira fatura de uma compra */
const mes1=(c,data)=>{let m=data.slice(0,7);if(+data.slice(8)>c.fecha)m=mAdd(m,1);if(c.vence<=c.fecha)m=mAdd(m,1);return m};
const meses=(a,b)=>(+b.slice(0,4)-+a.slice(0,4))*12+(+b.slice(5,7)-+a.slice(5,7));
const parc=(total,n,i)=>{const c=Math.round(total*100),b=Math.floor(c/n);return(i===n-1?c-b*(n-1):b)/100};
const pmt=(v,j,n)=>{const i=j/100;return Math.round((i?v*i/(1-Math.pow(1+i,-n)):v/n)*100)/100};
function extras(m){
 const g=FZ(),o=[];
 for(const p of g.cc){const c=g.cards.find(c=>c.id===p.card);if(!c)continue;const i=meses(mes1(c,p.data),m);if(i<0||i>=p.n)continue;const k=noDia(m,c.vence);
  o.push({t:{id:'cc:'+p.id,type:'out',title:`${p.title}${p.n>1?` (${i+1}/${p.n})`:''}, ${c.n}`,amt:parc(p.amt,p.n,i),cat:p.cat,card:c.id},k,ok:c.paid?.[m]||''})}
 for(const d of g.dv){const i=meses(d.ini.slice(0,7),m);if(i<0||i>=d.n)continue;o.push({t:{id:'dv:'+d.id,type:'out',title:`${d.title} (${i+1}/${d.n})`,amt:d.pm,cat:'div'},k:noDia(m,+d.ini.slice(8)),ok:d.paid?.[m]||''})}
 return o;
}
const saldoDv=d=>{const pagas=Object.keys(d.paid||{}).length,r=Math.max(0,d.n-pagas),i=d.j/100;return Math.round((i?d.pm*(1-Math.pow(1+i,-r))/i:d.pm*r)*100)/100};
/* Marca como pago um item de cartao (a fatura toda) ou de divida. Devolve false se for lancamento comum. */
function pagar(id,k){
 const[t,x]=id.split(':'),g=FZ(),m=k.slice(0,7);let o;
 if(t==='cc')o=g.cards.find(c=>c.id===g.cc.find(p=>p.id===x)?.card);else if(t==='fat')o=g.cards.find(c=>c.id===x);else if(t==='dv')o=g.dv.find(d=>d.id===x);else return false;
 if(o){o.paid??={};o.paid[m]?delete o.paid[m]:o.paid[m]=now();save('financas');render()}return true;
}
function editar(id){const[t,x]=(id||'').split(':');if(t==='cc')ccForm(x);else if(t==='dv')dvForm(x);else if(t==='fat')cardForm(x);else return false;return true}
function cardForm(id){const e=FZ().cards.find(c=>c.id===id),x=e||{};ask(e?'Editar cartão':'Novo cartão',[['n','Nome do cartão','text',x.n,'req'],['fecha','Dia do fechamento','num',x.fecha,'req','half'],['vence','Dia do vencimento','num',x.vence,'req'],['lim','Limite em reais, opcional','brl',x.lim]],o=>{if(![o.fecha,o.vence].every(d=>Number.isInteger(d)&&d>=1&&d<=31)){toast('Use dias de 1 a 31');return false}put('financas','cards',id,o);toast('Cartão salvo')},e&&['Excluir cartão e compras',()=>cut('financas','Cartão excluído',g=>{g.cards=g.cards.filter(c=>c.id!==id);g.cc=g.cc.filter(p=>p.card!==id)})])}
function ccForm(id){const g=FZ(),e=g.cc.find(p=>p.id===id),x=e||{data:now(),n:1,card:g.cards[0]?.id,cat:'out'};if(!g.cards.length)return cardForm();
 ask(e?'Editar compra':'Compra no cartão',[['card','Cartão','sel',x.card,g.cards.map(c=>[c.id,c.n])],['title','Descrição','text',x.title,'req'],['amt','Valor total em reais','brl',x.amt,'req','half'],['n','Parcelas','num',x.n,'req'],['data','Data da compra','date',x.data,'req','half'],['cat','Categoria','sel',x.cat,g.cats.filter(c=>c.t==='out').map(c=>[c.id,c.n])]],o=>{if(!(o.amt>0)||!(o.n>=1&&o.n<=72)){toast('Confira valor e parcelas');return false}o.n=Math.round(o.n);put('financas','cc',id,o);fm=mes1(g.cards.find(c=>c.id===o.card),o.data);toast('Compra salva na fatura')},e&&without('financas','cc',id,'Compra excluída'))}
function dvForm(id){const e=FZ().dv.find(d=>d.id===id),x=e||{ini:now(),n:12,j:0};
 ask(e?'Editar dívida':'Nova dívida',[['title','Nome da dívida','text',x.title,'req'],['total','Valor devido hoje em reais','brl',x.total,'req'],['j','Juros ao mês em %','num',String(x.j).replace('.',','),'','half'],['n','Parcelas','num',x.n,'req'],['pm','Valor da parcela. Vazio, eu calculo.','brl',x.manual?x.pm:''],['ini','Primeiro vencimento','date',x.ini,'req']],o=>{if(!(o.total>0)||!(o.n>=1&&o.n<=480)){toast('Confira valor e parcelas');return false}o.n=Math.round(o.n);o.manual=o.pm>0;if(!o.manual)o.pm=pmt(o.total,o.j,o.n);put('financas','dv',id,o);toast('Dívida salva')},e&&without('financas','dv',id,'Dívida excluída'))}
function catEd(id){const g=FZ(),c=g.cats.find(c=>c.id===id),fixa=['out','ren','div','gua'].includes(id);
 ask(c?'Editar categoria':'Nova categoria',[['n','Nome','text',c?.n,'req'],c?null:['t','Tipo','sel','out',[['out','Gasto'],['in','Entrada']]],['lim','Limite por mês em reais, opcional','brl',c?.lim]],o=>{if(c)Object.assign(c,o);else g.cats.push({id:uid(),c:PAL[g.cats.length%PAL.length].a,...o});save('financas')},c&&!fixa?['Excluir categoria',()=>cut('financas','Categoria excluída',g=>{const para=c.t==='in'?'ren':'out';[...g.tx,...g.cc].forEach(t=>{if(t.cat===id)t.cat=para});g.cats=g.cats.filter(x=>x.id!==id)})]:null)}
const finV=PV.financas;
PV.financas=()=>{
 const g=FZ(),base=finV(),m=fm,td=now(),ds=k=>esc(fmt(k,{day:'numeric',month:'short'}).replace('.',''));
 const al=dueBills(7),aviso=al.length?`<section class="cd0 fsx alv" role="status"><h2>Vencimentos</h2>${al.map(x=>`<p class="${x.k<td?'neg':''}"><b>${esc(x.t.title)}</b> ${br(x.t.amt)}, ${x.k<td?'venceu em':x.k===td?'vence hoje,':'vence em'} ${ds(x.k)}</p>`).join('')}</section>`:'';
 const ex=extras(m);
 const cards=seg('Cartões e faturas',g.cards.map(c=>{const it=ex.filter(x=>x.t.card===c.id),tot=it.reduce((a,x)=>a+x.t.amt,0),vk=noDia(m,c.vence),fk=noDia(c.vence<=c.fecha?mAdd(m,-1):m,c.fecha),pg=!!c.paid?.[m];
   return`<div class="fat"><div class="row sp"><button class="n0" data-a="cardE" data-v="${c.id}"><h3>${esc(c.n)}</h3><span class="m">Fecha ${ds(fk)} · vence ${ds(vk)}${c.lim?` · limite ${br(c.lim)}`:''}</span></button><b>${br(tot)}</b></div>${it.map(x=>`<button class="ins" data-a="tx" data-v="${x.t.id}"><span>${esc(x.t.title.replace(', '+c.n,''))}</span><b>${br(x.t.amt)}</b></button>`).join('')||'<p class="m">Sem compras nesta fatura.</p>'}${tot?`<button class="btn o" data-a="txP" data-v="fat:${c.id}" data-n="${vk}">${pg?'Fatura paga. Desfazer':'Marcar fatura como paga'}</button>`:''}</div>`}).join('')+`<div class="row wrap gap">${g.cards.length?`<button class="btn" data-a="ccN">${ic('plus')}Compra no cartão</button>`:''}<button class="btn o" data-a="cardE">${ic('plus')}Cartão</button></div>`);
 const dv=seg('Dívidas',g.dv.map(d=>{const pg=Object.keys(d.paid||{}).length,juros=Math.max(0,d.pm*d.n-d.total);return`<button class="lmt" data-a="dvE" data-v="${d.id}"><span><b>${esc(d.title)}</b><em>Saldo ${br(saldoDv(d))}</em></span><span class="bar"><i style="width:${Math.min(100,pg/d.n*100)}%"></i></span><small>${pg} de ${d.n} pagas · parcela ${br(d.pm)} · juros ${nf(d.j)}% ao mês, ${br(juros)} no total</small></button>`}).join('')||'<p class="m">Nenhuma dívida cadastrada.</p>',lk('dvE','Dívida'));
 const cats=`<details class="cd0 fsx"><summary><h2>Categorias</h2>${ic('chevron-down')}</summary><div class="row wrap">${g.cats.map(c=>`<button class="chip" data-a="catE" data-v="${c.id}"><i class="dot0" style="background:${c.c}"></i>${esc(c.n)}${c.t==='in'?' (entrada)':''}</button>`).join('')}<button class="chip" data-a="catE">${ic('plus')}Categoria</button></div></details>`;
 return aviso+base+cards+dv+cats;
};

/* ---------- Analise da rotina (questionario) ---------- */
const lista=l=>l.join(', ').replace(/, ([^,]*)$/,' e $1');
function rotinaDados(){
 const dias=[];for(let i=1;i<=30;i++){const k=add(now(),-i);dias.push({k,y:DY(k),s:dayStat(k)})}
 const hab=live().filter(h=>h.status!=='paused'&&!eAgua(h)&&h.start<=add(now(),-7)).map(h=>[h.title,rate([h],...last(30))]).filter(x=>x[1]!=null);
 const med=l=>l.length?l.reduce((a,b)=>a+b,0)/l.length:null;
 const comp=(f,g)=>{const a=dias.filter(d=>f(d)===true&&g(d)!=null).map(g),b=dias.filter(d=>f(d)===false&&g(d)!=null).map(g);return a.length>=3&&b.length>=3?[med(a),med(b)]:null};
 return{dias,hab,comp};
}
function vAnalise(r){
 const a=r.a,f=vFei(r),O=vOrd(r),C=vCau(r),D=rotinaDados(),N=k=>vNota(r,k)/2,rot=(l,o)=>(l||[]).map(k=>o.find(x=>x[0]===k)?.[1]).filter(Boolean);
 const S_=[],W=[],Op=[],T=[],rel_=[];
 const fortes=f.filter(k=>N(k)>=4),fracas=f.filter(k=>N(k)<=2),meio=f.filter(k=>N(k)===3);
 fortes.forEach(k=>S_.push(`${vaN(k)} com nota ${N(k)} de 5.`));
 vAju(r).slice(0,2).forEach(([id,l])=>S_.push(`${AJU.find(x=>x[0]===id)?.[1]} já ajudou você em ${lista(l.map(vaL))}.`));
 D.hab.filter(x=>x[1]>=.6).slice(0,3).forEach(([n,p])=>S_.push(`${n}: feito em ${pct(p)} dos dias.`));
 fracas.forEach(k=>W.push(`${vaN(k)} com nota ${N(k)} de 5.`));
 C.slice(0,2).forEach(([c,l])=>W.push(`${CAU[c][0]} pesou em ${lista(l.map(vaL))}.`));
 D.hab.filter(x=>x[1]<.4).slice(0,3).forEach(([n,p])=>W.push(`${n}: feito em ${pct(p)} dos dias.`));
 meio.forEach(k=>Op.push(`${vaN(k)} está no meio. Um passo já muda a nota.`));
 vAju(r).slice(0,1).forEach(([id])=>fracas.length&&Op.push(`Levar "${AJU.find(x=>x[0]===id)?.[1].toLowerCase()}" para ${lista(fracas.map(vaL))}.`));
 if(+a.livre>=60)Op.push('Seu tempo livre permite blocos maiores.');
 if((a.vida||[]).includes('igreja'))Op.push('A igreja pode ser apoio e companhia.');
 rot(a.dre,DRE).forEach(n=>T.push(`${n} foi fonte de estresse.`));
 if(a.ocq==='nao')T.push('Seu tempo não foi para onde você queria.');
 if(O.tot>O.cap0)T.push(`As metas pedem ${vH(O.tot)} por semana. Você tem ${vH(O.cap0)}.`);
 const dvs=FZ().dv.filter(d=>saldoDv(d)>0);if(dvs.length)T.push(`Dívidas em aberto: ${brl(dvs.reduce((s,d)=>s+saldoDv(d),0))}.`);
 /* relacoes entre respostas e registros */
 const dup=(a.ocu||[]).filter(k=>(a.dre||[]).includes(k));
 if(dup.length)rel_.push(['Tempo e estresse',`${lista(rot(dup,OCU))} ocupou seu tempo e também estressou.`]);
 C.filter(x=>x[1].length>1).slice(0,3).forEach(([c,l])=>rel_.push([`${CAU[c][0]} liga ${l.length} áreas`,`${lista(l.map(k=>vaN(k)))}. ${CAU[c][1]}`]));
 if((a.ocu||[]).includes('celular')&&f.some(k=>['fe','mente','corpo'].includes(k)&&N(k)<=3))rel_.push(['Celular e cuidado','O celular ocupou tempo. Fé, mente ou corpo pedem atenção.']);
 const so=D.comp(d=>d.y.sleep?d.y.sleep>=4:null,d=>d.y.mood);if(so)rel_.push(['Sono e humor',`Dormindo bem, seu humor foi ${nf(so[0])} de 5. Nos outros dias, ${nf(so[1])}.`]);
 const fe=D.comp(d=>d.y.grat||d.y.verso?true:d.y.mood?false:null,d=>d.y.mood);if(fe)rel_.push(['Gratidão e humor',`Com gratidão ou versículo: ${nf(fe[0])} de 5. Sem: ${nf(fe[1])}.`]);
 const hh=D.comp(d=>d.y.mood?d.y.mood>=4:null,d=>d.s.t?d.s.p*100:null);if(hh)rel_.push(['Humor e hábitos',`Em dias leves: ${Math.round(hh[0])}% dos hábitos. Nos outros: ${Math.round(hh[1])}%.`]);
 const qh={};D.dias.forEach(d=>(d.y.humores||[]).forEach(h=>qh[h]=(qh[h]||0)+1));const th=Object.entries(qh).sort((x,y)=>y[1]-x[1]).slice(0,3);
 if(th.length)rel_.push(['Seus humores em 30 dias',lista(th.map(([h,n])=>`${humI(h)[1].toLowerCase()} (${n})`))+'.']);
 /* semana sugerida: distribui as metas ativas pelos dias */
 const sem=Array.from({length:7},()=>({m:0,l:[]}));
 for(const p of O.L.filter(p=>p.ag&&p.hab)){const h=p.hab[1],fr=h.freq.t==='daily'?7:h.freq.n,min=h.type==='num'?h.target:15;
  [...sem.keys()].sort((x,y)=>sem[x].m-sem[y].m||x-y).slice(0,fr).forEach(i=>{sem[i].m+=min;sem[i].l.push(`${p.mom||'Horário livre'}: ${h.title}, ${min} min`)})}
 const tot=sem.reduce((s,d)=>s+d.m,0),DS=['Segunda','Terça','Quarta','Quinta','Sexta','Sábado','Domingo'];
 const sw_=[['Forças',S_],['Fraquezas',W],['Oportunidades',Op],['Ameaças',T]];
 return`<section class="an0"><div class="hx"><h2>Análise da sua rotina</h2><p class="m">Feita com suas respostas e registros.</p></div>
 <div class="swot">${sw_.map(([n,l],i)=>`<article class="s${i}"><h3>${n}</h3><ul>${l.map(x=>`<li>${esc(x)}</li>`).join('')||'<li class="m">Ainda sem dados.</li>'}</ul></article>`).join('')}</div>
 <div class="hx"><h2>Área por área</h2></div><div class="an1">${[...f].sort((x,y)=>N(x)-N(y)).map(k=>`<figure><img src="fotos/${vAa(r,k)[3]}.webp" alt="" loading="lazy"><figcaption><b>${esc(vaN(k))}</b><span class="bar"><i style="width:${N(k)*20}%"></i></span><small>${N(k)} de 5</small></figcaption></figure>`).join('')}</div>
 <div class="hx"><h2>Relações</h2></div><div class="an2">${rel_.map(([n,t])=>`<article class="cd0"><h3>${esc(n)}</h3><p>${esc(t)}</p></article>`).join('')||'<p class="m">Registre humor e sono por alguns dias para ver relações.</p>'}</div>
 <div class="hx"><h2>Como usar seu tempo</h2><p class="m">${tot?`${vH(tot)} por semana, divididos entre os dias.`:'Escolha metas que se repetem para ver a semana.'}</p></div>${tot?`<div class="an3">${sem.map((d,i)=>`<div><b>${DS[i]}</b><small>${d.m?vH(d.m):'Descanso'}</small>${d.l.map(x=>`<span>${esc(x)}</span>`).join('')}</div>`).join('')}</div>`:''}
 <div class="cd0 an4"><img src="fotos/agenda.webp" alt="" loading="lazy"><div><h2>Em perspectiva</h2><p>${tot?`Em um ano, são cerca de ${Math.round(tot*52/60)} horas no que importa. Isso é ${nf(Math.round(tot/(7*24*60)*1000)/10)}% da sua semana.`:'Um pouco por semana vira muito em um ano.'}</p>${fracas.length?`<p>Hoje ${lista(fracas.map(vaL))} ${fracas.length>1?'pedem':'pede'} mais cuidado. Subir um ponto já é avanço.</p>`:''}${fortes.length?`<p>Você não parte do zero. ${lista(fortes.map(k=>vaN(k)))} ${fortes.length>1?'estão':'está'} bem.</p>`:''}</div></div></section>`;
}

/* ---------- Registro no app ---------- */
MENU[0][2].push(['fe','Vida com Deus','book-heart']);ITENS.push(MENU[0][2].at(-1));
CARDS.splice(1,0,['fe','Versículo']);CARDS.splice(3,0,['grat','Gratidão e pedidos']);
VN.fe=V_fe;
const alimV=VN.alimentacao;
VN.alimentacao=()=>{const h=alimV(),i=h.indexOf('<div class="row wrap sp">');return h.slice(0,i)+pratoH()+'<h2 class="hx sec">Cardápio da semana</h2>'+h.slice(i)};
PF.pdF=()=>{const t=$('#pdI').value.trim();if(!t)return;pedidos().unshift({id:uid(),t,d:now(),ok:''});save('vida');render()};
Object.assign(NI,{tcQ(v,e){$('#tcL').innerHTML=tcList(e.value)}});
Object.assign(NA,{
huT(v){const d=diaW(day),l=d.humores??=[],i=l.indexOf(v);i<0?l.push(v):l.splice(i,1);if(l.length)d.mood=Math.round(l.reduce((s,h)=>s+humI(h)[3],0)/l.length);else delete d.mood;saveDay(day);navigator.vibrate?.(8);render()},
pdC(v){const p=pedidos().find(p=>p.id===v);p.ok=p.ok?'':now();save('vida');render()},
pdX(v){const o=clone(VD());VD().pedidos=pedidos().filter(p=>p.id!==v);save('vida');render();toast('Pedido excluído',undoP('vida',o))},
alD(v){const k=add(alD,+v);if(k<=now()){alD=k;render()}},
tcA(v){tcR=v;loadTaco().then(tcBusca).catch(()=>toast('Não consegui abrir a tabela TACO'))},
tcP(v){tcQtd(TACO[v])},tcM(){tcManual()},bcA(){bcAbrir()},
tcX(v){const d=diaW(alD),old=d.comida;d.comida=old.filter(x=>x.id!==v);saveDay(alD);render();toast('Item removido',()=>{d.comida=old;saveDay(alD);render()})},
mcM(){const m=VD().macro||{};ask('Minhas metas do dia',MC.map(([id,n,u])=>[id,`${n} em ${u}. Vazio, sem meta.`,'num',m[id]||'']),o=>{VD().macro=o;save('vida')})},
cardE(v){cardForm(v)},ccN(){ccForm()},dvE(v){dvForm(v)},catE(v){catEd(v)}});
