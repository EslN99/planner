// Dados fixos: paletas, areas, hábitos prontos e ilustracoes.
const APP='Daily Planner'; // nome do app. Trocar aqui muda menu, capa e assinatura
const PAL=[
{id:'grafite',n:'Off white & Cinza',a:'#C9C5BE',s:'#F6F4F0',d:'#787570'},
{id:'areia',n:'Areia & Couro',a:'#A8927A',s:'#F5F0E8',d:'#4B3F36'},
{id:'rose',n:'Rosé Quartzo',a:'#C98A8B',s:'#F6ECEC',d:'#5E2A33'},
{id:'matcha',n:'Matcha & Sálvia',a:'#7E9680',s:'#EDF2ED',d:'#3B4A3D'},
{id:'latte',n:'Latte Quente',a:'#B08D72',s:'#F4EDE6',d:'#5A4030'},
{id:'lavanda',n:'Lavanda Empoeirada',a:'#9B8FB5',s:'#F1EEF6',d:'#463D5C'},
{id:'terracota',n:'Terracota Suave',a:'#C47B64',s:'#F6EAE5',d:'#6B3427'},
{id:'blush',n:'Blush Pêssego',a:'#D49582',s:'#F9EFEA',d:'#74453A'},
{id:'nevoa',n:'Azul Névoa',a:'#7D98A8',s:'#ECF1F4',d:'#34495A'},
{id:'espresso',n:'Espresso Minimal',a:'#5C4E46',s:'#F0ECE9',d:'#2F2723'}];
const MOM=[['manha','Manhã','sunrise'],['tarde','Tarde','sun'],['noite','Noite','moon'],['livre','Livre','leaf']];
const TYP=[['bool','Feito ou não'],['num','Com meta'],['scale','Escala de 1 a 5'],['avoid','Pausa ou evitar']];
/* Fotos no lugar das ilustracoes das areas */
const FOT={fe:'couro',pele:'banho',corpo:'pilates',agua:'piscina',sono:'cama',saude:'prato',mente:'lendo',casa:'hotel',foco:'agenda',social:'praia'};
const AREAS=[
['fe','Vida com Deus','book-heart'],['pele','Skincare & Beleza','sparkles'],['corpo','Corpo & Movimento','activity'],['agua','Alimentação & Hidratação','glass-water'],
['sono','Sono & Energia','moon'],['saude','Saúde & Bem-estar','heart'],['mente','Mente & Autocuidado','flower-2'],
['casa','Casa & Ambiente','house'],['foco','Estudos, Foco & Leitura','book-open'],['social','Vida Social & Finanças','coffee']
].map(([id,n,i])=>({id,n,i,on:true}));
const h=(title,type,time,x={})=>({title,type,time,freq:{t:'daily'},...x});
const D='daily',wk=n=>({t:'week',n});
// kw: palavras que a leitura simples reconhece. "a+b" exige as duas.
const PRE={
fe:[h('Leitura bíblica','bool','manha',{anchor:true,kw:['biblia','devocional']}),h('Oração','num','manha',{target:10,unit:'min',step:5,kw:['orei','oracao','orar']}),h('Culto de domingo','bool','livre',{freq:wk(1),kw:['culto','igreja']}),h('Anotar um motivo de gratidão','bool','noite',{kw:['gratidao','agradeci']})],
pele:[h('Skincare da manhã','bool','manha',{anchor:true,kw:['skincare+manha','skin care+manha']}),h('Skincare da noite','bool','noite',{kw:['skincare+noite','skin care+noite']}),h('Protetor solar','bool','manha',{kw:['protetor','filtro solar']}),h('Tirar a maquiagem','bool','noite',{kw:['maquiagem','demaquil']}),h('Hidratar os cabelos','bool','livre',{freq:wk(2),kw:['cabelo','capilar']}),h('Máscara facial','bool','noite',{freq:wk(2),kw:['mascara']}),h('Cuidar das unhas','bool','livre',{freq:wk(1),kw:['unha']})],
corpo:[h('Treino ou pilates','bool','livre',{freq:wk(4),anchor:true,kw:['pilates','treinei','treino','academia','musculacao']}),h('Caminhada','num','tarde',{target:30,unit:'min',step:5,kw:['caminh']}),h('Alongar','num','manha',{target:10,unit:'min',step:5,kw:['along','mobilidade']}),h('Passos','num','livre',{target:8000,unit:'passos',step:500,kw:['passos']}),h('Corrida','bool','manha',{freq:wk(2),kw:['corri','corrida']})],
agua:[h('Beber água','num','livre',{target:2,unit:'L',step:.25,anchor:true,kw:['agua']}),h('Frutas e vegetais','num','livre',{target:3,unit:'porções',step:1,kw:['fruta','vegeta','verdura','salada']}),h('Refeição equilibrada','bool','tarde',{kw:['refeicao','almocei bem','comi bem']}),h('Chá da noite','bool','noite',{kw:['cha ']}),h('Evitar refrigerante','avoid','livre',{kw:['refrigerante']})],
sono:[h('Sem telas antes de dormir','avoid','noite',{kw:['sem tela','telas','celular']}),h('Qualidade do sono','scale','manha',{kw:['dormi','sono']}),h('Horas de sono','num','manha',{target:8,unit:'h',step:.5,kw:['horas de sono','dormi+hora','dormi+h ']}),h('Deitar no horário','bool','noite',{kw:['deitei cedo','dormi cedo']})],
saude:[h('Vitaminas','bool','manha',{kw:['vitamina','suplemento']}),h('Energia','scale','tarde',{kw:['energia','cansada','disposta']}),h('Tomar sol','num','manha',{target:15,unit:'min',step:5,kw:['tomei sol','no sol']})],
mente:[h('Escrever no diário','bool','noite',{kw:['diario','journaling','escrevi']}),h('Respirar com calma','num','livre',{target:5,unit:'min',step:1,kw:['respir','medit']}),h('Momento offline','bool','livre',{kw:['offline']}),h('Um hobby só meu','bool','livre',{freq:wk(2),kw:['hobby']})],
casa:[h('Arrumar a cama','bool','manha',{kw:['cama']}),h('Reset de 10 minutos','bool','noite',{kw:['reset','arrumei a casa','organizei']}),h('Trocar a fronha','bool','livre',{freq:wk(1),kw:['fronha']})],
foco:[h('Leitura','num','noite',{target:20,unit:'min',step:5,kw:['leitura','li ','lendo']}),h('Bloco de foco','num','tarde',{target:2,unit:'blocos',step:1,kw:['foco','estudei']}),h('Praticar idioma','num','livre',{target:15,unit:'min',step:5,freq:wk(3),kw:['idioma','ingles','espanhol','frances']})],
social:[h('Tempo com quem amo','bool','livre',{freq:wk(2),kw:['amiga','familia','amigos']}),h('Registrar gastos','bool','noite',{kw:['gastos']}),h('Dia sem compra por impulso','avoid','livre',{kw:['impulso','nao comprei']})]};
const PACK=[['Skincare Básico','pele',[0,1,2]],['Rotina Noturna Leve','sono',[0,3,1]],['Hidratação','agua',[0,1]],['Corpo em Movimento','corpo',[0,1,2]],['Casa em Calma','casa',[0,1,2]],['Mente Leve','mente',[0,1,2]],['Vida com Deus','fe',[0,1]]];
const NIV={mood:['Humor',['Muito pesado','Pesado','Neutro','Leve','Muito leve']],energy:['Energia',['Muito baixa','Baixa','Média','Boa','Alta']],skin:['Pele',['Sensível','Irritada','Normal','Boa','Radiante']],sleep:['Sono',['Péssimo','Ruim','Ok','Bom','Ótimo']]};
const QST=['Como me senti nesta semana?','O que funcionou bem?','O que quero simplificar?','Do que me orgulho?'];

