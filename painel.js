// Daily Planner: capa, menu, tela Hoje e telas novas. Carrega depois de crescer.js e antes de app.js.
'use strict';
/* Icones extras, somados em app.js */
const ICN={
'book-heart':'<path d="M16 8.2A2.22 2.22 0 0 0 13.8 6c-.8 0-1.4.3-1.8.9-.4-.6-1-.9-1.8-.9A2.22 2.22 0 0 0 8 8.2c0 .6.3 1.2.7 1.6A226.652 226.652 0 0 0 12 13a404 404 0 0 0 3.3-3.1 2.413 2.413 0 0 0 .7-1.7"/><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"/>',
'compass':'<path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"/><circle cx="12" cy="12" r="10"/>',
'mail':'<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
'pincel':'<path d="m14.6 17.9-10.7-2.9"/><path d="M18.4 2.6a2.1 2.1 0 0 1 3 3L17.4 9.6a.5.5 0 0 0 0 .7l.9 1a2.4 2.4 0 0 1 0 3.4l-.9.9a.5.5 0 0 1-.7 0L8.4 7.3a.5.5 0 0 1 0-.7l.9-.9a2.4 2.4 0 0 1 3.4 0l1 .9a.5.5 0 0 0 .7 0z"/><path d="M9 8c-1.8 2.7-4 3.5-6.6 4a.5.5 0 0 0-.3.8l7.3 8.9a1 1 0 0 0 1.2.2C12.8 20.4 16 16.8 16 15"/>',
'carro':'<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',
'porquinho':'<path d="M19 5c-1.5 0-2.8 1.4-3 2-3.5-1.5-11-.3-11 5 0 1.8 0 3 2 4.5V20h4v-2h3v2h4v-4c1-.5 1.7-1 2-2h2v-4h-2c0-1-.5-1.5-1-2V5z"/><path d="M2 9v1c0 1.1.9 2 2 2h1"/><path d="M16 11h.01"/>',
'bath':'<path d="M10 4 8 6"/><path d="M17 19v2"/><path d="M2 12h20"/><path d="M7 19v2"/><path d="M9 5 7.621 3.621A2.121 2.121 0 0 0 4 5v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"/>',
'music':'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
'flame':'<path d="M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4"/>',
'alca':'<path d="M9 6h.01M9 12h.01M9 18h.01M15 6h.01M15 12h.01M15 18h.01" stroke-width="2.4"/>',
'menu':'<path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/>',
'target':'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
'utensils':'<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',
'eye':'<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',
'eye-off':'<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/><path d="m3 3 18 18"/>'};
/* Dados novos: metas, revisoes do mes e do ano, cardapio */
PARTS.push('vida');
const plan1=newPlan;
newPlan=()=>({...plan1(),vida:{metas:[],rev:{},meal:{}}});
const VD=()=>S.p.vida;

/* ---------- Menu ---------- */
const MENU=[ // do uso diario ao eventual. O gesto de deslizar segue esta mesma ordem
['dia','Dia a dia',[['agenda','Agenda','calendar-days'],['tarefas','Tarefas','circle-check'],['habitos','Hábitos','list-checks'],['diario','Diário','notebook-pen']]],
['bem','Bem estar',[['saude','Saúde','heart'],['autocuidado','Autocuidado','sparkles'],['ciclo','Meu ciclo','flower-2']]],
['org','Organização',[['financas','Finanças','wallet'],['alimentacao','Alimentação','utensils'],['mercado','Compras','shopping-basket'],['casa','Casa','house'],['listas','Listas','list']]],
['plano','Planejamento',[['questionario','Questionário','compass'],['metas','Metas','target'],['revisao','Revisão','rotate-ccw'],['evolucao','Evolução','chart-no-axes-column'],['mural','Mural dos sonhos','images']]],
['des','Desenvolvimento',[['estudos','Estudos','graduation-cap'],['leitura','Leitura','book-open']]]];
const ITENS=MENU.flatMap(g=>g[2]);
const verM=k=>k==='ciclo'?P().cyOn:P().mods[k]!==false;
const PAI={rituais:'habitos',resumo:'habitos'};
const atual=k=>view===k||PAI[view]===k;
const nb=([k,n,i])=>`<button data-a="goM" data-v="${k}" ${atual(k)?'aria-current="page"':''} title="${n}">${ic(i)}<span>${n}</span></button>`;
function navH(){
 const g=MENU.map(([id,n,l])=>{const v=l.filter(x=>verM(x[0]));if(!v.length)return'';const on=P().grp?.[id]!==false||v.some(x=>atual(x[0]));return`<div class="gr"><button class="gh" data-a="grp" data-v="${id}" aria-expanded="${on}"><span>${n}</span>${ic(on?'chevron-up':'chevron-down')}</button>${on?v.map(nb).join(''):''}</div>`}).join('');
 const rail=['agenda','tarefas','habitos','diario','metas','financas','mural'].filter(verM).map(k=>nb(ITENS.find(x=>x[0]===k))).join('');
 const bar=['agenda','habitos'].filter(verM).map(k=>nb(ITENS.find(x=>x[0]===k)));
 const noBar=['hoje','agenda','habitos'].some(atual);
 return`<div class="nvL"><button class="lg0" data-a="cover" aria-label="Ver capa">${letra('lin')}</button>${nb(['hoje','Hoje','sun'])}<div class="nvS">${g}</div><div class="nvF">${nb(['ajustes','Ajustes','sliders-horizontal'])}${thB('ib')}</div></div>
 <div class="nvR"><button data-a="menu" title="Menu" aria-label="Abrir menu">${ic('menu')}</button>${nb(['hoje','Hoje','sun'])}${rail}<i></i>${nb(['ajustes','Ajustes','sliders-horizontal'])}</div>
 <div class="nvB">${nb(['hoje','Hoje','sun'])}${bar[0]||''}<button class="mais" data-a="fab" aria-label="Adicionar">${ic('plus')}</button>${bar[1]||''}<button data-a="menu" ${noBar?'':'aria-current="page"'}>${ic('menu')}<span>Menu</span></button></div>`;
}

