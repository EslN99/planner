// Virada: olhar o ano que passou, entender e levar metas prontas para a aba Metas. Carrega depois de painel.js.
'use strict';
/* Dias de espera desde o primeiro uso. O aquecimento tem uma pergunta por dia. */
const VIR_D=7;
const VY=()=>{const t=now();return +t.slice(0,4)+(+t.slice(5,7)>=11?1:0)}; // de novembro em diante, ja olha para o ano seguinte
const VR=(w)=>{const d=VD().vir??={},y=VY();return w?d[y]??={a:{},i:0}:d[y]||{a:{},i:0}};
/* Primeiro dia de uso. Quem ja usava conta a partir do primeiro habito. */
function virD0(){if(demo)return add(now(),-30);if(!P().d0){P().d0=S.main.habits.map(h=>h.start).filter(Boolean).concat(now()).sort()[0];save()}return P().d0}
const virDia=()=>Math.max(1,diff(virD0(),now())+1),virOk=()=>virDia()>VIR_D;

/* ---------- Perguntas ---------- */
const VAR=[['corpo','Corpo','Corpo e saúde'],['mente','Mente','Mente e emoções'],['dinheiro','Dinheiro','Dinheiro'],['trabalho','Trabalho','Trabalho'],['estudo','Estudos','Estudos e aprendizado'],['amor','Relações','Relações'],['casa','Casa','Casa'],['lazer','Lazer','Lazer e descanso']];
const vaN=k=>VAR.find(x=>x[0]===k)[2];
const ENG=[['natureza','Natureza'],['familia','Família'],['amigas','Amizades'],['amor','Amor'],['treino','Movimento'],['trabalho','Trabalho'],['estudo','Aprender'],['fe','Fé'],['criar','Criar coisas'],['viagem','Viagens'],['casa','Casa em ordem'],['so','Tempo só meu']];
const DRE=[['celular','Celular demais'],['sono','Pouco sono'],['sim','Dizer sim para tudo'],['contas','Contas apertadas'],['trabalho','Trabalho demais'],['comparar','Me comparar'],['bagunca','Bagunça'],['relacao','Relação difícil'],['rotina','Falta de rotina'],['adiar','Deixar para depois'],['solidao','Solidão'],['cobranca','Me cobrar demais']];
const TRV={tempo:['Falta de tempo',t=>`Reservar ${t} minutos na agenda`],paro:['Começo e paro',()=>'Fazer só a metade nas duas primeiras semanas'],cansaco:['Cansaço',()=>'Escolher o horário em que tenho mais energia'],comeco:['Não sei por onde começar',()=>'Escrever só o primeiro passo'],grana:['Falta de dinheiro',()=>'Buscar uma opção gratuita ou mais barata'],medo:['Medo de errar',()=>'Testar em pequeno antes de decidir'],so:['Falta de apoio',()=>'Contar para alguém que vai me acompanhar'],cheia:['Coloco os outros antes',()=>'Avisar em casa que esse horário é meu']};
const DES=[['tudo','Começo com tudo e perco o ritmo','Comece menor do que você consegue.','Nas duas primeiras semanas, faça só a metade. O ritmo vem antes da intensidade.'],['falho','Se falho um dia, largo','Combine com você: nunca dois dias seguidos.','Falhar um dia não muda nada. Voltar no dia seguinte muda tudo.'],['esqueco','Eu esqueço','Cole o novo hábito em um que já existe.','Depois do café, antes do banho, ao deitar. O hábito antigo vira o lembrete.'],['muito','Quero mudar tudo de uma vez','Uma meta por vez.','Abra a segunda só quando a primeira estiver leve. As outras continuam aqui.'],['sentido','Perco a vontade no caminho','Olhe o que já andou, toda semana.','Marque cada passo e faça a revisão aos domingos. Progresso visível puxa o próximo.'],['so','Falta alguém comigo','Conte a sua meta para uma pessoa.','Mande a ela um resumo por semana. Companhia sustenta nos dias difíceis.']];
const VW=['Conquista','Recomeço','Correria','Aprendizado','Mudança','Pausa','Resistência','Alegria'];
const VPAL={corpo:['Força','Energia'],mente:['Calma','Leveza'],dinheiro:['Clareza','Liberdade'],trabalho:['Coragem','Direção'],estudo:['Curiosidade','Constância'],amor:['Presença','Afeto'],casa:['Ordem','Aconchego'],lazer:['Respiro','Prazer']};
/* As sete primeiras sao tambem o aquecimento */
const VQ1=y=>[
{id:'pal',k:'um',t:`Se ${y} fosse uma palavra, qual seria?`,o:VW.map(x=>[x,x])},
{id:'guardar',k:'txt',t:`Que momento de ${y} você quer guardar?`,p:'Pode ser simples. Um café, uma conversa, uma viagem.'},
{id:'orgulho',k:'txt',t:'Do que você se orgulha, mesmo que ninguém tenha visto?',p:'O que você sustentou, encerrou ou teve coragem de começar.'},
{id:'eng',k:'ate',t:'O que te deu energia?',s:'Até 3.',o:ENG},
{id:'dre',k:'ate',t:'E o que mais drenou?',s:'Até 3.',o:DRE},
{id:'aprendi',k:'txt',t:`O que ${y} te ensinou sobre você?`,p:'Uma frase basta.'},
{id:'deixar',k:'txt',t:`O que você não quer levar para ${y+1}?`,p:'Um hábito, uma cobrança, um compromisso.'}];

