// Resumo do dia e imagem para compartilhar. Carrega depois de canvas.js.
'use strict';
const ST={f:'story',bg:'clara',ph:0,nm:true,off:{},blob:null,run:0};
const SF={story:[1080,1920,'Story'],post:[1080,1350,'Post']},SB={clara:'Clara',profunda:'Profunda',foto:'Foto do quadro'};
/* Metas do dia: hábitos e tarefas. Ciclo, remedios e dinheiro nunca entram. */
function metasDia(k){
 const s=dayStat(k),l=LG(k),rit=S.main.habits.filter(h=>l[h.id]?.d&&areaOn(h.area)).map(h=>({id:h.id,t:h.title+(h.type==='num'?`, ${nf(l[h.id].v)} ${h.unit}`:''),g:'r',priv:h.area==='saude'||h.freq.t==='fase'})),on=mOn('tarefas'),td=on?T_().filter(t=>t.done===k&&!t.bill):[],ab=on&&k===now()?open_().filter(t=>!t.bill&&t.due&&t.due<=k).length:0;
 return{rest:s.rest,l:[...rit,...td.map(t=>({id:t.id,t:t.title,g:'t'}))],d:s.d+td.length,t:s.t+td.length+ab,rit:s.d,tar:td.length};
}
const inc=(k,x)=>ST.off[k+x.id]??!x.priv;
const fraseDia=m=>m.rest?'Descansar também conta':m.t&&m.d>=m.t?'Dia completo, com carinho':m.d/m.t>=.5?'Pequenos hábitos somam':'Um passo já conta';
function rsPanel(ok){
 return`<section class="rsp"><canvas id="rsc" class="${ST.f}" role="img" aria-label="Prévia da imagem com o resumo"></canvas><button class="btn" id="rss" data-a="rsS" disabled>${ic('share-2')}Compartilhar no Instagram</button><button class="btn o" data-a="rsB" ${ok?'':'disabled'}>${ic('download')}Baixar imagem</button>
 <div class="row wrap" style="justify-content:center">${Object.entries(SF).map(([v,f])=>pr('rsF',v,ST.f===v,f[2])).join('')}</div><div class="row wrap" style="justify-content:center">${Object.entries(SB).filter(([v])=>v!=='foto'||photos().length).map(([v,n])=>pr('rsG',v,ST.bg===v,n)).join('')}${ST.bg==='foto'&&photos().length>1?`<button class="lk" data-a="rsN">Trocar foto</button>`:''}</div><div class="g" style="gap:0;width:min(100%,330px)"><button class="sw" role="switch" data-a="rsM" aria-checked="${ST.nm}"><span>Mostrar meu nome</span><i></i></button><button class="sw" role="switch" data-a="rtA" aria-checked="${ST.as}"><span>Assinatura do app</span><i></i></button></div><p class="m">Ciclo, remédios e finanças não aparecem. Hábitos de saúde e de fase começam desmarcados.</p></section></div>`;
}
const rsSeg=()=>`<div class="seg" role="group" aria-label="Período">${[['dia','Dia'],['semana','Semana'],['mes','Mês']].map(([k,n])=>pr('rtP',k,ST.p===k,n,'')).join('')}</div>`;
const rsTop=(h,s,a,fim)=>`${tabH()}<header class="top rst"><div><h1>${h}</h1><p class="m">${esc(s)}</p></div><div class="row wrap">${rsSeg()}<div class="row" style="gap:2px"><button class="ib" data-a="${a}" data-v="-1" aria-label="Anterior">${ic('chevron-left')}</button><button class="ib" data-a="${a}" data-v="1" ${fim?'disabled':''} aria-label="Próximo">${ic('chevron-right')}</button></div></div></header>`;
function V_resumo(){
 if(ST.p!=='dia'){const R=retro();return rsTop(ST.p==='semana'?'Sua semana':'Seu mês',rtT(R.a,R.z),'rtM',R.o===0)+`<div class="rsg">${rtBody(R)}`+rsPanel(R.feitos)}
 const k=day,m=metasDia(k),td=now(),p=m.t?m.d/m.t:0,ok=m.l.length||m.rest;
 return rsTop('Resumo do dia',fmt(k,{weekday:'long',day:'numeric',month:'long'}),'rsD',k===td)+`<div class="rsg"><section class="g" style="gap:22px;align-content:start"><div class="rsn"><b>${m.rest?'Pausa':`${m.d} de ${m.t}`}</b><span>${m.rest?'Hoje foi dia de descansar':'metas batidas'}</span><div class="bar"><i style="width:${m.rest?100:p*100}%"></i></div><p class="m">${m.rit} ${m.rit===1?'hábito':'hábitos'} e ${m.tar} ${m.tar===1?'tarefa':'tarefas'}. Ritmo de ${streak()} dias.</p></div>
 ${m.l.length?`<div><h2 class="hx">O que você cumpriu</h2><div class="hs">${m.l.map(x=>`<div class="hb"><button class="ck" data-a="rsX" data-v="${x.id}" aria-pressed="${inc(k,x)}" aria-label="Mostrar ${esc(x.t)} na imagem"><i>${ic('check')}</i></button><div class="n"><b>${esc(x.t)}</b><span class="m">${x.g==='r'?'Hábito':'Tarefa'}</span></div></div>`).join('')}</div><p class="m gap">Desmarque o que não quer mostrar na imagem.</p></div>`:m.rest?'':`<p class="m">Nenhuma meta marcada ainda. Marque um hábito e volte aqui.</p>`}</section>`+rsPanel(ok);
}
const tabH=()=>`<div class="seg dtb" role="group" aria-label="Telas do dia">${pr('go','habitos',view==='habitos','Hábitos','')}${pr('go','resumo',view==='resumo','Resumo','')}</div>`;
/* Desenho da imagem. A previa e o arquivo sao o mesmo canvas. */
async function storyDraw(){
 const c=$('#rsc');if(!c)return;const run=++ST.run,k=day,m=metasDia(k),p=pal(),[W,Hh]=SF[ST.f],st=ST.f==='story',nome=P().name;ST.blob=null;
 await Promise.all([['400 90px "Gilda Display"','Meu dia 0123456789'],['400 90px "Pinyon Script"',nome||'a'],['italic 400 40px Lora','ação'],['400 40px "Plus Jakarta Sans"','ação'],['600 40px "Plus Jakarta Sans"','ação']].map(([f,t])=>document.fonts.load(f,t).catch(()=>{})));
 let ph=null,fl=null;const fs=photos();if(ST.bg==='foto'&&fs.length)try{ph=await imgOf(fs[ST.ph%fs.length].s)}catch{}
 if(ST.bg==='profunda'){fl=new Image();fl.src=floral(mix(p.d,p.a,.34));await fl.decode().catch(()=>fl=null)}
 if(run!==ST.run||!c.isConnected)return;c.width=W;c.height=Hh;const x=c.getContext('2d'),dk=ST.bg==='profunda'||!!ph,ink=dk?'#FFFDFA':p.d,ac=dk?mix(p.a,'#FFFFFF',.35):p.a,sf=dk?'#FFFDFAC8':mix(p.d,p.s,.3);
 x.fillStyle=dk?p.d:mix(p.s,'#FFFFFF',.35);x.fillRect(0,0,W,Hh);
 if(ph){const q=Math.max(W/ph.naturalWidth,Hh/ph.naturalHeight);x.drawImage(ph,(W-ph.naturalWidth*q)/2,(Hh-ph.naturalHeight*q)/2,ph.naturalWidth*q,ph.naturalHeight*q);x.globalAlpha=.68;x.fillStyle=p.d;x.fillRect(0,0,W,Hh);x.globalAlpha=1}
 if(fl)for(let a=0;a<W;a+=420)for(let b=0;b<Hh;b+=420)x.drawImage(fl,a,b,420,420);
 const pet=new Path2D('M0 0C-34-40-34-104 0-140C34-104 34-40 0 0z'),pe=(cx,cy,r,s,f,o)=>{x.save();x.translate(cx,cy);x.rotate(r);x.scale(s,s);x.globalAlpha=o;x.fillStyle=f;x.fill(pet);x.restore()};
 if(!dk)for(let i=0;i<7;i++){pe(W+20,-20,Math.PI+.2+i*.24,3.6,p.a,.1);pe(-20,Hh+20,.05+i*.24,3.6,p.a,.1)}
 if(fl){x.fillStyle=p.d;x.globalAlpha=.93;x.beginPath();x.roundRect(70,st?150:60,W-140,Hh-(st?300:120),46);x.fill();x.globalAlpha=1;x.strokeStyle=ac+'99';x.lineWidth=2;x.beginPath();x.roundRect(92,st?172:82,W-184,Hh-(st?344:164),34);x.stroke()}
 const T=(s,y,f,col,X=W/2,al='center',mw=W-220)=>{x.font=f;x.fillStyle=col;x.textAlign=al;let t=s;while(x.measureText(t).width>mw&&t.length>4)t=t.slice(0,-2).trimEnd()+'…';x.fillText(t,X,y)};
 if(ST.p!=='dia')rtDraw({x,W,st,T,pe,ink,ac,sf,dk,p});else{
 const y0=st?290:168,cy=st?766:516,R=st?1.36:.92,n=Math.max(1,m.t),dn=m.rest?n:m.d,N=m.rest?14:Math.max(8,n),li=m.l.filter(i=>inc(k,i)),mx=st?6:5,sh=li.slice(0,li.length>mx?mx-1:mx);
 T(cap(fmt(k,{weekday:'long',day:'numeric',month:'long'})),y0,`400 ${st?38:32}px "Plus Jakarta Sans"`,sf);T('Meu dia',y0+(st?120:96),`400 ${st?112:88}px "Gilda Display"`,ink);
 for(let i=0;i<N;i++){const on=m.rest||(N===n?i<dn:i<Math.round(dn/n*N)),a=i/N*Math.PI*2,rr=(st?196:142);pe(W/2+Math.sin(a)*rr,cy-Math.cos(a)*rr,a,R*Math.min(1,11/N)*(on?.86:.7),on?ac:(dk?'#FFFFFF':p.a),on?.95:.2)}
 if(m.rest)T('Pausa',cy+24,`400 ${st?84:62}px "Gilda Display"`,ink);else{{const tx=`${m.d} de ${m.t}`,lw=st?330:236;let z=st?96:70;do{x.font=`400 ${z}px "Gilda Display"`;z-=2}while(x.measureText(tx).width>lw&&z>30);T(tx,cy+(st?14:10),x.font,ink)};T('metas batidas',cy+(st?66:48),`400 ${st?31:24}px "Plus Jakarta Sans"`,sf)}
 const yp=st?1150:800;T(fraseDia(m),yp,`italic 400 ${st?48:38}px Lora`,ink);
 const fz=st?39:32,stp=st?66:54,all=[...sh.map(i=>i.t),...(li.length>sh.length?[`e mais ${li.length-sh.length}`]:[])];x.font=`400 ${fz}px "Plus Jakarta Sans"`;const bw=Math.min(W-280,Math.max(0,...all.map(t=>x.measureText(t).width))+70),x0=(W-bw)/2;
 all.forEach((t,i)=>{const y=yp+(st?92:74)+i*stp,mais=i>=sh.length;if(!mais){x.fillStyle=ac;x.beginPath();x.arc(x0+19,y-fz*.34,st?19:16,0,7);x.fill();x.strokeStyle=dk?p.d:'#FFFDFA';x.lineWidth=4;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(x0+11,y-fz*.34);x.lineTo(x0+17,y-fz*.34+6);x.lineTo(x0+27,y-fz*.34-6);x.stroke()}T(t,y,`400 ${fz}px "Plus Jakarta Sans"`,mais?sf:ink,x0+(mais?0:58)+(mais?58:0),'left',W-338)});
 }
 if(ST.nm&&nome)T(nome,st?1670:1200,`400 ${st?84:64}px "Pinyon Script"`,ink);
 if(ST.as)T('feito no '+APP,st?1722:1244,`400 ${st?26:22}px "Plus Jakarta Sans"`,sf);
 const b=await toB(c,'image/png').catch(()=>null);if(run!==ST.run)return;ST.blob=b;const s=$('#rss');if(s)s.disabled=!b||!(ST.p==='dia'?m.l.length||m.rest:retro().feitos);
}
const rsNm=()=>({dia:'meu-dia',semana:'minha-semana',mes:'meu-mes'})[ST.p];
const RSA={
rsD(v){const k=add(day,+v);if(k>now())return;day=k;render()},rsX(v){const k=day,x=metasDia(k).l.find(i=>i.id===v);ST.off[k+v]=!inc(k,x);render()},rsF(v){ST.f=v;render()},rsG(v){ST.bg=v;render()},rsN(){ST.ph++;render()},rsM(){ST.nm=!ST.nm;render()},
async rsS(){ // no celular abre a folha de compartilhar, com o Instagram; no resto, baixa
 if(!ST.blob)return;const f=new File([ST.blob],rsNm()+'.png',{type:'image/png'});
 if(navigator.canShare?.({files:[f]}))try{await navigator.share({files:[f]});return}catch(e){if(e.name==='AbortError')return}
 if(await RSA.rsB(true))dlg(`<h2>Imagem salva</h2><p class="m gap">Abra o Instagram no celular, toque em +, escolha ${ST.f==='story'?'Story':'Post'} e selecione a imagem. Pelo celular, o botão abre o Instagram direto na lista de apps.</p><button class="btn gap" data-a="close">Entendi</button>`)},
async rsB(q){if(!ST.blob)return false;if(!downloads){toast('O download não está disponível aqui');return false}try{await downloads.save({filename:`${rsNm()}-${ST.p==='dia'?day:rtR().a}.png`,data:ST.blob});if(q!==true)toast('Imagem salva');return true}catch(e){if(e?.code!=='declined')toast('Não consegui salvar a imagem');return false}}};
/* iPhone: evita o zoom automatico ao tocar em um campo. A pinca continua funcionando. */
if(/iP(hone|ad|od)/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)document.querySelector('meta[name=viewport]').content+=',maximum-scale=1';