/* ---------- Titulos e faixas com foto ---------- */
const ini=t=>`<span class="ini" aria-hidden="true">${t[0]}</span><span aria-hidden="true">${esc(t.slice(1))}</span>`;
const tit=t=>`<h1 class="tt0${t[0]==='Q'?' tq':''}" aria-label="${esc(t)}">${ini(t)}</h1>`;
/* Fundo e enfeite do topo. A escolha fica em prefs.fd, prefs.ef e prefs.fdT */
/* [id, nome, tamanho, enfeites que combinam, cor do veu sem moldura] */
const FUN=[['Neutros',[['liso','Liso','','laco perolas tulipas inicial'],['vichy','Vichy areia','352px','laco tulipas perolas clipe'],['vichycinza','Vichy cinza','352px','prata coracaoprata laco globo'],['listra','Listra areia','240px','clipe laco inicial estrela'],['toldo','Toldo areia','320px','alfinete concha laco clipe'],['dama','Xadrez areia','360px','halter cafe perolas prata'],['poa','Poá areia','300px','laco perolas margarida clipe'],['linho','Linho','256px','tulipas vela cafe inicial'],['lacos','Lacinhos areia','360px','laco perolas laco-rose vela'],['matelasse','Matelassê','360px','perolas batom laco coracaoprata'],['trico','Tricô','360px','vela cafe laco estrela'],['renda','Renda','auto 210px','inicial perolas laco tulipas'],['cetim','Cetim','cover','coracaoprata perolas globo laco'],['marmore','Mármore','cover','globo prata inicial halter']]],
['Rosé',[['rose','Vichy rosé','352px','laco-rose tulipas coracao perolas'],['listrarose','Listra rosé','240px','laco-rose cerejas batom concha'],['poarose','Poá rosé','300px','laco-rose perolas coracaoprata margarida'],['lacosrose','Lacinhos rosé','360px','laco-rose perolas batom coracao'],['coracoes','Corações','360px','coracao laco-rose cerejas batom'],['rosinhas','Rosinhas','320px','tulipas laco-rose perolas inicial'],['cetimrose','Cetim rosé','cover','batom perolas laco-rose coracaoprata']]],
['Azul',[['vichyazul','Vichy azul','352px','laco-azul margarida limao tulipas'],['azul','Listra azul','320px','laco-azul concha limao clipe'],['toldoazul','Toldo azul','320px','concha limao laco-azul estrela'],['poaazul','Poá azul','300px','laco-azul perolas margarida coracaoprata'],['lacosazul','Lacinhos azuis','360px','laco-azul perolas coracaoprata tulipas'],['hortensia','Hortênsias','390px','laco-azul tulipas perolas inicial'],['azulejo','Azulejo','240px','limao concha laco-azul inicial'],['conchas','Conchas','300px','concha perolas laco-azul estrela'],['cetimazul','Cetim azul','cover','coracaoprata laco-azul perolas globo']]],
['Verde e amarelo',[['salvia','Vichy sálvia','352px','matcha margarida laco tulipas'],['listrasalvia','Listra sálvia','240px','matcha tulipas clipe laco'],['margaridas','Margaridas','360px','margarida matcha laco limao'],['oliva','Oliveira','360px','matcha vela clipe tulipas'],['manteiga','Vichy manteiga','352px','limao margarida laco estrela'],['limoes','Limões','360px','limao laco-azul margarida clipe']]],
['Marcantes',[['vichycereja','Vichy cereja','352px','cerejas coracao laco-vinho laco'],['cerejas','Cerejas','360px','cerejas laco-vinho coracao batom'],['cereja','Listra cereja','240px','clipe laco estrela perolas','#6D1229'],['poacereja','Poá cereja','240px','perolas laco estrela batom','#7A1730'],['cetimvinho','Cetim vinho','cover','perolas estrela laco batom','#6A1329'],['tartan','Xadrez escocês','360px','estrela vela laco globo','#5A1624'],['onca','Onça','330px','onca batom estrela cafe'],['poacafe','Poá café','460px','cafe estrela laco perolas','#43281D'],['cafe','Vichy café','320px','cafe vela onca laco','#43281D']]],
['Natureza',[['mar','Mar','cover','concha perolas laco estrela'],['agua','Reflexos','cover','concha limao coracaoprata laco-azul'],['areia','Areia','cover','concha estrela perolas inicial']]]];
const FUNL=FUN.flatMap(g=>g[1]);
const ENF=[['laco','Laço de renda'],['laco-rose','Laço rosé'],['laco-azul','Laço azul'],['laco-vinho','Laço vinho'],['perolas','Pérolas'],['coracao','Coração cereja'],['coracaoprata','Coração prata'],['estrela','Estrela dourada'],['onca','Estrela onça'],['tulipas','Tulipas'],['margarida','Margarida'],['cerejas','Cerejas'],['limao','Limão'],['matcha','Matcha'],['cafe','Café gelado'],['concha','Concha'],['vela','Vela'],['batom','Batom'],['globo','Globo'],['halter','Halter'],['clipe','Clipe dourado'],['prata','Clipe prata'],['alfinete','Alfinete'],['inicial','Minha inicial'],['nada','Nenhum']];
/* Pares prontos: nome, fundo e enfeite */
const COMB=[['Clean girl','vichy','laco'],['Coquette','lacosrose','laco-rose'],['Old money','matelasse','perolas'],['Jardim','rosinhas','tulipas'],['Cereja','vichycereja','cerejas'],['Romance','coracoes','coracao'],['Riviera','toldoazul','concha'],['Amalfi','azulejo','limao'],['Primavera','margaridas','margarida'],['Matcha','salvia','matcha'],['Verão','manteiga','limao'],['Cafeteria','poacafe','cafe'],['Onça','onca','batom'],['Safari','cafe','onca'],['Bordô','cerejas','laco-vinho'],['Gala','cetimvinho','perolas'],['Céu azul','lacosazul','laco-azul'],['Cromado','cetim','coracaoprata'],['Disco','marmore','globo'],['Beleza','cetimrose','batom'],['Aconchego','trico','vela'],['Treino','dama','halter'],['Festas','tartan','estrela'],['Escritório','listra','clipe'],['Minimal','vichycinza','prata'],['Editorial','toldo','alfinete'],['Monograma','renda','inicial']];
const fdA=()=>FUNL.find(x=>x[0]===P().fd)||FUNL[1],efA=()=>(ENF.find(x=>x[0]===P().ef)||ENF[0])[0];
const fdS=([k,,z,,c])=>(k==='liso'?'':`background-image:url(fundos/${k}.webp);background-size:${z};`)+(c?`--vb:${c};--vi:#FFFDFA`:'');
const enfe=(k=efA())=>k==='nada'?'':k==='inicial'?`<span class="enf ei" aria-hidden="true">${esc((P().name.trim()[0]||'D').toUpperCase())}</span>`:`<img class="enf" src="fundos/e-${k}.webp" alt="" loading="lazy">`;
const topo=(b='')=>{const f=fdA();return`<div class="hero fdo ${P().fdM===false?f[0]==='liso'?'':'sem':'est'}" style="${fdS(f)}"><span class="plc">${letra('lin')}</span>${enfe()}${b}</div>`};
const ban=(v,t,s='',b='')=>{const f=fdA(),e=P().fdT!==false&&f[0]!=='liso';return`<header class="bn ${e?'est':''}">${e?`<div class="fdo fxa" style="${fdS(f)}">${enfe()}</div>`:''}<div class="bnT">${tit(t)}${s?`<p class="m">${esc(s)}</p>`:''}${b?`<div class="row wrap">${b}</div>`:''}</div></header>`};
/* Janela de personalizar: combinacoes, fundos e enfeites */
let fdV='comb';
const enB=k=>pr('fdE','ef='+k,efA()===k,`<i>${enfe(k)}</i><span>${ENF.find(x=>x[0]===k)[1]}</span>`,'');
const fdW=(k,n,on)=>`<button type="button" class="sw" role="switch" data-a="fdE" data-v="${k}=${on?'':1}" aria-checked="${on}"><span>${n}</span><i></i></button>`;
const fdL=()=>fdV==='comb'?`<button class="btn o" data-a="fdR">${ic('sparkles')}Sortear uma combinação</button><div class="fdg cbg">${COMB.map(([n,f,e])=>pr('fdC',f+'|'+e,fdA()[0]===f&&efA()===e,`<i style="${fdS(FUNL.find(x=>x[0]===f))}">${enfe(e)}</i><span>${n}</span>`,'')).join('')}</div>`
:fdV==='fun'?FUN.map(([g,l])=>`<h3>${g}</h3><div class="fdg">${l.map(f=>pr('fdE','fd='+f[0],fdA()[0]===f[0],`<i style="${fdS(f)}"></i><span>${f[1]}</span>`,'')).join('')}</div>`).join('')
:`<h3>Combinam com ${esc(fdA()[1])}</h3><div class="fdg efg">${fdA()[3].split(' ').map(enB).join('')}</div><h3>Todos</h3><div class="fdg efg">${ENF.map(x=>enB(x[0])).join('')}</div>`;
const fdH=()=>`<div class="fdt"><button class="ib x0" data-a="close" aria-label="Fechar">${ic('x')}</button><h2>Personalize o topo</h2><div class="fdp">${topo()}</div><div class="seg">${[['comb','Combinações'],['fun','Fundos'],['enf','Enfeites']].map(([k,n])=>pr('fdN',k,fdV===k,n,'')).join('')}</div></div><div class="fdl">${fdL()}</div><div class="fdf">${fdW('fdM','Moldura no nome',P().fdM!==false)}${fdW('fdT','Usar em todas as abas',P().fdT!==false)}<button class="btn" data-a="close">Pronto</button></div>`;
/* Atualiza so o que mudou, sem piscar nem perder a rolagem */
function fdU(){save();render();const d=$('#dlg');if(!d.open)return;d.querySelector('.fdp').innerHTML=topo();d.querySelectorAll('[aria-pressed]').forEach(b=>{const v=b.dataset.v,a=b.dataset.a;if(a==='fdE')b.setAttribute('aria-pressed',v==='fd='+fdA()[0]||v==='ef='+efA());if(a==='fdC')b.setAttribute('aria-pressed',v===fdA()[0]+'|'+efA())});d.querySelectorAll('.fdf .sw').forEach(b=>{const k=b.dataset.v.split('=')[0],on=P()[k]!==false;b.setAttribute('aria-checked',on);b.dataset.v=k+'='+(on?'':1)})}