/* ---------- Metas: [o que ela quer, meta, passos, meses, habito] ---------- */
const hb=(title,type,time,x={})=>({title,type,time,freq:{t:'daily'},...x}),sem=n=>({freq:{t:'week',n}}),mi=t=>({target:t,unit:'min',step:5});
const VG={
corpo:{ar:'corpo',tr:['tempo','paro','cansaco','comeco'],g:{
mov:['Me mexer toda semana',t=>`Me exercitar ${t>=40?4:3} vezes por semana`,['Escolher uma atividade que eu goste','Completar duas semanas seguidas','Completar três meses'],3,t=>['corpo',hb(`Movimento de ${t} min`,'bool','livre',sem(t>=40?4:3))]],
dormir:['Dormir melhor',()=>'Dormir no horário em 5 noites por semana',['Definir a hora de deitar','Carregar o celular fora do quarto','Manter por quatro semanas'],2,()=>['sono',hb('Deitar no horário','bool','noite',sem(5))]],
exames:['Colocar os exames em dia',()=>'Fazer meus exames de rotina',['Listar as consultas que faltam','Marcar a primeira','Fazer os exames','Levar os resultados'],3],
comer:['Comer com mais cuidado',()=>'Preparar comida em casa 4 vezes por semana',['Escolher cinco refeições fáceis','Montar o cardápio da semana','Repetir por um mês'],3,()=>['agua',hb('Refeição feita em casa','bool','livre',sem(4))]]}},
mente:{ar:'mente',tr:['tempo','cansaco','cheia','so'],g:{
calma:['Ter mais calma no dia',t=>`Ter ${Math.min(t,20)} minutos só de pausa por dia`,['Escolher o momento da pausa','Deixar o celular em outro cômodo','Manter por 21 dias'],2,t=>['mente',hb('Pausa sem tela','num','livre',mi(Math.min(t,20)))]],
terapia:['Cuidar da minha saúde mental',()=>'Começar ou retomar a terapia',['Pedir duas indicações','Marcar a primeira conversa','Ir a quatro sessões'],2],
tela:['Usar menos o celular',()=>'Ter noites sem celular durante a semana',['Ver quanto tempo uso hoje','Silenciar o que não importa','Guardar o celular uma hora antes de dormir'],2,()=>['sono',hb('Noite sem celular','bool','noite',sem(5))]],
diario:['Me entender melhor',()=>'Escrever no diário 3 vezes por semana',['Escolher o horário','Escrever três linhas por vez','Reler o primeiro mês'],3,()=>['mente',hb('Três linhas no diário','bool','noite',sem(3))]]}},
dinheiro:{ar:'social',tr:['grana','comeco','paro','medo'],g:{
controle:['Saber para onde ele vai',()=>'Anotar meus gastos por 90 dias',['Lançar as contas fixas','Definir um limite por categoria','Fechar o primeiro mês'],3,()=>['social',hb('Anotar os gastos','bool','noite')]],
reserva:['Ter uma reserva',y=>'Montar minha reserva',['Descobrir quanto gasto por mês','Definir um valor para guardar','Guardar no dia em que recebo','Juntar o primeiro mês de gastos'],12,()=>['social',hb('Olhar minhas finanças','bool','livre',sem(1))]],
divida:['Sair das dívidas',()=>'Quitar minhas dívidas',['Listar todas, com juros','Negociar a mais cara','Cortar um gasto fixo','Quitar a primeira'],12,()=>['social',hb('Olhar minhas finanças','bool','livre',sem(1))]],
sonho:['Realizar um sonho que custa',()=>'Juntar o valor de um sonho',['Escrever o sonho e o preço','Dividir pelos meses','Separar em uma conta só dele','Chegar à metade'],12]}},
trabalho:{ar:'foco',tr:['medo','tempo','comeco','cansaco'],g:{
crescer:['Crescer onde estou',()=>'Conquistar o próximo passo na carreira',['Escrever o que eu quero alcançar','Pedir um retorno sincero','Assumir um projeto visível','Conversar sobre o próximo passo'],6],
mudar:['Mudar de trabalho',()=>'Fazer minha mudança de trabalho',['Listar o que não abro mão','Atualizar o currículo','Falar com três pessoas da área','Enviar cinco candidaturas'],6],
limite:['Trabalhar com mais limites',()=>'Encerrar o trabalho no horário 4 dias por semana',['Definir a hora de parar','Avisar quem precisa saber','Silenciar mensagens depois dela'],2,()=>['foco',hb('Parar no horário','bool','tarde',sem(4))]],
projeto:['Tirar um projeto do papel',()=>'Colocar meu projeto no mundo',['Resumir a ideia em uma frase','Fazer a versão mais simples','Mostrar para cinco pessoas','Lançar'],6,t=>['foco',hb(`${t} min no meu projeto`,'bool','livre',sem(3))]]}},
estudo:{ar:'foco',tr:['tempo','cansaco','paro','comeco'],g:{
ler:['Ler mais',t=>`Ler ${t<=10?6:t<=20?12:20} livros`,['Escolher os três primeiros','Terminar o primeiro','Chegar à metade'],12,t=>['foco',hb('Leitura','num','noite',mi(Math.min(t,30)))]],
curso:['Terminar um curso',()=>'Concluir um curso do começo ao fim',['Escolher um só','Marcar os dias de aula','Chegar à metade','Terminar'],6,t=>['foco',hb(`Estudar ${t} min`,'bool','livre',sem(3))]],
idioma:['Destravar um idioma',()=>'Conversar em outro idioma por 15 minutos',['Escolher o método','Praticar quatro semanas','Ter a primeira conversa','Ver um filme sem legenda'],12,t=>['foco',hb('Praticar o idioma','num','livre',mi(Math.min(t,30)))]],
prova:['Passar em uma prova',()=>'Passar na minha prova',['Ler o edital ou programa','Montar o cronograma','Fazer o primeiro simulado','Revisar os erros'],12,t=>['foco',hb(`Estudar ${t} min`,'bool','livre',sem(5))]]}},
amor:{ar:'social',tr:['tempo','cansaco','medo','cheia'],g:{
familia:['Mais tempo com a família',()=>'Ter um momento com a família toda semana',['Escolher o dia','Combinar o primeiro','Manter por dois meses'],3,()=>['social',hb('Momento em família','bool','livre',sem(1))]],
amigas:['Ver mais as amizades',()=>'Encontrar minhas amizades duas vezes por mês',['Listar quem faz bem','Marcar o primeiro encontro','Criar uma data fixa'],3,()=>['social',hb('Falar com uma amizade','bool','livre',sem(1))]],
casal:['Cuidar do relacionamento',()=>'Ter um encontro a dois a cada quinze dias',['Conversar sobre o que faz falta','Marcar o primeiro','Revezar quem escolhe'],3],
nao:['Colocar limites',()=>'Dizer não ao que me sobrecarrega',['Listar o que aceito sem querer','Ensaiar uma frase gentil','Dizer o primeiro não','Sair de um compromisso'],3]}},
casa:{ar:'casa',tr:['tempo','cansaco','grana','so'],g:{
ordem:['Casa em ordem, sem peso',()=>'Manter a casa em ordem com 15 minutos por dia',['Dividir por cômodo','Combinar as tarefas de cada um','Manter por um mês'],2,()=>['casa',hb('15 min de ordem','bool','noite')]],
soltar:['Ter menos coisas',()=>'Organizar um cômodo por mês',['Começar pelo armário','Separar o que vai para doação','Terminar o segundo cômodo'],6],
canto:['Deixar com a minha cara',()=>'Renovar um canto da casa',['Escolher o canto','Juntar referências no mural','Definir quanto posso gastar','Terminar'],4],
mudar:['Mudar de casa',()=>'Preparar minha mudança de casa',['Definir bairro e valor','Visitar cinco lugares','Guardar o valor da entrada','Assinar'],12]}},
lazer:{ar:'mente',tr:['cheia','tempo','grana','so'],g:{
viajar:['Viajar',y=>'Fazer uma viagem que eu quero muito',['Escolher o destino','Definir data e valor','Comprar a passagem','Reservar a estadia'],10],
hobby:['Ter um hobby',()=>'Ter um hobby só meu',['Escolher um','Fazer a primeira vez','Repetir por um mês'],3,()=>['mente',hb('Tempo do meu hobby','bool','livre',sem(1))]],
folga:['Descansar sem culpa',()=>'Ter meio dia livre por semana',['Escolher o dia','Bloquear na agenda','Não marcar nada por um mês'],2,()=>['mente',hb('Meio dia livre','bool','livre',sem(1))]],
eu:['Ter tempo só meu',t=>`Ter ${t} minutos só meus por dia`,['Escolher o horário','Avisar em casa','Manter por 21 dias'],2,t=>['mente',hb('Tempo só meu','num','livre',mi(t))]]}}};
const DREG={celular:['mente','tela'],sono:['corpo','dormir'],sim:['amor','nao'],contas:['dinheiro','controle'],trabalho:['trabalho','limite'],comparar:['mente','tela'],bagunca:['casa','ordem'],relacao:['amor','nao'],rotina:['mente','calma'],adiar:['trabalho','projeto'],solidao:['amor','amigas'],cobranca:['lazer','folga']};
/* Palavras nas respostas abertas que apontam uma meta */
const VKW=[[/viag|viaj/,'lazer','viajar'],[/livro|leitura|\bler\b/,'estudo','ler'],[/ingles|espanhol|idioma|frances/,'estudo','idioma'],[/divida|cartao de credito/,'dinheiro','divida'],[/dinheiro|guardar|economi|reserva/,'dinheiro','reserva'],[/insonia|dormir|\bsono\b/,'corpo','dormir'],[/pilates|academia|treino|corrida|exercicio/,'corpo','mov'],[/terapia|ansiedade|psicolog/,'mente','terapia'],[/prova|concurso|vestibular|residencia/,'estudo','prova'],[/negocio|empreend|projeto|loja/,'trabalho','projeto'],[/amig/,'amor','amigas'],[/familia|\bmae\b|\bpai\b|filh/,'amor','familia'],[/celular|instagram|redes sociais/,'mente','tela']];