const mix=(a,b,t)=>{const p=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16)),A=p(a),B=p(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const uri=s=>'data:image/svg+xml,'+encodeURIComponent(s);
// Ilustracoes originais, tingidas pela paleta. Luz sempre da esquerda.
const artCache={};
function art(k,p0,nt){
 const id=k+p0.id+(nt?'n':'');if(artCache[id])return artCache[id];
 const p=nt?{s:mix(p0.d,'#1B1715',.5),a:mix(p0.a,p0.d,.3),d:mix(p0.d,'#120F0E',.35)}:p0;
 const S=p.s,A=p.a,D=p.d,W=nt?mix(p0.s,p0.a,.22):'#FFFDFA',w1=mix(S,A,.16),w2=mix(S,A,.34),m=mix(A,S,.3),dk=mix(A,D,.45),ln=mix(W,A,.12),sh=mix(S,D,.3);
 const g=(n,a,b,v)=>`<linearGradient id="${n}" ${v?'x2="0" y2="1"':''}><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
 const win=`<g fill="${W}" opacity="${nt?.13:.5}"><path d="M30 40l70 26v110l-70-34zM110 70l70 26v110l-70-34zM30 154l70 34v96l-70-40zM110 192l70 34v96l-70-40z"/></g>`;
 const room=(y,wall=w1,fl=w2)=>`<path fill="${wall}" d="M0 0h400v500H0z"/>${win}<path fill="${fl}" d="M0 ${y}h400v${500-y}H0z"/>`;
 const cast=(x,y,rx,ry=14)=>`<ellipse cx="${x+34}" cy="${y}" rx="${rx+24}" ry="${ry}" fill="${sh}" opacity=".55"/>`;
 const leaf=(x,y,r,s=1,c=dk)=>`<path transform="translate(${x} ${y}) rotate(${r}) scale(${s})" fill="${c}" d="M0 0C-16-20-14-48 0-66 14-48 16-20 0 0z"/>`;
 const B={
 pele:room(370)+cast(170,440,60)+`<rect x="112" y="248" width="104" height="192" rx="20" fill="url(#a)"/><rect x="112" y="312" width="104" height="80" fill="${W}"/><path stroke="${dk}" stroke-width="3" d="M134 338h60M144 354h40"/><rect x="146" y="214" width="36" height="36" rx="5" fill="${W}"/><rect x="152" y="146" width="24" height="70" rx="12" fill="${dk}"/><rect x="122" y="262" width="9" height="164" rx="4" fill="${W}" opacity=".45"/>`+cast(288,440,48,12)+`<path fill="${ln}" d="M236 384h108v42a14 14 0 0 1-14 14h-80a14 14 0 0 1-14-14z"/><rect x="230" y="356" width="120" height="32" rx="8" fill="${m}"/><path fill="${sh}" opacity=".35" d="M310 388h34v38a14 14 0 0 1-14 14h-20z"/>`,
 corpo:room(330)+`<path fill="${m}" d="M0 398l250-46 150 44v104H0z"/><path fill="${A}" opacity=".5" d="M0 440l270-50 130 40v14l-130-38L0 458z"/>`+cast(270,404,64)+`<circle cx="272" cy="328" r="80" fill="url(#b)"/><path fill="${W}" opacity=".35" d="M214 300a66 66 0 0 1 42-40c-20 14-32 30-34 48z"/>`+cast(120,450,58,12)+`<rect x="62" y="372" width="140" height="78" rx="39" fill="${dk}"/><circle cx="101" cy="411" r="39" fill="${m}"/><path d="M101 411m-26 0a26 26 0 1 1 26 26m0-39a13 13 0 1 1-13 13" fill="none" stroke="${dk}" stroke-width="5"/>`,
 agua:room(360)+cast(200,440,66)+`<path fill="${W}" opacity=".7" d="M126 190h148l-16 236a16 16 0 0 1-16 14h-84a16 16 0 0 1-16-14z"/><path fill="url(#a)" opacity=".62" d="M131 262h138l-11 164a16 16 0 0 1-16 14h-84a16 16 0 0 1-16-14z"/><ellipse cx="200" cy="262" rx="69" ry="12" fill="${W}" opacity=".8"/><circle cx="262" cy="196" r="40" fill="${W}"/><circle cx="262" cy="196" r="34" fill="${m}"/><path stroke="${W}" stroke-width="4" d="M262 162v68M228 196h68M238 172l48 48M286 172l-48 48"/><path stroke="${W}" stroke-width="7" stroke-linecap="round" opacity=".8" d="M144 216l12 186"/>`+leaf(176,266,-40,.7)+leaf(186,268,8,.6),
 sono:`<path fill="${mix(D,A,.35)}" d="M0 0h400v500H0z"/><path fill="${mix(D,A,.12)}" d="M214 50h134v190H214z"/><circle cx="288" cy="122" r="34" fill="${W}"/><circle cx="302" cy="112" r="30" fill="${mix(D,A,.12)}"/><path stroke="${m}" stroke-width="6" fill="none" d="M214 50h134v190H214zM281 50v190"/><path fill="${m}" d="M0 226h176v120H0z"/><path fill="${w1}" d="M0 330h400v170H0z"/><rect x="24" y="268" width="150" height="80" rx="32" fill="${W}"/><path fill="${w2}" d="M0 500V380c70-34 130 14 210-10s130-20 190 4v126z"/><path fill="none" stroke="${A}" stroke-width="3" opacity=".6" d="M40 500c30-50 60-70 110-84M200 500c20-60 70-80 150-90M300 500c10-30 40-50 100-56"/>`,
 saude:room(350)+cast(200,442,96,16)+[[142,292],[204,268],[262,296],[204,318]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="42" fill="url(#b)"/><circle cx="${x-14}" cy="${y-16}" r="7" fill="${W}" opacity=".5"/>`).join('')+leaf(206,234,38,.8)+leaf(204,234,-28,.6)+`<path fill="${ln}" d="M74 318h252c0 74-50 122-94 124h-64c-44-2-94-50-94-124z"/><path fill="${sh}" opacity=".35" d="M264 318h62c0 74-50 122-94 124 24-26 34-70 32-124z"/>`,
 mente:room(340)+`<path fill="${W}" d="M36 440l130-50 34 18 34-18 130 50-150 34-14-8-14 8z"/><path stroke="${m}" stroke-width="3" d="M82 438l84-30M96 448l86-28M318 438l-84-30M304 448l-86-28"/><path stroke="${dk}" stroke-width="4" d="M200 408v58"/>`+cast(200,366,40,10)+`<rect x="150" y="238" width="100" height="128" rx="12" fill="url(#c)"/><rect x="172" y="284" width="56" height="42" fill="${W}"/><path stroke="${D}" stroke-width="3" d="M200 238v-18"/><path fill="#FFF3D6" d="M200 150c22 30 24 70 0 72-24-2-22-42 0-72z"/><path fill="${m}" d="M200 188c9 12 10 30 0 32-10-2-9-20 0-32z"/>`,
 casa:room(380)+`<path fill="none" stroke="${dk}" stroke-width="4" d="M206 300c-6-70-40-110-70-150M208 300c4-90 30-130 60-180M207 270c30-30 60-40 90-44"/>`+[[136,150,-30],[160,186,-70],[172,212,20],[268,120,24],[250,152,70],[238,178,-20],[296,226,70],[262,238,20],[190,240,-60]].map(a=>leaf(a[0],a[1],a[2],.62,a[0]%4?dk:m)).join('')+cast(208,434,50)+`<path fill="url(#c)" d="M186 292h44c-2 40 44 50 44 92 0 34-28 50-66 50s-66-16-66-50c0-42 46-52 44-92z"/><path fill="${sh}" opacity=".3" d="M216 292h14c-2 40 44 50 44 92 0 34-28 50-66 50 40-30 30-80 8-142z"/>`,
 foco:room(380)+cast(170,452,100,12)+`<rect x="70" y="412" width="212" height="40" rx="5" fill="${dk}"/><path fill="${W}" d="M80 420h196v24H80z"/><rect x="86" y="372" width="190" height="40" rx="5" fill="${m}"/><rect x="76" y="336" width="196" height="36" rx="5" fill="${W}"/><path stroke="${A}" stroke-width="3" d="M112 354h70"/><path fill="${A}" d="M236 336h18v60l-9-10-9 10z"/><path fill="none" stroke="${D}" stroke-width="6" d="M330 452V244l-70-60"/><path fill="url(#b)" d="M200 226l54-86 56 50-64 62z"/><path fill="#FFF3D6" opacity=".4" d="M206 230l40 22-20 84H76z"/><rect x="298" y="446" width="66" height="10" rx="5" fill="${D}"/>`,
 social:`<path fill="${w2}" d="M0 0h400v500H0z"/><path fill="${W}" opacity=".4" d="M0 60l400 190v90L0 150zM0 200l400 190v60L0 260z"/><ellipse cx="216" cy="268" rx="176" ry="196" fill="${sh}" opacity=".5"/><ellipse cx="200" cy="250" rx="176" ry="196" fill="${ln}"/><ellipse cx="200" cy="250" rx="158" ry="178" fill="${w1}"/>`+[[150,190],[248,316]].map(([x,y])=>`<circle cx="${x+12}" cy="${y+12}" r="66" fill="${sh}" opacity=".4"/><circle cx="${x}" cy="${y}" r="66" fill="${W}"/><rect x="${x+38}" y="${y-9}" width="38" height="18" rx="9" fill="${W}"/><circle cx="${x}" cy="${y}" r="42" fill="${ln}"/><circle cx="${x}" cy="${y}" r="36" fill="${dk}"/><path fill="${W}" opacity=".75" d="M${x} ${y+20}c-34-22-18-42 0-28 18-14 34 6 0 28z"/>`).join('')+leaf(262,196,30,.9)+leaf(262,196,70,.8,m)+leaf(262,196,-14,.7,m)};
 return artCache[id]=uri(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="1000" viewBox="0 0 400 500"><defs>${g('a',m,A)}<radialGradient id="b" cx=".3" cy=".28" r=".85"><stop stop-color="${m}"/><stop offset="1" stop-color="${dk}"/></radialGradient>${g('c',W,m)}</defs>${B[k]||ARTX(k,{S,A,D,W,m,dk})||B.casa}</svg>`);
}
function floral(c){
 const f=(x,y,s,r)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${[0,72,144,216,288].map(a=>`<path transform="rotate(${a})" d="M0-5C-17-14-17-36-3-38c2 3 4 3 6 0C17-36 17-14 0-5zM0-10v-15M-4-12l-5-12M4-12l5-12"/>`).join('')}<circle r="5"/><circle r="1.5"/></g>`;
 const l=(x,y,r)=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 0c12-6 22-22 20-42C6-34-4-18 0 0zM0 0c6-14 12-26 20-42M5-10l11-4M9-19l9-5"/></g>`;
 const all=f(44,46,1,10)+f(136,96,.82,40)+f(60,146,.7,-15)+f(140,8,.6,0)+f(140,188,.6,0)+l(78,66,40)+l(98,84,-80)+l(20,96,170)+l(90,140,20)+l(110,142,120)+l(24,176,-30)+l(92,20,-40)+l(170,140,150)+l(176,52,-10);
 return uri(`<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 180 180" fill="none" stroke="${c}" stroke-width="1.3">${[-180,0,180].flatMap(x=>[-180,0,180].map(y=>`<g transform="translate(${x} ${y})">${all}</g>`)).join('')}</svg>`);
}