/* ---------- Agua ---------- */
const aguaH=()=>live().find(h=>h.type==='num'&&h.unit==='L'&&h.status!=='paused');
const aguaM=()=>aguaH()?.target||P().aguaM||2,aguaU=()=>P().aguaU||.25;
const aguaV=k=>{const h=aguaH();return(h?LG(k)[h.id]?.v:DY(k).agua)||0};
const dois=n=>Math.round(n*1000)/1000;
function aguaS(v){v=Math.max(0,dois(v));const h=aguaH(),was=aguaV(day)>=aguaM();if(h)setLog(h,day,v);else{(mon(day).days[day]??={}).agua=v;saveDay(day)}navigator.vibrate?.(8);render();if(!was&&v>=aguaM()){toast('Meta de água completa');atEl($('.agC'),14)}}
const copo=f=>`<svg viewBox="0 0 32 40" aria-hidden="true"><path class="ga" d="M5 4h22l-3 30a3 3 0 0 1-3 2.7H11A3 3 0 0 1 8 34z"/>${f?`<path class="gf" style="clip-path:inset(${Math.round((1-f)*74+14)}% 0 0 0)" d="M5 4h22l-3 30a3 3 0 0 1-3 2.7H11A3 3 0 0 1 8 34z"/>`:''}</svg>`;
function aguaC(){
 const v=aguaV(day),M=aguaM(),U=aguaU(),n=Math.min(14,Math.max(1,Math.ceil(M/U-1e-6))),c=v/U,m=monday(day);
 return`<section class="cd0 ag1" data-c0="agua"><div class="cdH"><h2>Água</h2><button class="ib" data-a="agM" aria-label="Ajustar meta de água">${ic('sliders-horizontal')}</button></div><p class="agN"><b>${nf(v)}</b> de ${nf(M)} L <span class="m">${v>=M?'Meta completa':`${nf(Math.ceil((M-v)/U-1e-6))} ${Math.ceil((M-v)/U-1e-6)>1?'copos':'copo'} para a meta`}</span></p>
 <div class="agC" style="--n:${n>8?Math.ceil(n/2):n}" role="group" aria-label="Copos de água">${Array.from({length:n},(_,i)=>`<button data-a="agT" data-n="${i+1}" aria-pressed="${c>=i+1-1e-6}" aria-label="${i+1} ${i?'copos':'copo'}">${copo(Math.max(0,Math.min(1,c-i)))}</button>`).join('')}</div>
 <div class="agS"><button class="ib bd" data-a="agA" data-v="-1" ${v?'':'disabled'} aria-label="Tirar um copo">${ic('minus')}</button><button class="btn" data-a="agA" data-v="1">${ic('plus')}${nf(U*1000)} ml</button><div class="agD" aria-hidden="true">${[0,1,2,3,4,5,6].map(i=>{const k=add(m,i);return`<span class="${k===day?'on':''}"><i><u style="height:${Math.min(100,aguaV(k)/M*100)}%"></u></i>${WD[dt(k).getDay()]}</span>`}).join('')}</div></div></section>`;
}

/* ---------- Capa ---------- */
function capaC(o={}){
 const f={...P(),...o},p=PAL.find(x=>x.id===f.pal)||PAL[0],t=f.cTone,a=p.id==='grafite';
 return t==='profundo'?[a?'#8D8983':mix(p.d,p.a,.2),a?'#FBFAF7':mix(p.s,'#FFFFFF',.4)]:t==='medio'?[a?'#E3DFD8':mix(p.a,p.s,.55),a?'#67635E':p.d]:[a?'#F6F4F0':mix(p.s,p.a,.08),a?'#77736D':p.d];
}
/* Versao pequena, para o perfil e o primeiro acesso */
function book(o={}){const f={...P(),...o},[b,i]=capaC(o);return`<span class="bkn" style="--cb:${b};--ci:${i}"><span class="bkI"><span class="ls"></span>${letra('ret')}${f.name?`<span class="nm">${esc(f.name)}</span>`:''}</span></span>`}
const TON2=[['claro','Off white'],['medio','Areia clara'],['profundo','Cinza']];
const coverPick=()=>`<div class="covs c3">${TON2.map(([k,n])=>pr('setP','cTone='+k,P().cTone===k,book({cTone:k})+n,'')).join('')}</div>`;
const anoC=()=>{const d=new Date();return d.getFullYear()+(d.getMonth()===11?1:0)};
function capaH(){
 const[b,i]=capaC(),n=P().name.trim();
 return`<div class="cap0" role="button" tabindex="0" aria-label="Daily Planner. Abrir" style="--cb:${b};--ci:${i}"><span class="ls"></span>${letra('ret').replace('<svg','<svg preserveAspectRatio="none"')}${letra('pai')}<div class="cpF"><em>${esc(P().cSub||(n?'Planner de '+n:'Planner pessoal'))}</em><span>${anoC()}</span><i aria-hidden="true">${esc((n[0]||'D').toUpperCase())}</i></div></div>`;
}