/* Sequencia: muda conforme as areas escolhidas */
function vSeq(r){
 const y=VY(),a=r.a,f=a.foco||[];
 return[...VQ1(y-1).map(q=>({...q,e:0})),
 {id:'nota',e:1,k:'nota',t:'Como está cada parte da sua vida hoje?',s:'Arraste. Não existe resposta certa.'},
 {id:'foco',e:1,k:'ate',t:`O que você quer mudar em ${y}?`,s:'De 1 a 3. Menos é mais.',o:VAR.map(x=>[x[0],x[2]+' '+(a.nota?.[x[0]]??5)]),req:1},
 ...f.flatMap(k=>[{id:'tr_'+k,e:2,k:'um',h:vaN(k),t:'O que mais te trava aqui?',o:VG[k].tr.map(t=>[t,TRV[t][0]])},{id:'q_'+k,e:2,k:'ate',n:2,h:vaN(k),t:`O que seria uma vitória em ${y}?`,s:'Até 2, ou escreva a sua.',o:Object.entries(VG[k].g).map(([i,g])=>[i,g[0]]),x:'x_'+k,req:1}]),
 {id:'tempo',e:3,k:'um',t:'Quanto tempo por dia você tem de verdade?',s:'Suas metas vão caber nele.',o:[['10','10 min'],['20','20 min'],['40','40 min'],['60','1 hora ou mais']]},
 {id:'des',e:3,k:'um',t:'Quando uma meta não vai para frente, o que costuma acontecer?',o:DES.map(d=>[d[0],d[1]])},
 {id:'palN',e:3,k:'um',t:`Qual palavra vai guiar ${y}?`,o:[...new Set([...f.flatMap(k=>VPAL[k]),'Constância','Leveza'])].slice(0,7).map(x=>[x,x]),x:'palX',xp:'Ou escreva a sua'},
 {id:'carta',e:3,k:'txt',t:'Escreva uma carta para você.',s:`Ela fica guardada e abre em dezembro de ${y}. Opcional.`,p:'O que você quer que ela saiba? O que espera que ela tenha vivido?',g:1}];
}
const VET=y=>['Olhar '+(y-1),'Medir','Entender','Planejar '+y];
const vTem=(r,q)=>{const v=r.a[q.id];return Array.isArray(v)?v.length>0:q.k==='nota'?!!v:!!String(v??'').trim()};

