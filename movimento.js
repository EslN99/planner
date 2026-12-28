// Animacao do ciclo: utero, ovario e hormonios, no tamanho do ciclo da pessoa. Carrega depois de ciclo.js.
'use strict';
const MO={t:0,play:null,last:0,raf:0};
const HO=[['Estrogênio','#C0607A',(d,o)=>.12+.82*gs(d-o+1.2,2.6)+.48*gs(d-o-7,3.8)],['LH','#3F8C7E',(d,o)=>.07+.88*gs(d-o+1,.85)],['Progesterona','#7C6FB0',(d,o)=>.05+.86*gs(d-o-7,3.5)]];
const gs=(x,w)=>Math.exp(-(x*x)/(2*w*w)),cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ez=x=>x*x*(3-2*x);
const MT={men:['Menstruação','O revestimento do útero se solta e sai como menstruação.'],fol:['Fase folicular','O estrogênio sobe. Um folículo cresce no ovário e o revestimento volta a engrossar.'],fer:['Janela fértil','O folículo está quase maduro. São os dias com maior chance de engravidar.'],ov:['Ovulação','O óvulo sai do ovário e entra na tuba. Ele vive cerca de um dia.'],lut:['Fase lútea','A progesterona sobe e sustenta o revestimento. Sem gravidez, ela cai e o ciclo recomeça.']};
const moP=()=>{const C=cyc(),L=Math.max(20,C.len),per=Math.min(C.per,10);return{L,per,ov:L-14}};
const moF=(t,{per,ov})=>{const d=Math.floor(t)+1;return d<=per?'men':d===ov+1?'ov':d>=ov-4&&d<=ov?'fer':d<ov+1?'fol':'lut'};
const mirror=s=>`<g transform="matrix(-1 0 0 1 480 0)">${s}</g>`;
function cycMo(){
 const q=moP(),{L,per,ov}=q,W=520,H=190,x=d=>8+(W-16)*d/L,y=v=>H-26-(H-58)*v,cv=f=>Array.from({length:121},(_,i)=>{const d=L*i/120;return`${i?'L':'M'}${x(d).toFixed(1)} ${y(f(d,ov+.5)).toFixed(1)}`}).join('');
 const side=(f)=>`<path d="M312 106C346 66 404 74 406 126" fill="none" stroke="#D99A9B" stroke-width="17" stroke-linecap="round"/><path d="M312 106C346 66 404 74 406 126" fill="none" stroke="#F3CFCB" stroke-width="7" stroke-linecap="round"/><path d="M396 128l-7 17M406 130v19M416 128l8 16" stroke="#D99A9B" stroke-width="6" stroke-linecap="round"/><path d="M352 190C334 190 320 186 306 178" stroke="#E3B4AE" stroke-width="6" fill="none"/><ellipse cx="388" cy="186" rx="38" ry="27" fill="#F0C9B8"/><ellipse cx="380" cy="178" rx="24" ry="14" fill="#fff" opacity=".28"/>${f}`;
 const seg=[[0,per,'men'],[per,ov-5,'fol'],[ov-5,ov+1,'fer'],[ov+1,L,'lut']].filter(s=>s[1]>s[0]);
 return`<section class="cmo sec" id="cmo"><div class="cmg"><div class="cmv"><svg viewBox="40 34 400 306" role="img" aria-label="Animação do útero e dos ovários ao longo do ciclo"><defs><radialGradient id="mg"><stop stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><clipPath id="mc"><path d="M194 122C218 113 262 113 286 122C276 160 258 196 247 228V300H233V228C222 196 204 160 194 122z"/></clipPath></defs>
 <circle id="mhalo" cx="240" cy="184" r="150" fill="url(#mg)" opacity=".5"/>${mirror(side('<circle cx="396" cy="190" r="5" fill="#E3A994"/><circle cx="378" cy="196" r="4" fill="#E3A994"/>'))}${side('<circle cx="370" cy="194" r="4" fill="#E3A994"/><circle cx="406" cy="196" r="4" fill="#E3A994"/><circle id="mfg" cx="392" cy="178" r="4" fill="#FBE7D8"/><circle id="mfo" cx="392" cy="178" r="3" fill="#C0607A"/>')}
 <path d="M168 98C192 80 288 80 312 98C334 114 324 172 298 214C284 238 277 262 274 306C262 314 218 314 206 306C203 262 196 238 182 214C156 172 146 114 168 98z" fill="#DE9C9D"/><path d="M180 104C204 92 240 92 256 94C210 100 184 130 196 184C170 150 164 116 180 104z" fill="#fff" opacity=".22"/>
 <g clip-path="url(#mc)"><path d="M180 100h120v220H180z" fill="#7E2F40"/><path id="mli" d="M194 122C218 113 262 113 286 122C276 160 258 196 247 228M194 122C204 160 222 196 233 228" fill="none" stroke="#D4586C" stroke-linejoin="round"/></g>
 <g id="mdr">${Array.from({length:7},(_,i)=>`<path data-i="${i}" d="M0-9C6-1 7 3 7 6a7 7 0 0 1-14 0C-7 3-6-1 0-9z" fill="#B5505F"/>`).join('')}</g>
 <path id="mtr" d="M392 176C410 162 410 142 406 126C400 78 346 68 316 104" fill="none"/><g id="msp">${Array.from({length:9},(_,i)=>`<path transform="rotate(${i*40})" d="M0-20v-9" stroke="#3F8C7E" stroke-width="3" stroke-linecap="round"/>`).join('')}</g><g id="meg"><circle r="15" fill="url(#mg)"/><circle r="7" fill="#FFF6E9" stroke="#C0607A" stroke-width="2"/><circle r="2.6" fill="#C0607A"/></g></svg></div>
 <div class="cmt"><div class="cmc"><span class="m">Seu ciclo em movimento</span><h2><b id="mdy"></b> <span id="mph"></span></h2><p id="mtx"></p></div><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Curvas ilustrativas de estrogênio, LH e progesterona"><g opacity=".16">${seg.map(([a,b,p])=>`<rect x="${x(a)}" y="8" width="${x(b)-x(a)-2}" height="${H-34}" rx="8" fill="${FA[p][1]}"/>`).join('')}</g><defs><clipPath id="mcl"><rect id="mcr" y="0" height="${H}" width="0"/></clipPath></defs>${HO.map(([,c,f])=>`<path d="${cv(f)}" fill="none" stroke="${c}" stroke-width="2.4" opacity=".24"/>`).join('')}<g clip-path="url(#mcl)">${HO.map(([,c,f])=>`<path d="${cv(f)}" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`).join('')}</g><path id="mln" d="M0 8V${H-26}" stroke="var(--ink)" stroke-width="1.5"/>${HO.map(([,c],i)=>`<circle class="mpt" data-i="${i}" r="5.5" fill="${c}" stroke="var(--card)" stroke-width="2"/>`).join('')}${[1,...[7,14,21,28,35,42].filter(d=>d<L-1),L].map(d=>`<text x="${d===1?x(0)+2:d===L?x(L)-2:x(d-.5)}" y="${H-6}" text-anchor="${d===1?'start':d===L?'end':'middle'}" font-size="14" fill="var(--mut)">${d}</text>`).join('')}</svg><div class="lg" style="justify-content:flex-start">${HO.map(([n,c])=>`<span><i style="background:${c}"></i>${n}</span>`).join('')}</div></div></div>
 <div class="cmb"><button class="fbt sm0" id="mpl" data-a="moPl"></button><input type="range" id="mrg" min="0" max="${L-.01}" step=".05" value="${MO.t}" data-i="moT" aria-label="Dia do ciclo" style="--g:${seg.map(([a,b,p])=>`${FA[p][1]} ${a/L*100}% ${b/L*100}%`).join(',')}"><button class="btn o" data-a="moHj">Hoje</button></div>
 <p class="m">${CY().goal==='hormonal'?'Mostra um ciclo sem contraceptivo. Com hormônio, a ovulação costuma ser bloqueada.':`Adaptado ao seu ciclo de ${L} dias. As curvas são ilustrativas, não medem seus hormônios.`}</p></section>`;
}
function moDraw(){
 const r=$('#cmo');if(!r)return;const q=moP(),{L,per,ov}=q;MO.t=cl(MO.t,0,L-.01);const t=MO.t,f=moF(t,q),O=ov+.5,$i=s=>r.querySelector(s);
 // revestimento: sai na menstruacao, engrossa ate a fase lutea, solta no fim
 const li=t<per?22-17*ez(t/per):t<O?5+13*ez((t-per)/Math.max(1,O-per)):18+4*ez(cl((t-O)/7));$i('#mli').setAttribute('stroke-width',(li*2).toFixed(1));$i('#mli').style.stroke=t<O?'#D4586C':mix('#D4586C','#C2476B',cl((t-O)/7));
 r.querySelectorAll('#mdr path').forEach(p=>{const i=+p.dataset.i,k=(t*1.7+i/7)%1,on=t<per?Math.sin(cl((t+.4)/per)*Math.PI*.86+.3):0;p.setAttribute('transform',`translate(${240+Math.sin(i*2.4)*9} ${292+k*52}) scale(${(.55+(i%3)*.2)*cl(on*1.3)})`);p.style.opacity=on>0?1-ez(cl((k-.55)/.45)):0});
 // foliculo, ovulo e corpo luteo
 const gr=t<O?3+13*ez(cl((t-1)/(O-1))):t<O+8?12:12-9*ez(cl((t-O-8)/5)),yl=ez(cl((t-O)/2));$i('#mfg').setAttribute('r',gr.toFixed(1));$i('#mfg').setAttribute('fill',mix('#FBE7D8','#EDBE5C',yl));$i('#mfo').setAttribute('r',t<O?cl(gr*.38,1.5,6):0);
 const e=(t-O)/3.2,tr=$i('#mtr'),eg=$i('#meg');if(e>=0&&e<1){const p=tr.getPointAtLength(tr.getTotalLength()*ez(e));eg.setAttribute('transform',`translate(${p.x} ${p.y})`);eg.style.opacity=1-ez(cl((e-.55)/.45))}else eg.style.opacity=0;
 const s=cl((t-O+.25)/.9),sp=$i('#msp');sp.setAttribute('transform',`translate(392 172) scale(${.5+s})`);sp.style.opacity=s>0&&s<1?Math.sin(s*Math.PI):0;
 $i('#mhalo').setAttribute('r',138+8*Math.sin(t*1.6));r.style.setProperty('--pc',FA[f==='ov'?'fer':f][1]);
 const X=8+504*t/L;$i('#mcr').setAttribute('width',X);$i('#mln').setAttribute('transform',`translate(${X} 0)`);r.querySelectorAll('.mpt').forEach(c=>{c.setAttribute('cx',X);c.setAttribute('cy',164-132*HO[c.dataset.i][2](t,O))});
 const d='Dia '+(Math.floor(t)+1);if($i('#mdy').textContent!==d)$i('#mdy').textContent=d;if(r.dataset.f!==f||!$i('#mph').textContent){r.dataset.f=f;$i('#mph').textContent=MT[f][0];$i('#mtx').textContent=MT[f][1];const c=$i('.cmc');if(!calm()&&MO.play)c.animate([{opacity:.2,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:380,easing:'ease-out'})}
 if(document.activeElement!==$i('#mrg')||MO.play)$i('#mrg').value=t;$i('#mrg').setAttribute('aria-valuetext',`${d}, ${MT[f][0]}`);
}
const moBt=()=>{const b=$('#mpl');if(b){b.innerHTML=ic(MO.play?'pause':'play');b.setAttribute('aria-label',MO.play?'Pausar animação':'Tocar animação')}};
function moTick(n){
 MO.raf=0;const r=$('#cmo');if(!r||!MO.play)return;const b=r.getBoundingClientRect(),vis=b.bottom>0&&b.top<innerHeight&&!document.hidden,dl=Math.min(60,n-(MO.last||n));MO.last=n;
 if(vis){const q=moP(),sl=MO.t>q.ov-.6&&MO.t<q.ov+2.6?.45:1;MO.t=(MO.t+dl/1000*q.L/19*sl)%q.L;moDraw()}
 MO.raf=requestAnimationFrame(moTick);
}
function moInit(){if(!$('#cmo'))return;if(MO.play===null)MO.play=!calm();moDraw();moBt();if(MO.play&&!MO.raf){MO.last=0;MO.raf=requestAnimationFrame(moTick)}}
const MOA={moPl(){MO.play=!MO.play;moInit()},moHj(){const i=cDay(now(),cyc());if(!i)return toast('Registre um período primeiro');MO.play=false;MO.t=Math.min(i.n-.5,moP().L-.1);moBt();moDraw()}};
const MOI={moT(v,e){MO.play=false;moBt();MO.t=+e.value;moDraw()}};
/* ---------- Flor do ciclo animada: uma petala por dia ---------- */
const RM={play:false,p0:0,raf:0,intro:0,seen:false};
const bk=x=>{const c=1.9,y=x-1;return 1+(c+1)*y*y*y+c*y*y};
function ringM(k,C,big){
 const i=cDay(k,C);if(!i)return ringC(k,C);const N=Math.max(i.L,i.n),w=(520/N).toFixed(1),w2=(560/N).toFixed(1),nw=i.late?C.len:i.L;
 const D=Array.from({length:N},(_,j)=>{const d=add(i.st,j),x=cDay(d,C)||i;return{d,ph:x.ph,ov:x.ov,fu:d>now()}});
 return`<svg class="rg0 rgm" data-n="${i.n}" data-l="${N}" data-t="de ${nw} previstos" data-f="${D.map(x=>x.ph).join()}" role="img" aria-label="Dia ${i.n} do ciclo, ${FA[i.ph][0].toLowerCase()}" viewBox="-178 -178 356 356"><defs><radialGradient id="rg${big?1:2}"><stop class="rc" stop-opacity=".5"/><stop class="rc" offset="1" stop-opacity="0"/></radialGradient></defs><circle class="rh" r="88" fill="url(#rg${big?1:2})"/>
 <g class="rs">${D.map((x,j)=>`<g transform="rotate(${j*360/N})"><path class="rp" ${big?`data-a="cyD" data-v="${x.d}"`:''} data-fu="${x.fu?1:''}" d="M0-92c-${w}-14-${w2}-34 0-48c${w2} 14 ${w} 34 0 48z" fill="${FA[x.ph][1]}"/>${x.ov?`<circle class="ro1" cy="-162" r="4" fill="none" stroke="${FA.fer[1]}" stroke-width="1.5"/><circle class="ro0" cy="-162" r="4" fill="${FA.fer[1]}"/>`:''}</g>`).join('')}</g>
 <g class="rl">${Array.from({length:big?9:0},()=>'<path d="M0-7c-4-3-4-9 0-13c4 4 4 10 0 13z"/>').join('')}</g><g class="rb0">${Array.from({length:big?14:0},(_,j)=>`<circle r="${2+j%3}" fill="${j%2?FA.fer[1]:'#E9C77B'}"/>`).join('')}</g>
 <text y="-24" text-anchor="middle" font-size="15" fill="var(--mut)" style="font-family:var(--sans)">Dia do ciclo</text><g class="rnw"><text class="rn" y="32" text-anchor="middle" font-size="58" fill="var(--ink)" style="font-family:var(--tit)">${i.n}</text></g><text class="rt" y="56" text-anchor="middle" font-size="14" fill="var(--mut)" style="font-family:var(--sans)">de ${nw} previstos</text></svg>`;
}
function rgFrame(s,T){
 const n=+s.dataset.n,N=+s.dataset.l,F=s._f??=s.dataset.f.split(','),P=s._p??=[...s.querySelectorAll('.rp')],big=!!s.querySelector('.rl path'),pl=RM.play&&big,ti=(T-RM.intro)/1000,DU=N*.5;let c=n-.5,cz=0,tp=0;
 if(pl){tp=(T-RM.p0)/1000;const y=tp%(DU+2.6);c=Math.min(N-.02,y/.5);cz=y>DU+.9?cl((y-DU-.9)/1.5):0}else if(ti<2.3)c=(n-.5)*ez(cl(ti/2));
 P.forEach((p,j)=>{const h=Math.exp(-((j+.5-c)**2)/.9)*(cz?1-cz:1),a=pl?Math.max(0,bk(cl((c-j+.15)/1.7)))*(1-ez(cl(cz*2.1-j/N*1.1))):Math.max(0,bk(cl((ti-j*1.5/N)/.75))),b=1+.05*Math.sin(T/780-j*.52);
  p.setAttribute('transform',`translate(0 ${(-92-h*5).toFixed(2)}) rotate(${((1-Math.min(1,a))*-70+2.4*Math.sin(T/1100-j*.4)).toFixed(2)}) scale(${(a*b*(1+h*.16)).toFixed(3)} ${(a*b*(1+h*.32)).toFixed(3)}) translate(0 92)`);
  p.style.opacity=pl?1:p.dataset.fu&&j>n-1?.42+.1*Math.sin(T/780-j*.52):1;const on=!pl&&ti>1.9&&j===n-1;if(p._o!==on){p._o=on;p.setAttribute('stroke',on?'var(--ink)':'none');p.setAttribute('stroke-width',on?1.8:0)}});
 s.querySelector('.rs').setAttribute('transform',`rotate(${(1.6*Math.sin(T/2600)).toFixed(2)})`);
 const j=cl(Math.floor(c),0,N-1),f=F[j],col=FA[f][1];if(s._c!==col){s._c=col;s.querySelectorAll('.rc').forEach(x=>x.style.stopColor=col)}s.querySelector('.rh').setAttribute('r',(84+7*Math.sin(T/700)).toFixed(1));
 const v=String(j+1),e=s.querySelector('.rn');if(e.textContent!==v){e.textContent=v;s._b=T}const q=1+.1*(1-cl((T-(s._b||0))/260));s.querySelector('.rnw').setAttribute('transform',`translate(0 14) scale(${q.toFixed(3)}) translate(0 -14)`);
 const t=pl?FA[f][0]:s.dataset.t,r=s.querySelector('.rt');if(r.textContent!==t)r.textContent=t;
 const o=s.querySelector('.ro1');if(o){const g=(T/1700)%1;o.setAttribute('r',4+g*11);o.style.opacity=(1-g)*(pl&&c<F.lastIndexOf('fer')?0:1);s.querySelector('.ro0').style.opacity=pl&&c<F.lastIndexOf('fer')?0:1}
 if(big){ // petalas soltas na menstruacao, polen na ovulacao
  const M=f==='men'&&!cz;s.querySelectorAll('.rl path').forEach((p,i)=>{const g=(T/2600+i/9)%1,A=(i*53%360+j*360/N*.2)*Math.PI/180,x=Math.sin(i*2.3)*66+12*Math.sin(T/600+i),y=-78+g*170;p.setAttribute('fill',FA.men[1]);p.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(g*260+i*40).toFixed(0)})`);p._a=(p._a||0)+((M?1:0)-(p._a||0))*.06;p.style.opacity=(p._a*Math.sin(g*Math.PI)*.38).toFixed(2)});
  const O=F.lastIndexOf('fer'),z=pl?(c-O-.2)/3.6:-1,A0=(O*360/N-90)*Math.PI/180;s.querySelectorAll('.rb0 circle').forEach((p,i)=>{const on=O>=0&&z>0&&z<1;p.style.opacity=on?1-z:0;if(on){const a=i/14*Math.PI*2,d=ez(z)*(20+i%4*7);p.setAttribute('cx',(Math.cos(A0)*146+Math.cos(a)*d).toFixed(1));p.setAttribute('cy',(Math.sin(A0)*146+Math.sin(a)*d).toFixed(1))}})}
}
function rgTick(T){
 RM.raf=0;const l=[...document.querySelectorAll('.rgm')];if(!l.length)return;
 if(!document.hidden)for(const s of l){const b=s.getBoundingClientRect();if(b.width&&b.bottom>0&&b.top<innerHeight)rgFrame(s,T)}
 if(!calm()||RM.play)RM.raf=requestAnimationFrame(rgTick);
}
function rgInit(){
 if(!document.querySelector('.rgm')){RM.play=false;return}const T=performance.now();
 if($('#v').classList.contains('in')){RM.intro=calm()?T-1e4:T+($('#cover').hidden?80:900);RM.play=false}
 document.querySelectorAll('.rgm').forEach(s=>rgFrame(s,T));rgBt();if(!RM.raf)RM.raf=requestAnimationFrame(rgTick);
}
const rgBt=()=>{$('.cyr')?.classList.toggle('pl0',RM.play);const b=$('#rgp');if(b)b.innerHTML=ic(RM.play?'square':'play')+(RM.play?'Voltar para hoje':'Ver o ciclo completo')};
MOA.rgP=()=>{RM.play=!RM.play;const T=performance.now();if(RM.play)RM.p0=T;else RM.intro=calm()?T-1e4:T;rgInit0()};
const rgInit0=()=>{rgBt();document.querySelectorAll('.rgm').forEach(s=>rgFrame(s,performance.now()));if(!RM.raf)RM.raf=requestAnimationFrame(rgTick)};