/* ---------- Hoje ---------- */
const hi0=()=>{const h=new Date().getHours();return h<5?'Boa noite':h<12?'Bom dia':h<18?'Boa tarde':'Boa noite'};
const emQ=(e,k)=>{const n=diff(now(),k)*1440+mins(e.a)-nowM();return n<=0?'agora':n<60?`em ${n} min`:n<1440?`em ${dur(n)}`:rel(k).toLowerCase()};
const cd=(k,t,i,v,b,c='')=>`<section class="cd0 ${c}" data-c0="${k}"><div class="cdH"><h2>${t}</h2>${v?`<button class="ib" data-a="goM" data-v="${v}" aria-label="Abrir ${t}">${ic('chevron-right')}</button>`:''}</div>${b}</section>`;
const CARDS=[['relogio','Relógio'],['seguir','A seguir'],['agenda','Agenda de hoje'],['tarefas','Tarefas'],['rotina','Rotina do dia'],['semana','Hábitos da semana'],['diario','Diário'],['agua','Água'],['metas','Metas'],['dinheiro','Finanças'],['ciclo','Meu ciclo'],['quadro','Mural dos sonhos']];
const ordC=()=>{const b=CARDS.map(c=>c[0]),s=(P().ord||[]).filter(k=>b.includes(k));if(!s.length)return b;b.forEach((k,i)=>{if(!s.includes(k))s.splice(i,0,k)});return s};
const verC=k=>P().cd?.[k]!==false;
const rosto=n=>`<svg class="i rs0" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M9 9.6v.01M15 9.6v.01"/><path d="${['M8 16.6c2-2.6 6-2.6 8 0','M8.4 16c2-1.3 5.2-1.3 7.2 0','M8.5 15.4h7','M8.2 14.6c2 1.9 5.6 1.9 7.6 0','M7.6 14c1.6 4 7.2 4 8.8 0z'][n-1]}"/></svg>`;
const humor=()=>`<div class="hum" role="group" aria-label="Humor">${NIV.mood[1].map((w,i)=>`<button data-a="lv" data-v="mood" data-n="${i+1}" aria-pressed="${DY(day).mood===i+1}" aria-label="${w}">${rosto(i+1)}<span>${w}</span></button>`).join('')}</div>`;
const vazio=(t,a,v,b)=>`<p class="m vz">${t}</p>${b?`<button class="lk" data-a="${a}" data-v="${v}">${ic('plus')}${b}</button>`:''}`;
const progM=m=>m.ok?1:m.st?.length?m.st.filter(s=>s.d).length/m.st.length:(m.p||0)/100;
const metaA=()=>VD().metas.filter(m=>!m.ok).sort((a,b)=>(b.star?1:0)-(a.star?1:0)||(a.k||'9').localeCompare(b.k||'9'));
function semanaT(hs){
 const m=monday(now()),ds=[0,1,2,3,4,5,6].map(i=>add(m,i)),td=now();
 return`<div class="sw0" role="table" aria-label="Hábitos da semana"><div role="row" class="sh1"><span role="columnheader"></span>${ds.map(k=>`<span role="columnheader" class="${k===td?'on':''}">${WD[dt(k).getDay()]}<b>${dt(k).getDate()}</b></span>`).join('')}</div>${hs.map(h=>`<div role="row"><span role="rowheader">${esc(h.title)}</span>${ds.map(k=>{const ok=!!LG(k)[h.id]?.d,q=h.freq.t==='week'||due(h,k);return`<span role="cell"><button data-a="hw" data-v="${h.id}" data-n="${k}" aria-pressed="${ok}" class="${q?'':'no'}" ${k>td?'disabled':''} aria-label="${esc(h.title)}, ${esc(fmt(k,{weekday:'long'}))}"><i>${ic('check')}</i></button></span>`}).join('')}</div>`).join('')}</div>`;
}
function V_hoje(){
 const td=now();day=td;const nx=mOn('agenda')&&nextEv(),ev=mOn('agenda')?evs(td):[],o=mOn('tarefas')?open_():[],tk=o.filter(t=>t.due&&t.due<=td).sort(byP),feitas=mOn('tarefas')?T_().filter(t=>t.done===td):[],st=dayStat(td),y=DY(td),hs=dayList(td),nw=new Date(),q=P().wallHome&&mainBoard(),bl=mOn('financas')?dueBills(3):[],ms=metaA(),R=streak();
 const C={
 relogio:()=>`<section class="ck0" data-c0="relogio" aria-label="Relógio"><div><b id="ckH">${String(nw.getHours()).padStart(2,'0')}</b></div><div><b id="ckM">${String(nw.getMinutes()).padStart(2,'0')}</b></div><p><span>${esc(cap(fmt(td,{weekday:'long'})))}</span><span>${esc(fmt(td,{day:'numeric',month:'long'}))}</span></p></section>`,
 seguir:()=>{const p=st.rest?1:st.p;return`<section class="sg0" data-c0="seguir"><div class="rg2" role="img" aria-label="${st.d} de ${st.t} hábitos hoje"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44"/><circle id="rg" data-p="${p}" cx="50" cy="50" r="44" stroke-dasharray="276.5" stroke-dashoffset="${276.5*(1-p)}" ${p?'':'style="stroke:none"'}/></svg><b>${Math.round(p*100)}%</b></div><button data-a="${nx?'toEv':'ev'}" data-v="${nx?nx.k:''}" data-n="${td}"><span>A seguir</span><strong>${nx?esc(nx.e.title):'Agenda livre'}</strong><small>${nx?`${nx.k===td?'':cap(rel(nx.k))+', '}${nx.e.a}${nx.k===td?', <span id="nxq">'+emQ(nx.e,nx.k)+'</span>':''}`:'Toque para marcar algo'}</small></button></section>`},
 agenda:()=>mOn('agenda')?cd('agenda','Agenda de hoje','','agenda',ev.length?`<ul class="ag0">${ev.map(e=>`<li><button data-a="ev" data-v="${e.id}" data-n="${td}" class="${!e.all&&e.b<=hhmm(nowM())?'ja':''}"><small>${e.all?'Dia todo':e.a}</small><i style="background:${areaC(e.area)}"></i><span>${esc(e.title)}</span></button></li>`).join('')}</ul>`:vazio('Nenhum compromisso hoje.','ev','','Compromisso')):'',
 tarefas:()=>mOn('tarefas')?cd('tarefas','Tarefas','','tarefas',`<ul class="tk1">${[...tk.slice(0,6),...feitas.slice(0,3)].map(t=>`<li class="${t.done?'ok':''}"><button class="ck" data-a="tkC" data-v="${t.id}" aria-pressed="${!!t.done}" aria-label="${esc(t.title)}"><i>${ic('check')}</i></button><button data-a="tk" data-v="${t.id}">${esc(t.title)}${t.due<td&&!t.done?`<small>${esc(rel(t.due))}</small>`:''}</button></li>`).join('')}</ul>${tk.length>6?`<button class="lk" data-a="goM" data-v="tarefas">Mais ${tk.length-6}</button>`:''}<form id="tqH" class="ad0"><input id="tqHi" data-i="none" maxlength="120" aria-label="Nova tarefa" placeholder="Nova tarefa para hoje"><button class="ib" aria-label="Adicionar tarefa">${ic('plus')}</button></form>`):'',
 rotina:()=>cd('rotina','Rotina do dia','','habitos',y.mode==='pausa'?`<p class="m vz">Hoje é dia de pausa. Descanse.</p>`:hs.length?`<div class="rt0">${MOM.map(([id,n,i])=>[n,i,hs.filter(h=>h.time===id&&(y.mode!=='leve'||h.anchor||LG(td)[h.id]))]).filter(x=>x[2].length).map(([n,i,l])=>`<div><h3>${ic(i)}${n}</h3>${l.map(h=>`<button data-a="${h.type==='scale'&&!LG(td)[h.id]?'goM':'check'}" data-v="${h.type==='scale'&&!LG(td)[h.id]?'habitos':h.id}" aria-pressed="${!!LG(td)[h.id]?.d}"><i>${ic('check')}</i><span>${esc(h.title)}</span></button>`).join('')}</div>`).join('')}</div>`:vazio('Monte sua rotina com poucos hábitos.','goM','rituais','Escolher hábitos'),'lar'),
 semana:()=>{const l=live().filter(h=>h.status!=='paused'&&h.freq.t!=='fase').sort((a,b)=>(b.anchor?1:0)-(a.anchor?1:0)).slice(0,7);return l.length?cd('semana','Hábitos da semana','','habitos',semanaT(l),'lar'):''},
 agua:()=>aguaC(),
 quadro:()=>P().wallHome?cd('quadro','Mural dos sonhos','','mural',q?.cv?`<button class="cvP" data-a="goM" data-v="mural" aria-label="Abrir o mural">${cvView(q,false)}</button>`:q&&!q.items.every(i=>i.s.startsWith('art:'))?`<button class="mz m${Math.min(6,q.items.length)}" data-a="goM" data-v="mural" aria-label="Abrir o mural">${q.items.slice(0,6).map(i=>img(i.s,i.c)).join('')}</button>`:`<button class="mz m6" data-a="goM" data-v="mural" aria-label="Montar meu mural">${[['aviao','50% 50%'],['praia','50% 60%'],['banho','50% 70%'],['panqueca','50% 60%'],['hotel','50% 60%'],['estudo','50% 60%']].map(([f,p])=>`<img src="fotos/${f}.webp" style="object-position:${p}" alt="" loading="lazy">`).join('')}</button>`,'lar'):'',
 diario:()=>verM('diario')?cd('diario','Diário','','diario',`${humor()}<label>Gratidão de hoje<textarea id="gr0" data-i="dj" data-v="grat" placeholder="Uma linha já basta">${esc(y.grat)}</textarea></label>`):'',
 metas:()=>verM('metas')?cd('metas','Metas','','metas',ms.length?`<ul class="mt0">${ms.slice(0,3).map(m=>`<li><button data-a="goM" data-v="metas"><span>${m.star?ic('star'):''}${esc(m.n)}</span><b>${Math.round(progM(m)*100)}%</b><i class="bar"><i style="width:${progM(m)*100}%"></i></i></button></li>`).join('')}</ul>`:vazio('O que você quer viver neste ano?','ms','','Primeira meta')):'',
 dinheiro:()=>finCard()?`<div data-c0="dinheiro">${finCard()}</div>`:'',
 ciclo:()=>cycCard()?`<div class="cd0" data-c0="ciclo">${cycCard()}</div>`:''};
 const col=l=>`<div class="cl0">${ordC().filter(k=>l.includes(k)&&verC(k)).map(k=>C[k]()).join('')}</div>`;
 return`${topo(`<button class="fdb" data-a="fdM" aria-label="Personalizar o topo">${ic('pincel')}</button>`)}
 <header class="oi"><div><p class="m">${esc(cap(fmt(td,{weekday:'long',day:'numeric',month:'long'})))}</p><h1>${hi0()}, <em>${esc(P().name)}</em></h1></div><p class="m">${[R>1?`${R} dias seguidos`:'',bl.length?`${bl.length} ${bl.length>1?'contas vencem':'conta vence'} em breve`:''].filter(Boolean).join('. ')}</p></header>
 ${virH()}
 <style>@media(max-width:700px){${ordC().map((k,i)=>`[data-c0=${k}]{order:${i}}`).join('')}}</style><div class="dash">${col(['relogio','agenda','tarefas'])}${col(['seguir','rotina','semana','quadro'])}${col(['diario','agua','metas','dinheiro','ciclo'])}</div>`;
}
function tique(){
 if(view!=='hoje'||document.hidden)return;const d=new Date(),h=$('#ckH'),m=$('#ckM'),q=$('#nxq');
 if(m&&m.textContent!==String(d.getMinutes()).padStart(2,'0')){h.textContent=String(d.getHours()).padStart(2,'0');m.textContent=String(d.getMinutes()).padStart(2,'0');const n=nextEv();if(q&&n&&n.k===now())q.textContent=emQ(n.e,n.k);else if(q)soft()}
}
setInterval(()=>{try{tique()}catch{}},5000);