/* ---------- Leitura das respostas ---------- */
const vNota=(r,k)=>r.a.nota?.[k]??5;
function vMetas(r){
 const a=r.a,y=VY(),t=+(a.tempo||20),out=[],tem=new Set(),base=now()<y+'-01-01'?y+'-01-01':now();
 const pz=n=>{const m=mAdd(base.slice(0,7),n-1),k=m+'-'+mEnd(m);return k>y+'-12-31'?y+'-12-31':k};
 const bota=(k,g,pq)=>{const id=k+'.'+g;if(tem.has(id)||out.length>=8)return;tem.add(id);const[,n,st,m,h]=VG[k].g[g],tr=(a.foco||[]).includes(k)&&TRV[a['tr_'+k]];out.push({id,n:n(t),pq,st:[...(tr?[tr[1](t)]:[]),...st],k:pz(m),hab:h?.(t)})};
 const f=[...(a.foco||[])].sort((p,q)=>vNota(r,p)-vNota(r,q));
 for(const i of[0,1])for(const k of f){const g=(a['q_'+k]||[])[i];if(g)bota(k,g,`Você quer mudar ${vaN(k).toLowerCase()}. Hoje a nota é ${vNota(r,k)}.`)}
 for(const k of f){const x=(a['x_'+k]||'').trim();if(x){const tr=TRV[a['tr_'+k]];out.push({id:'x.'+k,n:cap(x).slice(0,120),pq:'Você escreveu assim.',st:[tr?tr[1](t):'Escrever só o primeiro passo','Fazer o primeiro passo esta semana','Rever daqui a um mês'],k:pz(6)})}}
 let n=0;for(const d of a.dre||[])if(n<2){const[k,g]=DREG[d],q=out.length;bota(k,g,`O que pesou em ${y-1}: ${DRE.find(x=>x[0]===d)[1].toLowerCase()}.`);if(out.length>q)n++}
 const tx=norm(['guardar','orgulho','aprendi','deixar','carta'].map(k=>a[k]||'').join(' ')),hit=VKW.find(([re,k,g])=>re.test(tx)&&!tem.has(k+'.'+g));if(hit)bota(hit[1],hit[2],'Apareceu nas suas respostas.');
 const e=(a.eng||[])[0];if(e&&out.length<8)out.push({id:'e.'+e,n:`Proteger um horário por semana para ${({so:'mim',criar:'criar',estudo:'aprender',familia:'a família',amigas:'as amizades',amor:'o amor',treino:'me movimentar',trabalho:'o trabalho que eu gosto',fe:'a minha fé',viagem:'planejar viagens',casa:'a minha casa',natureza:'estar na natureza'})[e]}`,pq:`Foi o que te deu energia em ${y-1}.`,st:['Escolher o dia','Bloquear na agenda','Manter por um mês'],k:pz(3)});
 return[...out,...(r.own||[])].map(m=>({...m,...r.ed?.[m.id]}));
}
function vLeit(r){
 const a=r.a,y=VY(),n=VAR.map(x=>[x[0],vNota(r,x[0])]).sort((p,q)=>q[1]-p[1]),md=n.reduce((s,x)=>s+x[1],0)/8,N=k=>vNota(r,k),D=k=>(a.dre||[]).includes(k),L=[];
 const nm=l=>l.map(k=>ENG.find(x=>x[0]===k)[1].toLowerCase()).join(', ').replace(/, ([^,]*)$/,' e $1');
 if(md<=4)L.push(['Foi um ano pesado','Poucas metas, bem pequenas, são o melhor começo.']);
 else if(n[7][1]>=7)L.push(['Sua vida está equilibrada',`${y} pode ser para aprofundar, não para consertar.`]);
 else if(n[0][1]-n[7][1]>=5)L.push(['Suas áreas andam em ritmos diferentes',`Uma recebeu muito de você: ${vaN(n[0][0]).toLowerCase()}. Outra ficou esperando: ${vaN(n[7][0]).toLowerCase()}.`]);
 if(D('sono')&&N('corpo')<=6)L.push(['O sono vem primeiro','Dormir pouco deixa todo o resto mais difícil. Comece por ele.']);
 if((D('sim')||D('cobranca'))&&N('lazer')<=6)L.push(['Sobrou pouco espaço para você','Você cuidou de muita coisa. Agora entre na própria agenda.']);
 if(D('trabalho')&&(N('amor')<=6||N('lazer')<=6))L.push(['O trabalho ocupou o lugar do resto','Um limite claro devolve tempo sem precisar de mais esforço.']);
 if((D('contas')||a.foco?.includes('dinheiro'))&&N('dinheiro')<=5)L.push(['Clareza antes de economia','Saber para onde o dinheiro vai já diminui o peso.']);
 if(D('celular')&&D('comparar'))L.push(['Celular e comparação andam juntos','Menos tela à noite costuma aliviar os dois.']);
 if(D('adiar')||D('rotina'))L.push(['Falta um horário, não vontade','O que tem dia e hora acontece mais.']);
 if(D('solidao')&&N('amor')<=6)L.push(['Companhia também é meta','Uma mensagem por semana já abre caminho.']);
 if(L.length<3&&a.eng?.length)L.push(['Você já sabe o que te faz bem',`${cap(nm(a.eng))}. Proteja isso antes de somar coisas novas.`]);
 if(!L.length)L.push(['Um ponto de partida firme',`Comece por ${vaN(n[7][0]).toLowerCase()}. É onde um passo pequeno aparece mais.`]);
 return{L:L.slice(0,3),top:n[0],low:n[7]};
}

/* ---------- Flor: cada petala e uma area ---------- */
const vPet=n=>(.22+.78*n/10).toFixed(3);
const flor=(r,c='')=>`<svg class="flo ${c}" width="320" height="300" viewBox="0 0 320 300" role="img" aria-label="${VAR.map(x=>`${x[1]} ${vNota(r,x[0])}`).join(', ')}">${[1,.61].map(s=>`<circle cx="160" cy="150" r="${(104*s).toFixed(0)}" class="fl0"/>`).join('')}${VAR.map(([k],i)=>`<g transform="translate(160 150) rotate(${i*45})"><path class="pet ${(r.a.foco||[]).includes(k)?'on':''}" data-p="${k}" style="transform:scale(${vPet(vNota(r,k))});animation-delay:${i*70}ms" d="M0 0C-34-26-36-82 0-104 36-82 34-26 0 0z"/></g>`).join('')}<circle cx="160" cy="150" r="7" class="fl1"/>${VAR.map(([k,n],i)=>{const t=i*Math.PI/4,x=160+Math.sin(t)*121,y=150-Math.cos(t)*126;return`<text x="${x.toFixed(0)}" y="${(y+(i===0?2:i===4?8:4)).toFixed(0)}" text-anchor="${[0,4].includes(i)?'middle':i<4?'start':'end'}"${[1,3,5,7].includes(i)?` dx="${i<4?-14:14}"`:[2,6].includes(i)?` dx="${i<4?-8:8}"`:''}>${n}</text>`}).join('')}</svg>`;

/* ---------- Telas ---------- */
const vCampo=(r,q)=>{const a=r.a,v=a[q.id];
 if(q.k==='txt')return`<textarea id="vt_${q.id}" data-i="vrT" data-v="${q.id}" maxlength="${q.g?4000:600}" class="${q.g?'vg':''}" placeholder="${q.p}" aria-label="${esc(q.t)}">${esc(v)}</textarea>`;
 if(q.k==='nota')return`<div class="vn">${flor(r)}<div>${VAR.map(([k,,n])=>`<label class="vs"><span>${n}<b id="vo_${k}">${vNota(r,k)}</b></span><input type="range" min="0" max="10" step="1" value="${vNota(r,k)}" data-i="vrN" data-v="${k}" aria-label="${n}, de 0 a 10" style="--p:${vNota(r,k)*10}%"></label>`).join('')}</div></div>`;
 const on=x=>q.k==='um'?v===x:(v||[]).includes(x);
 return`<div class="vo ${q.o.some(x=>x[1].length>24)?'lg':''}">${q.o.map(([k,n])=>pr('vrO',q.id+'|'+k,on(k),`<span>${q.id==='foco'?vaN(k):esc(n)}</span>${q.id==='foco'?`<em>${vNota(r,k)}</em>`:''}`,'')).join('')}</div>${q.x?`<input id="vx_${q.id}" data-i="vrT" data-v="${q.x}" maxlength="120" value="${esc(a[q.x])}" placeholder="${q.xp||'Ou escreva do seu jeito'}" aria-label="${q.xp||'Ou escreva do seu jeito'}">`:''}`};