/* ---------- Diario ---------- */
function V_diario(){
 const y=DY(day),td=now(),l=[];for(let i=1;i<=120&&l.length<20;i++){const k=add(td,-i),d=DY(k);if(k!==day&&(d.grat||d.win||d.note))l.push([k,d])}
 return ban('diario','Diário','Só seu. Uma linha por dia já conta.')+`<div class="row an"><button class="ib" data-a="djM" data-v="-1" aria-label="Dia anterior">${ic('chevron-left')}</button><h2>${esc(day===td?'Hoje':cap(fmt(day,{weekday:'long',day:'numeric',month:'long'})))}</h2><button class="ib" data-a="djM" data-v="1" ${day===td?'disabled':''} aria-label="Próximo dia">${ic('chevron-right')}</button></div>
 <div class="two"><section class="g">${humor()}<label>Gratidão<textarea id="dj1" data-i="dj" data-v="grat" placeholder="O que fez bem hoje">${esc(y.grat)}</textarea></label><label>Vitória do dia<textarea id="dj2" data-i="dj" data-v="win" placeholder="Pequena também vale">${esc(y.win)}</textarea></label><label>Como foi o dia<textarea id="note" data-i="note" style="min-height:170px" placeholder="Escreva sem revisar">${esc(y.note)}</textarea></label><p class="m">Salvo enquanto você escreve.</p></section>
 <section class="g" style="gap:26px"><div class="cd0"><h2 class="hx">Como você está</h2>${['energy','sleep','skin'].map(lvRow).join('')}</div><div><h2 class="hx">Páginas anteriores</h2>${l.map(([k,d])=>`<button class="pgA" data-a="djG" data-v="${k}"><span class="dy"><b>${dt(k).getDate()}</b>${esc(fmt(k,{month:'short'}).replace('.',''))}</span><span>${esc((d.note||d.grat||d.win).slice(0,140))}</span></button>`).join('')||'<p class="m">Suas páginas aparecem aqui.</p>'}</div></section></div>`;
}

/* ---------- Metas ---------- */
const HZ=[['mes','Este mês'],['ano','Este ano'],['vida','Longo prazo']];
const metaC=m=>`<article class="cd0 mtc ${m.star?'st0':''}"><div class="row sp"><button class="n0" data-a="ms" data-v="${m.id}"><h2>${esc(m.n)}</h2><span class="m">${[m.star?'Prioridade':'',m.k?'Até '+fmt(m.k,{day:'numeric',month:'short',year:'numeric'}).replace(/\./g,''):''].filter(Boolean).join('. ')}</span></button><b class="pc0">${Math.round(progM(m)*100)}%</b></div>${m.rs?`<p class="vrs">${esc(m.rs)}</p>`:''}${m.se&&!m.ok?`<p class="m vse">${esc(m.se)}</p>`:''}<div class="bar"><i style="width:${progM(m)*100}%"></i></div>${m.st?.length?`<ul>${m.st.map((s,i)=>`<li class="${s.d?'ok':''}"><button class="mi" data-a="msS" data-v="${m.id}" data-n="${i}" aria-pressed="${!!s.d}"><i>${ic('check')}</i><span>${esc(s.t)}</span></button></li>`).join('')}</ul>`:!m.ok?`<div class="row"><button class="ib bd" data-a="msP" data-v="${m.id}" data-n="-10" aria-label="Diminuir">${ic('minus')}</button><button class="ib bd" data-a="msP" data-v="${m.id}" data-n="10" aria-label="Avançar">${ic('plus')}</button></div>`:''}<button class="lk" data-a="msO" data-v="${m.id}">${m.ok?'Reabrir':'Concluir meta'}</button></article>`;
function V_metas(){
 const l=metaA(),f=VD().metas.filter(m=>m.ok);
 return ban('metas','Metas','Poucas metas, passos claros.',`<button class="btn" data-a="ms">${ic('plus')}Meta</button>`)+(verM('questionario')&&virOk()&&!vOk(VR())?`<button class="vhj" data-a="goM" data-v="questionario"><span><small>${VNOME}</small><b>Não sabe por onde começar?</b><span class="m">Responda às perguntas e receba metas prontas.</span></span><em>Abrir${ic('chevron-right')}</em></button>`:'')+(verM('questionario')&&virOk()?florM():'')+(HZ.map(([h,n])=>{const x=l.filter(m=>m.h===h);return x.length?`<section class="sec1"><h2 class="hx">${n}</h2><div class="mtg">${x.map(metaC).join('')}</div></section>`:''}).join('')||nada('Comece por uma meta','Divida em passos pequenos e acompanhe aqui.',`<button class="btn" data-a="ms">${ic('plus')}Primeira meta</button>`))+(mOn('financas')?metas().replace('<h2>Metas</h2>','<h2>Metas de dinheiro</h2>'):'')+(f.length?`<details class="sec"><summary class="lk">Concluídas, ${f.length}</summary><div class="mtg gap">${f.map(metaC).join('')}</div></details>`:'');
}

/* ---------- Revisao: semana, mes e ano ---------- */
let rvP='semana',rvO=0;
const RQ={semana:QST,mes:['Qual foi o melhor momento do mês?','O que avançou nas minhas metas?','O que pesou e pode sair?','Qual é o foco do próximo mês?'],ano:['O que marcou este ano?','O que eu aprendi?','O que deixo para trás?','O que quero viver no próximo ano?','Quais são as três prioridades?']};
function rvR(){
 const t=now();if(rvP==='semana'){const a=add(monday(t),7*rvO);return{id:a,a,z:add(a,6),n:`Semana de ${fmt(a,{day:'numeric',month:'long'})}`}}
 if(rvP==='mes'){const m=mAdd(t.slice(0,7),rvO);return{id:m,a:m+'-01',z:m+'-'+mEnd(m),n:cap(fmt(m+'-01',{month:'long',year:'numeric'}))}}
 const y=String(+t.slice(0,4)+rvO);return{id:y,a:y+'-01-01',z:y+'-12-31',n:y};
}
const rvD=(r,w)=>rvP==='semana'?(w?S.main.reviews[r.id]??={}:S.main.reviews[r.id]||{}):(w?VD().rev[r.id]??={}:VD().rev[r.id]||{});
function V_revisao(){
 const r=rvR(),d=rvD(r),e=r.z<now()?r.z:now(),hs=live(),c=rate(hs,r.a,e),ta=T_().filter(t=>t.done&&t.done>=r.a&&t.done<=e).length,mt=VD().metas.filter(m=>m.ok&&m.ok>=r.a&&m.ok<=e).length;let dd=0;for(let k=r.a;k<=e;k=add(k,1)){const y=DY(k);if(y.grat||y.note||y.win)dd++}
 return ban('revisao','Revisão','Olhe para trás com calma. Ajuste o que vem.')+`<div class="row wrap sp"><div class="seg">${[['semana','Semana'],['mes','Mês'],['ano','Ano']].map(([k,n])=>pr('rvP',k,rvP===k,n,'')).join('')}</div><div class="row an" style="margin:0"><button class="ib" data-a="rvO" data-v="-1" aria-label="Anterior">${ic('chevron-left')}</button><h2>${esc(r.n)}</h2><button class="ib" data-a="rvO" data-v="1" ${rvO?'':'disabled'} aria-label="Próximo">${ic('chevron-right')}</button></div></div>
 <div class="nm4"><div><b>${c==null?'0%':pct(c)}</b><span class="m">dos hábitos</span></div><div><b>${ta}</b><span class="m">${ta===1?'tarefa feita':'tarefas feitas'}</span></div><div><b>${mt}</b><span class="m">${mt===1?'meta concluída':'metas concluídas'}</span></div><div><b>${dd}</b><span class="m">${dd===1?'dia no diário':'dias no diário'}</span></div></div>
 ${rvP==='semana'&&metaA().some(m=>m.rs)?`<section class="vrv"><h2>Suas resoluções</h2><p class="m">Releia antes de começar a semana.</p>${metaA().filter(m=>m.rs).slice(0,6).map(m=>`<p class="vrs">${esc(m.rs)}</p>`).join('')}</section>`:''}
 <div class="two"><section class="g">${RQ[rvP].map((q,i)=>`<label>${q}<textarea id="rq${i}" data-i="rv2" data-v="${i}">${esc(d[i])}</textarea></label>`).join('')}<p class="m">Salvo enquanto você escreve.</p></section>
 <section><div class="row sp hx"><h2>Temporadas</h2><button class="btn o" data-a="season">${ic('plus')}Nova</button></div>${S.main.seasons.map(s=>{const d=diff(s.start,now())+1;return`<div class="ins"><div class="g" style="gap:6px"><h3>${esc(s.title)}</h3><span class="m">${d>s.days?'Concluída':d<1?'Começa em '+esc(fmt(s.start,{day:'numeric',month:'long'})):`Dia ${d} de ${s.days}`}. ${s.areas.map(a=>esc(areaN(a))).join(' e ')}</span><div class="bar"><i style="width:${Math.max(0,Math.min(100,d/s.days*100))}%"></i></div></div><button class="ib" data-a="season" data-v="${s.id}" aria-label="Editar ${esc(s.title)}">${ic('pencil')}</button></div>`}).join('')||'<p class="m">Foque até 3 áreas por 30, 60 ou 90 dias.</p>'}</section></div>`;
}