/* Aquecimento, antes de liberar */
function vEspera(r){
 const d=virDia(),y=VY(),q=VQ1(y-1),f=q.slice(0,d).filter(x=>!vTem(r,x)),i=r.w!=null&&r.w<d?r.w:Math.max(0,f.length?q.indexOf(f[f.length-1]):d-1),x=q[i],ab=fmt(add(virD0(),VIR_D),{day:'numeric',month:'long'}),ft=VIR_D+1-d;
 return ban('virada','Virada '+y,`Abre em ${ab}. ${ft===1?'Falta 1 dia':`Faltam ${ft} dias`}.`)+`<div class="vw"><section class="cd0 vq"><p class="vh">Aquecimento, dia ${i+1} de ${VIR_D}</p><h2>${x.t}</h2>${x.s?`<p class="m">${x.s}</p>`:''}${vCampo(r,x)}<p class="m">Salvo enquanto você responde. Já conta para a sua Virada.</p></section>
 <div class="vd" role="group" aria-label="Dias do aquecimento">${q.map((z,j)=>`<button data-a="vrW" data-v="${j}" ${j>=d?'disabled':''} aria-current="${j===i}" aria-label="Dia ${j+1}${vTem(r,z)?', respondido':''}">${vTem(r,z)?ic('check'):j+1}</button>`).join('')}</div>
 <section class="vl0"><h2 class="hx">O que vem em ${ab}</h2><ul>${[['Sua flor do ano','Oito áreas da sua vida em uma imagem.'],['Seu retrato de '+(y-1),'O que sustentou, o que pesou e o seu jeito de manter.'],['Metas sob medida','Feitas a partir das suas respostas e do seu tempo. Você marca e elas vão para Metas.'],['Uma carta para dezembro','Você escreve agora e abre no fim do ano.']].map(([a,b])=>`<li><b>${a}</b><span class="m">${b}</span></li>`).join('')}</ul></section></div>`;
}
function vIntro(r){
 const y=VY(),q=vSeq(r),f=q.filter(x=>vTem(r,x)).length;
 return ban('virada','Virada '+y,'Dez minutos para fechar um ano e desenhar o outro.')+`<div class="vw"><section class="cd0 vq vi"><h2>Antes das metas, você.</h2><p>Responda com calma. Suas respostas viram um retrato de ${y-1} e metas para ${y} que cabem na sua rotina.</p><ol>${VET(y).map((e,i)=>`<li><b>${e}</b><span class="m">${['O que marcou, sustentou e pesou.','Uma nota para cada área.','O que trava e o que seria vitória.','Seu tempo, seu ritmo e sua palavra.'][i]}</span></li>`).join('')}</ol><button class="btn" data-a="vrI">${f?'Continuar':'Começar'}</button><p class="m">Dá para parar e voltar. Suas respostas ficam no seu planner.</p></section>${vCartas()}</div>`;
}
function vPerg(r){
 const q=vSeq(r),i=Math.min(r.i,q.length-1),x=q[i],y=VY();
 return`<div class="vw vp"><div class="vst" role="progressbar" aria-valuemin="0" aria-valuemax="${q.length}" aria-valuenow="${i+1}" aria-label="Progresso">${VET(y).map((e,j)=>{const l=q.filter(z=>z.e===j),p=q.indexOf(l[0]),n=l.length?Math.max(0,Math.min(1,(i+1-p)/l.length)):0;return`<div class="${x.e===j?'on':''}"><i><i style="width:${n*100}%"></i></i><span>${e}</span></div>`}).join('')}</div>
 <section class="vq" data-q="${x.id}">${x.h?`<p class="vh">${x.h}</p>`:''}<h1>${x.t}</h1>${x.s?`<p class="m">${x.s}</p>`:''}${vCampo(r,x)}</section>
 <div class="row vb"><button class="btn o" data-a="vrB">${i?'Voltar':'Sair'}</button><button class="btn" data-a="vrG">${i===q.length-1?'Ver meu retrato':'Continuar'}</button></div></div>`;
}
const vJa=id=>VD().metas.some(m=>m.vi===VY()+'.'+id);
const vSel=r=>vMetas(r).filter(m=>(r.sel||[]).includes(m.id)&&!vJa(m.id));
const vCta=r=>{const n=vSel(r).length;return`<button class="btn" data-a="vrM" ${n?'':'disabled'}>${n?`Levar ${n} ${n>1?'metas':'meta'} para o planner`:'Marque suas metas'}</button>${n>5?'<p class="m">São muitas de uma vez. De três a cinco costuma funcionar melhor.</p>':''}`};
function vCartas(){return Object.entries(VD().vir||{}).filter(([y,r])=>r.fim&&r.a.carta?.trim()).map(([y,r])=>{const ab=y+'-12-01',ok=now()>=ab;return`<section class="cd0 vc ${ok?'':'fe'}">${ok?`<h2>Sua carta de ${esc(fmt(r.fim,{month:'long',year:'numeric'}))}</h2><p class="vct">${esc(r.a.carta)}</p>`:`${ic('mail')}<div><h2>Sua carta está guardada</h2><p class="m">Abre em 1 de dezembro de ${y}.</p></div>`}</section>`}).join('')}
function vRes(r){
 const y=VY(),a=r.a,L=vLeit(r),d=DES.find(x=>x[0]===a.des),pw=(a.palX||'').trim()||a.palN,M=vMetas(r),s=r.sel||[];
 return ban('virada','Virada '+y,`Seu retrato de ${y-1} e o plano de ${y}.`)+`<div class="vr">
 <section class="cd0 vrt"><div>${flor(r,'blo')}</div><div class="g"><h2 class="vbg">${a.pal?`Seu ano de <em>${esc(a.pal.toLowerCase())}</em>`:`Seu ${y-1}`}</h2>${a.orgulho?.trim()?`<blockquote>${esc(a.orgulho.trim())}<cite>Seu orgulho do ano</cite></blockquote>`:''}${a.guardar?.trim()?`<blockquote>${esc(a.guardar.trim())}<cite>Para guardar</cite></blockquote>`:''}<dl><div><dt>Mais firme</dt><dd>${vaN(L.top[0])}, ${L.top[1]}</dd></div><div><dt>Pede cuidado</dt><dd>${vaN(L.low[0])}, ${L.low[1]}</dd></div></dl></div></section>
 <section><h2 class="hx">O que suas respostas mostram</h2><div class="v3">${L.L.map(([t,x])=>`<article><h3>${esc(t)}</h3><p>${esc(x)}</p></article>`).join('')}</div>${vNota(r,'mente')<=2?'<p class="vaj">Se os dias estiverem pesados, fale com alguém de confiança ou um profissional. O CVV atende de graça, 24 horas, no 188.</p>':''}</section>
 <section class="v2">${pw?`<div class="vpw"><span class="m">Sua palavra de ${y}</span><b>${esc(pw)}</b></div>`:''}${d?`<div class="vpw"><span class="m">Seu jeito de manter</span><h3>${d[2]}</h3><p>${d[3]}</p></div>`:''}</section>
 <section class="vmt"><div class="hx"><h2>Suas metas para ${y}</h2><p class="m">Marque as que fazem sentido. Elas vão prontas para Metas, com passos e prazo.</p></div>
 <ul>${M.map((m,i)=>{const ja=vJa(m.id),on=s.includes(m.id)||ja;return`<li class="${on?'on':''}"><button class="vck" data-a="vrS" data-v="${m.id}" aria-pressed="${on}" ${ja?'disabled':''}><i>${ic('check')}</i><span>${i===0?'<small>Comece por esta</small>':''}<b>${esc(m.n)}</b><span class="m">${ja?'Já está em Metas.':esc(m.pq||'Adicionada por você.')}</span></span></button><details data-k="${m.id}"><summary>${m.st.length} passos, até ${esc(fmt(m.k,{month:'long'}))}</summary><ol>${m.st.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>${m.hab?`<p class="m">Hábito que sustenta: ${esc(m.hab[1].title)}</p>`:''}${ja?'':`<button class="lk" data-a="vrE" data-v="${m.id}">${ic('pencil')}Ajustar</button>`}</details></li>`}).join('')}</ul>
 <form id="vrA" class="qa"><input id="vrAi" data-i="none" maxlength="120" placeholder="Adicionar uma meta minha" aria-label="Adicionar uma meta minha"><button class="btn o" aria-label="Adicionar meta">${ic('plus')}</button></form>
 <button type="button" class="sw" role="switch" data-a="vrH" aria-checked="${r.hab!==false}"><span>Criar também os hábitos que sustentam</span><i></i></button><div class="vcta">${vCta(r)}</div></section>
 ${vCartas()}<div class="row wrap"><button class="lk" data-a="vrR">${ic('rotate-ccw')}Rever minhas respostas</button>${VD().metas.length?`<button class="lk" data-a="goM" data-v="metas">${ic('target')}Ver minhas metas</button>`:''}</div></div>`;
}
let virP=false; // respondendo agora
VN.virada=()=>{const r=VR();return!virOk()?vEspera(r):virP?vPerg(r):r.fim?vRes(r):vIntro(r)};
/* Convite na tela Hoje. Some depois que as metas vao para o planner. */
function virH(){
 if(!verM('virada'))return'';const r=VR(),y=VY(),c=(t,s,b)=>`<button class="vhj" data-a="goM" data-v="virada"><span><small>Virada ${y}</small><b>${t}</b><span class="m">${s}</span></span><em>${b}${ic('chevron-right')}</em></button>`;
 const k=Object.entries(VD().vir||{}).find(([a,x])=>x.fim&&x.a.carta?.trim()&&now()>=a+'-12-01'&&now()<=a+'-12-31');if(k)return c('Sua carta está pronta para ler','Você escreveu para este momento.','Abrir');
 if(+now().slice(5,7)>3&&+now().slice(5,7)<11&&!r.i&&!r.fim&&virDia()>45)return''; // fora da epoca de virada, o convite fica so nas primeiras semanas de uso
 if(!virOk()){const q=VQ1(y-1)[virDia()-1];return vTem(r,q)?c('Pergunta de hoje respondida',`Abre em ${fmt(add(virD0(),VIR_D),{day:'numeric',month:'long'})}.`,'Ver'):c(q.t,`Aquecimento, dia ${virDia()} de ${VIR_D}.`,'Responder')}
 if(!r.fim)return c(r.i?'Continue de onde parou':`Feche ${y-1} e desenhe ${y}`,'Dez minutos. Suas metas saem prontas.',r.i?'Continuar':'Começar');
 return VD().metas.some(m=>String(m.vi||'').startsWith(y+'.'))?'':c('Seu retrato está pronto','Escolha as metas que vão para o planner.','Ver');
}

/* ---------- Acoes ---------- */
const vTopo=()=>{fresh=true;render();scrollTo(0,0)};
function vProx(){const r=VR(1),q=vSeq(r),x=q[Math.min(r.i,q.length-1)];
 if(x.k==='nota')r.a.nota=Object.fromEntries(VAR.map(([k])=>[k,vNota(r,k)]));
 if(x.req&&!vTem(r,x)&&!(x.x&&r.a[x.x]?.trim()))return toast('Escolha pelo menos uma');
 if(r.i>=q.length-1){r.fim=now();r.i=0;virP=false;const ids=vMetas(r).map(m=>m.id);r.sel=(r.sel||[]).filter(i=>ids.includes(i))}else r.i++;save('vida');vTopo()}
Object.assign(NI,{
vrT(v,e){VR(1).a[v]=e.value;save('vida')},
vrN(v,e){const r=VR(1);(r.a.nota??={})[v]=+e.value;e.style.setProperty('--p',e.value*10+'%');$('#vo_'+v).textContent=e.value;const p=$(`.flo [data-p=${v}]`);if(p)p.style.transform=`scale(${vPet(+e.value)})`;save('vida')}});
Object.assign(NA,{
vrI(){virP=true;const r=VR(1);if(!r.i){const q=vSeq(r),n=q.findIndex(x=>!vTem(r,x));r.i=n<0?0:Math.min(n,7)}save('vida');vTopo()},
vrW(v){VR(1).w=+v;save('vida');render()},
vrB(){const r=VR(1);if(r.i)r.i--;else virP=false;save('vida');vTopo()},
vrG(){vProx()},
vrO(v){const[id,k]=v.split('|'),r=VR(1),q=vSeq(r).find(x=>x.id===id),mx=q.n||3;
 if(q.k==='um'){r.a[id]=r.a[id]===k?'':k;if(id==='palN'&&r.a[id])r.a.palX='';save('vida');render();const i=r.i;if(r.a[id]&&virP&&virOk())setTimeout(()=>{if(view==='virada'&&virP&&VR().i===i&&VR().a[id]===k)vProx()},320);return}
 const l=r.a[id]??=[];if(l.includes(k))l.splice(l.indexOf(k),1);else if(l.length>=mx)return toast(`Escolha até ${mx}`);else l.push(k);save('vida');render()},
vrS(v,b){const r=VR(1),s=r.sel??=[];if(s.includes(v))s.splice(s.indexOf(v),1);else{s.push(v);atEl(b.querySelector('i'),6)}save('vida');const on=s.includes(v);b.setAttribute('aria-pressed',on);b.parentElement.classList.toggle('on',on);$('.vcta').innerHTML=vCta(r)},
vrH(){const r=VR(1);r.hab=r.hab===false;save('vida');render()},
vrE(v){const m=vMetas(VR()).find(x=>x.id===v),own=v.startsWith('o.');ask('Ajustar meta',[['n','O que você quer alcançar','text',m.n,'req'],['k','Prazo','date',m.k],['st','Passos, um por linha','area',m.st.join('\n'),1500]],o=>{const r=VR(1);(r.ed??={})[v]={n:o.n.trim(),k:o.k||m.k,st:o.st.split('\n').map(s=>s.trim()).filter(Boolean).slice(0,30)};if(!(r.sel??=[]).includes(v))r.sel.push(v);save('vida');render();toast('Meta ajustada')},own?['Excluir meta',()=>{const r=VR(1);r.own=r.own.filter(x=>x.id!==v);r.sel=(r.sel||[]).filter(x=>x!==v);save('vida');render()}]:undefined)},
vrR(){const r=VR(1);r.i=0;virP=true;save('vida');vTopo()},
vrM(){
 const r=VR(1),l=vSel(r),y=VY();if(!l.length)return;const tinha=VD().metas.some(m=>m.star&&!m.ok),nov=l.map((m,i)=>({id:uid(),n:m.n,h:'ano',k:m.k,star:!i&&!tinha,p:0,ok:'',st:m.st.map(t=>({t,d:false})),vi:y+'.'+m.id})),hs=[];
 if(r.hab!==false)for(const m of l){if(!m.hab)continue;const[a,h]=m.hab;if([...live(),...hs].some(x=>norm(x.title)===norm(h.title)))continue;const ar=S.main.areas.find(x=>x.id===a);if(ar)ar.on=true;hs.push(newHabit({...h,kw:[norm(h.title)]},a))}
 VD().metas.push(...nov);S.main.habits.push(...hs);save('vida');if(hs.length)save();go('metas');
 toast(`${nov.length} ${nov.length>1?'metas':'meta'}${hs.length?` e ${hs.length} ${hs.length>1?'hábitos':'hábito'}`:''} no planner`,()=>{const a=new Set(nov.map(x=>x.id)),b=new Set(hs.map(x=>x.id));VD().metas=VD().metas.filter(x=>!a.has(x.id));S.main.habits=S.main.habits.filter(x=>!b.has(x.id));save('vida');save();go('virada')})}});
PF.vrA=()=>{const e=$('#vrAi'),n=e.value.trim();if(!n)return;const r=VR(1),y=VY(),id='o.'+uid();(r.own??=[]).push({id,n:cap(n),pq:'',st:['Escrever só o primeiro passo','Fazer o primeiro passo esta semana','Rever daqui a um mês'],k:y+'-12-31'});(r.sel??=[]).push(id);save('vida');render();$('#vrAi').focus({preventScroll:true})};
/* Exemplo da Sofia */
function demoVirada(){const y=VY();VD().vir={[y]:{i:0,fim:now(),sel:['dinheiro.reserva'],a:{pal:'Recomeço',guardar:'O fim de semana na praia com a minha irmã.',orgulho:'Voltei a cuidar de mim sem esperar a segunda feira.',eng:['natureza','amigas','so'],dre:['celular','sim','sono'],aprendi:'Eu funciono melhor com menos coisas.',deixar:'A culpa por descansar.',nota:{corpo:5,mente:6,dinheiro:4,trabalho:8,estudo:7,amor:8,casa:7,lazer:4},foco:['dinheiro','corpo','lazer'],tr_dinheiro:'comeco',q_dinheiro:['reserva'],tr_corpo:'paro',q_corpo:['mov'],tr_lazer:'cheia',q_lazer:['viajar'],tempo:'20',des:'tudo',palN:'Leveza',carta:'Espero que você tenha visto o mar muitas vezes.'}}}}