/* ---------- Alimentacao ---------- */
let alO=0;const RF=[['c','Café da manhã'],['a','Almoço'],['l','Lanche'],['j','Jantar']];
function V_alim(){
 day=now();const m=add(monday(now()),7*alO),ds=[0,1,2,3,4,5,6].map(i=>add(m,i)),ml=VD().meal,g=aguaC();
 return ban('alimentacao','Alimentação','O cardápio da semana em uma tela.',mOn('mercado')?`<button class="btn o" data-a="goM" data-v="mercado">${ic('shopping-basket')}Abrir compras</button>`:'')+`<div class="row wrap sp"><div class="row an" style="margin:0"><button class="ib" data-a="alO" data-v="-1" aria-label="Semana anterior">${ic('chevron-left')}</button><h2>${esc(fmt(m,{day:'numeric',month:'short'}).replace('.',''))} a ${esc(fmt(add(m,6),{day:'numeric',month:'short'}).replace('.',''))}</h2><button class="ib" data-a="alO" data-v="1" aria-label="Próxima semana">${ic('chevron-right')}</button></div><button class="lk" data-a="alC">${ic('copy')}Repetir a semana anterior</button></div>
 <div class="al0">${ds.map(k=>`<section class="${k===now()?'td':''}"><h3>${esc(cap(fmt(k,{weekday:'long'}).split('-')[0]))} <span class="m">${dt(k).getDate()}</span></h3>${RF.map(([r,n])=>`<label>${n}<textarea rows="1" id="ml${k}${r}" data-i="ml" data-v="${k}:${r}" maxlength="140">${esc(ml[k]?.[r])}</textarea></label>`).join('')}</section>`).join('')}</div>
 <div class="two sec">${mOn('mercado')?`<section><h2 class="hx">Falta comprar algo?</h2><form id="mqA" class="qa"><input id="mqAi" data-i="none" maxlength="600" aria-label="Itens para a lista de compras" placeholder="Salmão, arroz, tomate"><button class="btn" aria-label="Adicionar às compras">${ic('plus')}</button></form><p class="m gap">Vai direto para Compras.</p></section>`:''}${g}</div>`;
}

/* ---------- Autocuidado e leitura ---------- */
const MIMO=[['banho','Banho demorado','bath'],['pele','Skincare com calma','sparkles'],['vela','Vela acesa','flame'],['cha','Chá quentinho','coffee'],['musica','Playlist favorita','music'],['leitura','Um capítulo','book-open'],['along','Alongar o corpo','leaf'],['dormir','Dormir mais cedo','moon']];
const CAR=['Você merece essa pausa.','Descansar também é produtivo.','Um carinho por dia já conta.','Vá no seu tempo.','Seja gentil com você hoje.','Pequenos cuidados mudam o dia.','Hoje, menos cobrança.'];
function V_auto(){
 day=now();const l=dayList(day).filter(h=>['pele','sono','mente'].includes(h.area)),d=l.filter(h=>LG(day)[h.id]?.d).length,mi=DY(day).mimo||[];let sm=0;for(let i=0;i<7;i++)sm+=(DY(add(monday(day),i)).mimo||[]).length;
 return ban('autocuidado','Autocuidado',CAR[dt(day).getDay()],`<button class="btn" data-a="cat" data-v="pele">${ic('plus')}Cuidado</button>`)+(l.length?`<section><div class="row sp hx"><h2>Meus cuidados</h2>${l.length?`<span class="m">${d} de ${l.length} hoje</span>`:''}</div>${MOM.map(([id,n,i])=>[n,i,l.filter(h=>h.time===id)]).filter(x=>x[2].length).map(([n,i,x])=>`<div class="grp"><h2>${ic(i)}${n}</h2><div class="hs">${x.map(hRow).join('')}</div></div>`).join('')||'<p class="m">Escolha um kit pronto para começar.</p>'}</section><section class="sec"><div class="row sp hx"><h2>Mimos de hoje</h2><span class="m">${sm?`${sm} nesta semana`:'Escolha um'}</span></div><div class="mim">${MIMO.map(([k,n,i])=>`<button data-a="mim" data-v="${k}" aria-pressed="${mi.includes(k)}"><i>${ic(i)}</i><span>${n}</span><u>${ic('heart')}</u></button>`).join('')}</div></section>`:`<section><div class="row sp hx"><h2>Mimos de hoje</h2><span class="m">${sm?`${sm} nesta semana`:'Escolha um'}</span></div><div class="mim">${MIMO.map(([k,n,i])=>`<button data-a="mim" data-v="${k}" aria-pressed="${mi.includes(k)}"><i>${ic(i)}</i><span>${n}</span><u>${ic('heart')}</u></button>`).join('')}</div></section><section class="sec"><div class="row sp hx"><h2>Meus cuidados</h2>${l.length?`<span class="m">${d} de ${l.length} hoje</span>`:''}</div>${MOM.map(([id,n,i])=>[n,i,l.filter(h=>h.time===id)]).filter(x=>x[2].length).map(([n,i,x])=>`<div class="grp"><h2>${ic(i)}${n}</h2><div class="hs">${x.map(hRow).join('')}</div></div>`).join('')||'<p class="m">Escolha um kit pronto para começar.</p>'}</section>`)+`<h2 class="sec hx">Kits prontos</h2><div class="scroll">${[0,1,5].map(i=>`<button class="chip" data-a="pack" data-v="${i}">${ic('plus')}${PACK[i][0]}</button>`).join('')}</div><div class="sec">${insRow()}</div>`;
}
const V_leit=()=>{const g=G('listas').rd,n=g.filter(r=>r.s==='done').length,a=g.filter(r=>r.s==='reading').length,o=liV;liV='ler';const h=PV.listas(true);liV=o;return ban('leitura','Leitura',`${n} ${n===1?'concluído':'concluídos'}, ${a} em andamento.`)+h};

/* ---------- Telas dos modulos ---------- */
const VN={
hoje:V_hoje,diario:V_diario,metas:V_metas,revisao:V_revisao,alimentacao:V_alim,autocuidado:V_auto,leitura:V_leit,
agenda:()=>ban('agenda','Agenda','',`<button class="btn o" data-a="dump">${ic('sparkles')}Organizar minha semana</button>`)+PV.agenda(),
tarefas:()=>ban('tarefas','Tarefas',`${open_().length} em aberto.`)+PV.tarefas(),
mercado:()=>ban('mercado','Compras',`${M_().filter(i=>!i.ok).length} itens na lista.`)+PV.mercado(),
saude:()=>{day=now();return ban('saude','Saúde','Cuidar de você também é compromisso.')+PV.saude()+`<div class="sd2 sec">${aguaC()}<section class="cd0"><div class="cdH"><h2>Como você está</h2></div>${humor()}${['energy','sleep'].map(lvRow).join('')}</section></div>`},
casa:()=>ban('casa','Casa','Cada cômodo no seu ritmo.')+PV.casa(),
estudos:()=>ban('estudos','Estudos','Sessões, revisões e provas.')+PV.estudos(),
listas:()=>{if(liV==='ler')liV='niver';return ban('listas','Listas','Aniversários e listas livres.')+PV.listas()}};
const ALI={planner:'agenda',reflexao:'revisao',progresso:'evolucao',virada:'questionario'};
const cartT=()=>`<div class="arr">${ordC().map(k=>{const n=CARDS.find(c=>c[0]===k)[1];return`<div data-k="${k}"><button type="button" class="alc" data-a="nada" data-v="${k}" aria-label="Mover ${n}. Use as setas para cima e para baixo">${ic('alca')}</button><button type="button" class="sw" role="switch" data-a="cdT" data-v="${k}" aria-checked="${verC(k)}"><span>${n}</span><i></i></button></div>`}).join('')}</div>`;
const menuT=()=>MENU.map(([,n,l])=>`<h3>${n}</h3>${l.map(([k,t])=>k==='ciclo'?sw('cyOn',t):`<button type="button" class="sw" role="switch" data-a="modT" data-v="${k}" aria-checked="${verM(k)}"><span>${t}</span><i></i></button>`).join('')}`).join('');
/* Uma vez so: leva quem ja usava para o visual novo. Os registros nao mudam. */
function visual(p){if(p.look===3)return p;return{...p,look:3,pal:!p.look||p.pal==='areia'?'grafite':p.pal,cTone:p.look?p.cTone:'claro',mode:p.mode==='escuro'?'escuro':'claro'}}

/* Restaurar backup: le o JSON baixado em Ajustes */
const bkI=document.createElement('input');bkI.type='file';bkI.accept='.json,application/json';
bkI.onchange=async()=>{const f=bkI.files[0];bkI.value='';if(!f)return;let o;try{o=JSON.parse(await f.text());if(!o?.main?.prefs||!Array.isArray(o.main.habits)||typeof o.meses!=='object')throw 0}catch{return toast('Esse arquivo não é um backup do planner')}
 sure('Restaurar este backup?','Ele substitui o que está neste aparelho. Fotos suas não vêm no arquivo.','Restaurar',()=>{S={main:fix(o.main),m:o.meses||{},at:{},p:Object.fromEntries(Object.entries(newPlan()).map(([k,v])=>[k,{...v,...o.planner?.[k]}]))};for(const k of['main',...PARTS,...Object.keys(S.m)])save(k);day=now();go('hoje');toast('Backup restaurado')})};
const NA={
fdM(){fdV='comb';dlg(fdH(),'fdd')},fdN(v){fdV=v;const d=$('#dlg');d.querySelector('.fdl').innerHTML=fdL();d.querySelectorAll('.seg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===v));d.scrollTop=0},fdE(v){const i=v.indexOf('='),k=v.slice(0,i),x=v.slice(i+1);P()[k]=k==='fdT'||k==='fdM'?!!x:x;fdU()},fdC(v){[P().fd,P().ef]=v.split('|');fdU()},fdR(){let c;do c=COMB[Math.floor(Math.random()*COMB.length)];while(c[1]===fdA()[0]);P().fd=c[1];P().ef=c[2];fdU()},
volta(){bkI.click()},
nada(){},agQ(){day=now();aguaS(aguaV(day)+aguaU());toast(`Água: ${nf(aguaV(day))} de ${nf(aguaM())} L`)},
agT(v,b){const n=+b.dataset.n,U=aguaU();aguaS(Math.abs(aguaV(day)-n*U)<1e-6?(n-1)*U:n*U)},agA(v){aguaS(aguaV(day)+v*aguaU())},
agM(){ask('Meta de água',[['m','Meta do dia em litros','num',String(aguaM()).replace('.',','),'req','half'],['u','Copo ou garrafa, em ml','num',aguaU()*1000,'req']],o=>{if(!(o.m>=.25&&o.m<=8)||!(o.u>=50&&o.u<=2000)){toast('Use de 0,25 a 8 L e de 50 a 2000 ml');return false}const h=aguaH();if(h){h.target=o.m;h.step=o.u/1000}else P().aguaM=o.m;P().aguaU=o.u/1000;save();toast('Meta de água salva')})},
mim(v,b){const d=mon(day).days[day]??={},l=d.mimo??=[],i=l.indexOf(v);if(i>=0)l.splice(i,1);else{l.push(v);atEl(b,8);navigator.vibrate?.(8)}saveDay(day);render()},
qdF(){const b=fotosB(!S.main.boards.length);S.main.boards.unshift(b);boardId=b.id;save();render();toast('Quadro criado. Troque o que quiser.')},
goM(v){close();go(v)},
menu(){dlg(`<h2>Menu</h2><div class="mn0">${nb(['hoje','Hoje','sun'])}${MENU.map(([,n,l])=>{const v=l.filter(x=>verM(x[0]));return v.length?`<h3>${n}</h3>${v.map(nb).join('')}`:''}).join('')}<h3>Perfil</h3>${nb(['ajustes','Ajustes','sliders-horizontal'])}<button data-a="capaM">${ic('book')}<span>Ver capa</span></button></div>`)},
capaM(){close();cover()},
grp(v){P().grp={...P().grp,[v]:P().grp?.[v]===false};save();render()},
cdT(v){P().cd={...P().cd,[v]:!verC(v)};save();render()},
hideV(){P().hideV=!P().hideV;save();render()},
hw(v,b){const h=H(v),k=b.dataset.n,on=!LG(k)[v]?.d;if(on&&h.type==='scale'){day=k;go('habitos');toast('Escolha uma nota de 1 a 5');return}setLog(h,k,on?(h.type==='num'?h.target:1):0);if(on){navigator.vibrate?.(8);atEl(b,7)}render()},
djM(v){const k=add(day,+v);if(k>now())return;day=k;render()},djG(v){day=v;render();scrollTo(0,0)},
ms(v){const m=VD().metas.find(x=>x.id===v);ask(m?'Editar meta':'Nova meta',[['n','O que você quer alcançar','text',m?.n,'req'],['h','Prazo','sel',m?.h||'ano',HZ,'half'],['k','Data, opcional','date',m?.k||''],['st','Passos, um por linha','area',(m?.st||[]).map(s=>s.t).join('\n'),1500],['star','É prioridade agora','sw',!!m?.star]],o=>{const old=m?.st||[];put('vida','metas',v,{...o,st:o.st.split('\n').map(s=>s.trim()).filter(Boolean).slice(0,30).map(t=>({t,d:!!old.find(s=>s.t===t)?.d}))});toast('Meta salva')},m&&without('vida','metas',v,'Meta excluída'))},
msS(v,b){const m=VD().metas.find(x=>x.id===v),s=m.st[b.dataset.n];s.d=!s.d;if(s.d)atEl(b,7);save('vida');render()},
msP(v,b){const m=VD().metas.find(x=>x.id===v);m.p=Math.max(0,Math.min(100,(m.p||0)+ +b.dataset.n));save('vida');render()},
msO(v,b){const m=VD().metas.find(x=>x.id===v);if(m.ok)m.ok='';else{m.ok=now();atEl(b,16)}save('vida');render();toast(m.ok?'Meta concluída':'Meta reaberta')},
rvP(v){rvP=v;rvO=0;render()},rvO(v){rvO=Math.min(0,rvO+ +v);render()},
alO(v){alO+=+v;render()},alC(){const o=clone(VD()),m=add(monday(now()),7*alO);let n=0;for(let i=0;i<7;i++){const a=VD().meal[add(m,i-7)];if(!a)continue;const d=VD().meal[add(m,i)]??={};for(const[r]of RF)if(a[r]&&!d[r]){d[r]=a[r];n++}}if(!n)return toast('Nada novo para repetir');save('vida');render();toast(`${n} refeições repetidas`,undoP('vida',o))}};
const NI={dj(v,e){(mon(day).days[day]??={})[v]=e.value;saveDay(day)},rv2(v,e){rvD(rvR(),1)[v]=e.value;save(rvP==='semana'?'main':'vida')},ml(v,e){const[k,r]=v.split(':');(VD().meal[k]??={})[r]=e.value;save('vida')}};
PF.tqH=()=>{const e=$('#tqHi'),v=e.value.trim();if(!v)return;const d=dateIn(v),t=newTask(cap(d?d.rest:v)||cap(v),{due:d?.k||now()});T_().push(t);save('tarefas');e.value='';render();$('#tqHi').focus();if(t.due>now())toast('Tarefa para '+rel(t.due).toLowerCase())};
PF.mqA=()=>{const e=$('#mqAi'),l=e.value.split(/[,;\n]/).map(s=>s.trim()).filter(Boolean).slice(0,60);if(!l.length)return;M_().push(...l.map(x=>newItem(x)));save('mercado');e.value='';toast(l.length>1?`${l.length} itens em Compras`:'Item em Compras')};
const fotosB=(home=true)=>({id:uid(),title:'Minha vida em 2027',sub:'Leveza, presença e constância',layout:'masonry',home,season:'',items:[['aviao','Conhecer Nova York',.7],['noite','Noites de cuidado',.7],['praia','Morar perto do mar',.7],['estudo','Estudar com foco',.7],['aeroporto','Viajar mais',.7],['hotel','Hotel dos sonhos',.7],['alongar','Manhãs leves',.7],['banho','Banho sem pressa',.7],['panqueca','Café da manhã especial',.7],['lendo','Ler antes de dormir',.7],['piscina','Descanso sem culpa',.7],['pilates','Movimento com prazer',.7]].map(([f,c,r])=>({id:uid(),s:'f:'+f,c,a:'',r}))});
/* ---------- Deslizar para trocar de secao ---------- */
const seq=()=>['hoje',...ITENS.map(x=>x[0]).filter(verM)];
const nomeS=k=>k==='hoje'?'Hoje':ITENS.find(x=>x[0]===k)?.[1]||'';
function viz(){const l=seq(),i=l.indexOf(PAI[view]||view);return i<0?[]:[l[i-1],l[i+1]]}
const pager=()=>{const[a,b]=viz();return a||b?`<div class="pgr" role="group" aria-label="Seções vizinhas">${a?`<button data-a="goM" data-v="${a}">${ic('chevron-left')}<span>${nomeS(a)}</span></button>`:'<i></i>'}${b?`<button data-a="goM" data-v="${b}"><span>${nomeS(b)}</span>${ic('chevron-right')}</button>`:'<i></i>'}</div>`:''};
let dz=null;const dzP=document.createElement('div');dzP.className='dzp';dzP.setAttribute('aria-hidden','true');document.body.append(dzP);
const dzOff=()=>{dzP.className='dzp';dz=null};
document.addEventListener('touchstart',e=>{
 if(dz){const v=$('#v');v.style.transition=v.style.transform='';dzOff()}
 const t=e.touches[0],q=e.target;if(!ready||e.touches.length>1||edit||fabO||$('#dlg').open||!$('#cover').hidden||!$('#ced').hidden||!q.closest?.('#v')||q.closest('input,textarea,select,.ch,.cmo,.arr')||t.clientX<20||t.clientX>innerWidth-20)return;
 dz={x:t.clientX,y:t.clientY,t:Date.now(),h:0,d:0,z:viz()};
},{passive:true});
document.addEventListener('touchmove',e=>{
 if(!dz)return;if(e.touches.length>1){$('#v').style.transform='';return dzOff()}
 const t=e.touches[0],x=t.clientX-dz.x,y=t.clientY-dz.y;
 if(!dz.h){if(Math.abs(x)<10&&Math.abs(y)<10)return;if(Math.abs(x)<Math.abs(y)*1.5)return dzOff();dz.h=1;$('#v').style.transition='none'}
 if(e.cancelable)e.preventDefault();dz.d=x;const k=x>0?dz.z[0]:dz.z[1];
 $('#v').style.transform=`translateX(${k?x*.85:x*.16}px)`;
 if(k){dzP.textContent=nomeS(k);dzP.className=`dzp on ${x>0?'esq':'dir'} ${Math.abs(x)>70?'ok':''}`}else dzP.className='dzp';
},{passive:false});
const dzFim=e=>{
 if(!dz)return;const{h,d,t,z}=dz,v=$('#v'),k=d>0?z[0]:z[1],vel=Math.abs(d)/Math.max(1,Date.now()-t),s=d>0?1:-1;dzOff();if(!h)return;
 const volta=()=>{v.style.transition='transform .22s';v.style.transform='';setTimeout(()=>v.style.transition='',240)};
 if(e.type==='touchcancel'||!k||!(Math.abs(d)>70||Math.abs(d)>34&&vel>.45))return volta();
 if(calm()){v.style.transform=v.style.transition='';return go(k)}
 v.style.transition='transform .15s ease-in,opacity .15s';v.style.transform=`translateX(${s*innerWidth*.55}px)`;v.style.opacity='0';
 setTimeout(()=>{go(k);v.style.transition='none';v.style.transform=`translateX(${-s*60}px)`;v.offsetWidth;v.style.transition='transform .26s cubic-bezier(.2,.8,.2,1),opacity .2s';v.style.transform='';v.style.opacity='';setTimeout(()=>v.style.transition='',280)},150);
};
document.addEventListener('touchend',dzFim);document.addEventListener('touchcancel',dzFim);
/* Dica unica, so em telas de toque */
setInterval(()=>{try{if(!ready||!$('#cover').hidden||!matchMedia('(hover:none)').matches||localStorage.getItem('md:desl'))return;localStorage.setItem('md:desl','1');toast('Deslize para o lado e troque de seção')}catch{}},3000);
/* ---------- Arrastar os cartoes da tela Hoje ---------- */
const arrS=b=>{P().ord=[...b.children].map(x=>x.dataset.k);save()};
document.addEventListener('pointerdown',e=>{
 const a=e.target.closest?.('.alc');if(!a||e.button)return;e.preventDefault();a.focus();const l=a.parentElement,b=l.parentElement;a.setPointerCapture(e.pointerId);l.classList.add('mv');
 const meio=x=>{const r=x.getBoundingClientRect();return r.top+r.height/2}; // move os vizinhos: o item segurado nunca sai do lugar no DOM
 const m=ev=>{let x;while((x=l.previousElementSibling)&&ev.clientY<meio(x))l.after(x);while((x=l.nextElementSibling)&&ev.clientY>meio(x))l.before(x)};
 const f=()=>{a.removeEventListener('pointermove',m);a.removeEventListener('pointerup',f);a.removeEventListener('pointercancel',f);l.classList.remove('mv');arrS(b)};
 a.addEventListener('pointermove',m);a.addEventListener('pointerup',f);a.addEventListener('pointercancel',f);
});
document.addEventListener('keydown',e=>{const a=e.target.closest?.('.alc');if(!a||!/^Arrow(Up|Down)$/.test(e.key))return;e.preventDefault();const l=a.parentElement,b=l.parentElement;if(e.key==='ArrowUp')l.previousElementSibling?.before(l);else l.nextElementSibling?.after(l);a.focus();arrS(b)});

function demoPainel(){
 demoQuest();
 S.main.boards.forEach(b=>b.home=false);S.main.boards.unshift(fotosB());
 const t=now(),m=monday(t),y=t.slice(0,4),x=(n,h,k,st,star)=>({id:uid(),n,h,k,star:!!star,p:0,ok:'',st:st.map(([a,d])=>({t:a,d:!!d}))});
 VD().metas=[x('Voltar ao pilates','mes','',[['Escolher o estúdio',1],['Fazer a aula teste',1],['Quatro semanas seguidas']],1),x('Ler 12 livros','ano',y+'-12-31',[['Primeiro trimestre',1],['Segundo trimestre',1],['Terceiro trimestre',1],['Quarto trimestre']]),x('Viagem de férias','ano',add(t,75),[['Definir o destino',1],['Comprar passagens'],['Reservar hotel']]),x('Morar perto do mar','vida','',[['Pesquisar bairros',1],['Montar a reserva']])];
 const R=[['Ovos e café','Salmão, arroz e salada','Iogurte com aveia','Sopa de legumes'],['Panqueca de banana','Frango com batata doce','Fruta e castanhas','Omelete'],['Pão integral e queijo','Macarrão ao pesto','Suco verde','Salada com atum'],['Iogurte e granola','Carne, arroz e feijão','Torrada com pasta','Creme de abóbora'],['Ovos mexidos','Peixe com purê','Fruta','Pizza em casa'],['Tapioca','Almoço em família','Bolo e chá','Sanduíche leve'],['Café na cama','Risoto','Fruta','Sopa']];
 for(let w=-1;w<1;w++)R.forEach((r,i)=>VD().meal[add(m,7*w+i)]={c:r[0],a:r[1],l:r[2],j:r[3]});
 ['O café com calma antes de tudo.','A caminhada no fim da tarde.','Uma mensagem boa da minha irmã.'].forEach((g,i)=>(mon(add(t,-i-1)).days[add(t,-i-1)]??={}).grat=g);
}
