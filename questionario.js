// Questionario: olhar o ano que passou, entender e levar metas prontas para a aba Metas. Carrega depois de painel.js.
// Metodo em quatro camadas: perguntas de autoexame (diario de Prentiss), areas da vida (Proverbios 31),
// resolucoes de uma frase (Edwards e Bradstreet) e uma virtude com pergunta da noite (Franklin).
'use strict';
/* Dias de espera desde o primeiro uso. O aquecimento tem uma pergunta por dia. */
const VIR_D=7;
const VY=()=>{const t=now();return +t.slice(0,4)+(+t.slice(5,7)>=11?1:0)}; // de novembro em diante, ja olha para o ano seguinte
const VR=(w)=>{const d=VD().vir??={},y=VY();return w?d[y]??={a:{},i:0}:d[y]||{a:{},i:0}};
/* Primeiro dia de uso. Quem ja usava conta a partir do primeiro habito. */
function virD0(){if(demo)return add(now(),-30);if(!P().d0){P().d0=S.main.habits.map(h=>h.start).filter(Boolean).concat(now()).sort()[0];save()}return P().d0}
const virDia=()=>Math.max(1,diff(virD0(),now())+1),virOk=()=>virDia()>VIR_D;

/* ---------- Perguntas ---------- */
const VNOME='Questionário'; // nome no menu, no topo e nos convites
const VAR=[['fe','Deus','Vida com Deus'],['corpo','Corpo','Corpo e saúde'],['mente','Mente','Mente e emoções'],['amor','Relações','Relações'],['casa','Casa','Meu quarto ou casa'],['trabalho','Trabalho','Trabalho e vocação'],['estudo','Estudos','Estudos e aprendizado'],['dinheiro','Dinheiro','Dinheiro'],['lazer','Descanso','Descanso e lazer']];
const vaN=k=>VAR.find(x=>x[0]===k)[2];
/* Contexto de vida: adapta metas a quem tem ou nao casa, trabalho, par e filhos */
const VID=[['estuda','Estudo'],['trabalha','Trabalho'],['pais','Moro com a família'],['casa','Cuido da minha casa'],['par','Namoro ou noivado'],['casada','Sou casada'],['filhos','Tenho filhos'],['igreja','Sirvo na igreja']];
const ENG=[['fe','Tempo com Deus'],['igreja','Comunhão na igreja'],['familia','Família'],['amigas','Amizades'],['amor','Namoro ou casamento'],['treino','Movimento'],['trabalho','Trabalho'],['estudo','Aprender'],['criar','Criar coisas'],['natureza','Natureza'],['viagem','Viagens'],['so','Tempo em silêncio']];
const DRE=[['celular','Celular demais'],['sono','Pouco sono'],['sim','Dizer sim para tudo'],['contas','Contas apertadas'],['trabalho','Trabalho demais'],['comparar','Me comparar'],['bagunca','Bagunça'],['relacao','Relação difícil'],['rotina','Falta de rotina'],['adiar','Deixar para depois'],['solidao','Solidão'],['ansiedade','Ansiedade'],['longe','Distância de Deus'],['cobranca','Me cobrar demais']];
/* Trava: [nome, primeiro passo, conselho] */
const TRV={tempo:['Falta de tempo',t=>`Reservar ${t} minutos na agenda`,'Não espere sobrar tempo. Dê a isso um dia e uma hora, como você faz com um compromisso.'],
paro:['Começo e paro',()=>'Fazer só a metade nas duas primeiras semanas','Você não precisa de mais vontade. Precisa de um começo menor, que caiba até no pior dia.'],
cansaco:['Cansaço',()=>'Escolher o horário em que tenho mais energia','Cansaço não é preguiça. Leve isso para o melhor horário do dia, não para o que sobra dele.'],
comeco:['Não sei por onde começar',()=>'Escrever só o primeiro passo','Você não precisa enxergar o caminho inteiro. Precisa de um passo claro para esta semana.'],
grana:['Falta de dinheiro',()=>'Buscar uma opção gratuita ou mais barata','Comece com o que já está na sua mão. A versão simples ensina o que vale pagar depois.'],
medo:['Medo de errar',()=>'Testar em pequeno antes de decidir','Errar pequeno ensina. Ficar parada também é uma escolha, e costuma custar mais.'],
so:['Falta de apoio',()=>'Contar para alguém que vai me acompanhar','Ninguém foi feita para crescer sozinha. Escolha uma pessoa e conte a ela o que decidiu.'],
cheia:['Coloco todos antes de mim',()=>'Avisar quem convive comigo sobre esse horário','Servir é bom. Mas quem nunca para acaba servindo sem alegria. Avise e proteja esse horário.'],
culpa:['Culpa por ter falhado',()=>'Recomeçar hoje, sem compensar o que ficou para trás','Você não está pagando uma dívida. Recomece pela graça, não pela culpa.'],
distrai:['Me distraio fácil',()=>'Deixar o celular em outro cômodo','Atenção também se treina. Tire a distração do lugar antes de contar com a força de vontade.']};
/* Motivo: o fim que da sentido ao meio */
const MOT=[['honra','Honrar a Deus com o que recebi'],['amar','Amar melhor quem está perto'],['paz','Ter uma mente em paz'],['servir','Ter força para servir'],['livre','Não viver mais refém disso'],['chamado','Cumprir o que me foi confiado']];
const DES=[['tudo','Começo com tudo e perco o ritmo','Comece menor do que você consegue.','Nas duas primeiras semanas, faça só a metade. O ritmo vem antes da intensidade.'],['falho','Se falho um dia, largo','Combine com você: nunca dois dias seguidos.','Cair um dia não apaga o caminho. Voltar no dia seguinte é o que forma o caráter.'],['esqueco','Eu esqueço','Cole o novo hábito em um que já existe.','Depois do café, antes do banho, ao deitar. O hábito antigo vira o lembrete.'],['muito','Quero mudar tudo de uma vez','Uma meta por vez.','Abra a segunda só quando a primeira estiver leve. As outras continuam aqui.'],['sentido','Perco a vontade no caminho','Releia o seu motivo toda semana.','Sua resolução diz por que você começou. Ela aparece na sua revisão da semana.'],['so','Falta alguém comigo','Conte a sua meta para uma pessoa.','Peça que ela pergunte como foi, uma vez por semana. Prestar contas com carinho sustenta.']];
const VW=['Conquista','Recomeço','Correria','Aprendizado','Mudança','Espera','Luta','Alegria'];
/* Virtudes: [o que e na pratica, referencia, pergunta da noite] */
const VIRT={'Fidelidade':['Fazer o pouco de hoje, mesmo sem vontade.','Lucas 16.10','Em que eu fui fiel no pouco?'],'Perseverança':['Voltar quantas vezes for preciso.','Gálatas 6.9','Eu voltei depois de parar?'],'Domínio próprio':['Escolher, em vez de só reagir.','Gálatas 5.23','O que mandou em mim hoje?'],'Paz':['Entregar o que você não controla.','Filipenses 4.6 e 7','O que eu preciso entregar em oração?'],'Contentamento':['Agradecer pelo que já tem, enquanto caminha.','Filipenses 4.11','O que eu tenho e ainda não agradeci?'],'Sabedoria':['Pedir direção antes de decidir.','Tiago 1.5','Que decisão de hoje eu repetiria?'],'Diligência':['Fazer de coração o que está na sua mão.','Colossenses 3.23','Cuidei bem do que era meu hoje?'],'Coragem':['Dar o passo, mesmo com medo.','Josué 1.9','Que passo eu adiei por medo?'],'Mansidão':['Responder com firmeza e doçura.','Provérbios 15.1','Como respondi quando fui contrariada?'],'Generosidade':['Abrir a mão, o tempo e a casa.','2 Coríntios 9.7','A quem eu pude servir hoje?'],'Simplicidade':['Ficar com o que importa e soltar o resto.','Mateus 6.19 a 21','O que eu pude soltar hoje?'],'Descanso':['Parar confiando que Deus continua.','Marcos 6.31','Eu parei sem culpa?']};
const VPAL={fe:['Fidelidade','Perseverança'],corpo:['Domínio próprio','Perseverança'],mente:['Paz','Contentamento'],dinheiro:['Contentamento','Sabedoria'],trabalho:['Diligência','Coragem'],estudo:['Sabedoria','Diligência'],amor:['Mansidão','Generosidade'],casa:['Simplicidade','Generosidade'],lazer:['Descanso','Contentamento']};
/* Principio de cada area */
const VCO={fe:['Começar pequeno não é pouco. Uma passagem lida com atenção vale mais do que cinco com pressa.','Salmo 1'],corpo:['Seu corpo não é um projeto de aparência. Ele foi confiado a você e pede cuidado.','1 Coríntios 6.19 e 20'],mente:['Ansiedade não se vence só na força. Ela se entrega, todos os dias. E buscar ajuda profissional também é cuidado.','Filipenses 4.6 e 7'],dinheiro:['A mulher de Provérbios 31 avalia o campo antes de comprar. Primeiro clareza, depois decisão.','Provérbios 31.16'],trabalho:['Todo trabalho honesto é lugar de servir a Deus. Ele importa, mas não diz quem você é.','Colossenses 3.23'],estudo:['Estudar é cuidar da mente que você recebeu. Busque entender, não só terminar.','Provérbios 2'],amor:['Relações crescem com presença e verdade. Um limite dito com carinho também é amor.','Efésios 4.15'],casa:['Ordem não é perfeição. É abrir espaço para viver e receber bem, seja no quarto ou na casa inteira.','Provérbios 31.27'],lazer:['Descansar é confiar que o mundo continua sem você por algumas horas.','Marcos 6.31']};
/* Mulheres de referencia. Frases em traducao livre de obras em dominio publico. */
const MUL={
prentiss:['Elizabeth Prentiss','Escritora presbiteriana, 1818 a 1878','Conviveu com insônia e saúde frágil por toda a vida. Em Stepping Heavenward, o diário de uma jovem, mostrou que crescer é lento e cheio de recomeços.','Muito do que vivi me custou caro, e quero usar isso para fortalecer e consolar outras almas.'],
bradstreet:['Anne Bradstreet','Poeta puritana, 1612 a 1672','Escreveu em meio a doença, perdas e uma vida nova em outro continente. Deixou ao filho meditações curtas, de uma ou duas frases.','Qualquer um pode falar bem, mas poucos sabem fazer bem.'],
wesley:['Susanna Wesley','Mãe e educadora, 1669 a 1742','Criou dez filhos entre dívidas e um incêndio. Mantinha horários para tudo e reservava um tempo da semana só para cada filho.',''],
schaeffer:['Edith Schaeffer','Escritora presbiteriana, 1914 a 2013','Abriu a casa com o marido e fundou L’Abri, na Suíça. Ensinava que beleza e hospitalidade cabem nas coisas simples.',''],
pv31:['A mulher de Provérbios 31','Provérbios 31.10 a 31','Avalia um campo, trabalha com as próprias mãos e abre a mão ao necessitado. Não é uma lista para cumprir em um dia. É o retrato de uma vida inteira.','']};
const MUA={fe:['wesley','Para você: não espere a vida ficar calma para ter hora com Deus. Escolha um horário pequeno e defenda.'],corpo:['prentiss','Para você: respeite o ritmo do seu corpo. Um passo pequeno, repetido, também é avanço.'],mente:['prentiss','Para você: um dia ruim não desfaz o seu crescimento. Escreva, ore e recomece.'],estudo:['bradstreet','Para você: escolha menos conteúdo e coloque em prática o que aprender.'],trabalho:['bradstreet','Para você: menos planos no papel e um passo concreto por semana.'],dinheiro:['pv31','Para você: antes de cortar ou comprar, olhe os números com calma.'],amor:['wesley','Para você: presença com hora marcada. Uma pessoa por vez, com atenção inteira.'],casa:['schaeffer','Para você: comece por um canto. Uma mesa posta ou uma cama arrumada já mudam o dia.'],lazer:['schaeffer','Para você: coloque um pouco de beleza no descanso. Uma flor, um livro, um café sem tela.']};
/* As sete primeiras sao tambem o aquecimento */
const VQ1=y=>[
{id:'pal',k:'um',t:`Se ${y} fosse uma palavra, qual seria?`,o:VW.map(x=>[x,x])},
{id:'guardar',k:'txt',t:`Por qual momento de ${y} você agradece a Deus?`,p:'Pode ser simples. Um café, uma conversa, uma porta que se abriu.'},
{id:'orgulho',k:'txt',t:'Onde você cresceu, mesmo devagar?',p:'O que você sustentou, encerrou ou teve coragem de começar.'},
{id:'eng',k:'ate',t:'O que renovou suas forças?',s:'Até 3.',o:ENG},
{id:'dre',k:'ate',t:'E o que mais drenou?',s:'Até 3.',o:DRE},
{id:'aprendi',k:'txt',t:`O que Deus te ensinou em ${y}?`,p:'Sobre você, sobre Ele ou sobre alguém.'},
{id:'deixar',k:'txt',t:`O que você não quer levar para ${y+1}?`,p:'Um hábito, um peso, uma cobrança. Seja sincera, só você lê.'}];

/* ---------- Metas: [o que ela quer, meta, passos, meses, habito, resolucao, para quem]. c(x) diz se o contexto de vida inclui x ---------- */
const hb=(title,type,time,x={})=>({title,type,time,freq:{t:'daily'},...x}),sem=n=>({freq:{t:'week',n}}),mi=t=>({target:t,unit:'min',step:5});
const VG={
fe:{tr:['tempo','distrai','paro','culpa'],g:{
biblia:['Ler a Bíblia com constância',(t,c,y,n)=>t>=20&&n>5?`Ler a Bíblia inteira em ${y}`:`Ler o Novo Testamento em ${y}`,['Escolher o horário e o lugar','Ler sete dias seguidos','Terminar o primeiro mês','Chegar à metade'],12,()=>['fe',hb('Leitura bíblica','bool','manha')],'abrir a Palavra antes de abrir o celular'],
oracao:['Orar de verdade',t=>`Ter ${Math.max(5,Math.min(t/2,20))} minutos de oração por dia`,['Separar um lugar quieto','Escrever três motivos de oração','Anotar as respostas do primeiro mês'],3,t=>['fe',hb('Oração','num','manha',mi(Math.max(5,Math.min(t/2,20))))],'levar meus dias a Deus em oração antes de tentar resolver sozinha'],
igreja:['Me envolver na igreja',(t,c)=>c('igreja')?'Servir na igreja com constância e alegria':'Criar raízes em uma igreja local',['Estar presente nos domingos do mês','Entrar em um pequeno grupo','Conversar com a liderança sobre como servir'],4,()=>['fe',hb('Culto de domingo','bool','livre',sem(1))],'não caminhar sozinha, e sim firmada na minha igreja'],
memoria:['Guardar a Palavra',()=>'Memorizar 12 passagens da Bíblia',['Escolher as três primeiras','Decorar uma por mês','Repassar todas no meio do ano'],12,()=>['fe',hb('Repassar o versículo','bool','noite',sem(3))],'guardar a Palavra no coração, e não só no caderno'],
familia:['Culto em família',()=>'Fazer o culto em família toda semana',['Escolher o dia','Começar com uma leitura e uma oração','Manter por dois meses'],3,()=>['fe',hb('Culto em família','bool','noite',sem(1))],'abrir a Bíblia com a minha família toda semana',c=>c('casada')||c('filhos')]}},
corpo:{tr:['tempo','paro','cansaco','comeco'],g:{
mov:['Me mexer toda semana',t=>`Me exercitar ${t>=40?4:3} vezes por semana`,['Escolher uma atividade que eu goste','Completar duas semanas seguidas','Completar três meses'],3,t=>['corpo',hb(`Movimento de ${t} min`,'bool','livre',sem(t>=40?4:3))],'mover meu corpo com gratidão, e não como castigo'],
dormir:['Dormir melhor',()=>'Dormir no horário em 5 noites por semana',['Definir a hora de deitar','Carregar o celular fora do quarto','Manter por quatro semanas'],2,()=>['sono',hb('Deitar no horário','bool','noite',sem(5))],'encerrar o dia na hora e dormir em paz'],
exames:['Colocar os exames em dia',()=>'Fazer meus exames de rotina',['Listar as consultas que faltam','Marcar a primeira','Fazer os exames','Levar os resultados'],3,null,'cuidar da minha saúde antes que ela me pare'],
comer:['Comer com mais cuidado',(t,c)=>c('pais')&&!c('casa')?'Fazer escolhas melhores nas refeições do dia':'Preparar comida em casa 4 vezes por semana',['Escolher cinco refeições fáceis','Planejar a semana no cardápio','Repetir por um mês'],3,()=>['agua',hb('Refeição com calma','bool','livre',sem(4))],'alimentar meu corpo com cuidado e gratidão']}},
mente:{tr:['cansaco','tempo','culpa','so'],g:{
calma:['Ter mais calma no dia',t=>`Ter ${Math.min(t,20)} minutos de silêncio por dia`,['Escolher o momento da pausa','Deixar o celular em outro cômodo','Manter por 21 dias'],2,t=>['mente',hb('Silêncio sem tela','num','livre',mi(Math.min(t,20)))],'parar e respirar antes de reagir'],
terapia:['Cuidar da minha saúde mental',()=>'Começar ou retomar a terapia',['Pedir duas indicações','Marcar a primeira conversa','Ir a quatro sessões'],2,null,'pedir ajuda sem vergonha'],
tela:['Usar menos o celular',()=>'Ter noites sem celular durante a semana',['Ver quanto tempo uso hoje','Silenciar o que não importa','Guardar o celular uma hora antes de dormir'],2,()=>['sono',hb('Noite sem celular','bool','noite',sem(5))],'não medir a minha vida pela tela dos outros'],
diario:['Me entender melhor',()=>'Escrever no diário 3 vezes por semana',['Escolher o horário','Escrever três linhas por vez','Reler o primeiro mês'],3,()=>['mente',hb('Três linhas no diário','bool','noite',sem(3))],'olhar para dentro com sinceridade e sem medo']}},
dinheiro:{tr:['grana','comeco','paro','medo'],g:{
controle:['Saber para onde ele vai',()=>'Anotar meus gastos por 90 dias',['Lançar as contas fixas','Definir um limite por categoria','Fechar o primeiro mês'],3,()=>['social',hb('Anotar os gastos','bool','noite')],'olhar meus gastos com verdade, sem fugir dos números'],
reserva:['Ter uma reserva',()=>'Montar minha reserva',['Descobrir quanto gasto por mês','Definir um valor para guardar','Guardar no dia em que recebo','Juntar o primeiro mês de gastos'],12,()=>['social',hb('Olhar minhas finanças','bool','livre',sem(1))],'guardar um pouco todo mês, antes de gastar'],
divida:['Sair das dívidas',()=>'Quitar minhas dívidas',['Listar todas, com juros','Negociar a mais cara','Cortar um gasto fixo','Quitar a primeira'],12,()=>['social',hb('Olhar minhas finanças','bool','livre',sem(1))],'encarar minhas dívidas uma por uma, até a última'],
ofertar:['Ser mais generosa',()=>'Separar minha oferta todo mês',['Definir o valor com alegria','Separar assim que recebo','Ajudar alguém de perto'],3,()=>['social',hb('Separar a oferta','bool','livre',sem(1))],'abrir a mão primeiro, e não com o que sobra'],
sonho:['Realizar um plano que custa',()=>'Juntar o valor de um plano',['Escrever o plano e o preço','Dividir pelos meses','Separar em uma conta só dele','Chegar à metade'],12,null,'esperar e juntar, em vez de comprar por impulso']}},
trabalho:{tr:['medo','tempo','comeco','cansaco'],g:{
vocacao:['Descobrir o que fazer',()=>'Definir meu próximo passo profissional',['Listar o que faço bem e com gosto','Conversar com três pessoas da área','Orar e pedir conselho','Testar por um mês'],6,null,'buscar direção com calma, oração e conselho',c=>!c('trabalha')],
emprego:['Conseguir um trabalho ou estágio',()=>'Conquistar um trabalho ou estágio',['Atualizar o currículo','Falar com três pessoas','Enviar dez candidaturas','Treinar uma entrevista'],6,()=>['foco',hb('Buscar oportunidades','bool','livre',sem(3))],'bater nas portas com coragem e constância',c=>!c('trabalha')],
crescer:['Crescer onde estou',()=>'Conquistar o próximo passo na carreira',['Escrever o que eu quero alcançar','Pedir um retorno sincero','Assumir um projeto visível','Conversar sobre o próximo passo'],6,null,'trabalhar de coração, mesmo quando ninguém vê',c=>c('trabalha')||c.v],
mudar:['Mudar de trabalho',()=>'Fazer minha mudança de trabalho',['Listar o que não abro mão','Atualizar o currículo','Falar com três pessoas da área','Enviar cinco candidaturas'],6,null,'mudar com sabedoria, e não por impulso',c=>c('trabalha')||c.v],
limite:['Trabalhar com mais limites',()=>'Encerrar o trabalho no horário 4 dias por semana',['Definir a hora de parar','Avisar quem precisa saber','Silenciar mensagens depois dela'],2,()=>['foco',hb('Parar no horário','bool','tarde',sem(4))],'encerrar o trabalho na hora e estar inteira em casa',c=>c('trabalha')||c.v],
projeto:['Tirar um projeto do papel',()=>'Colocar meu projeto no mundo',['Resumir a ideia em uma frase','Fazer a versão mais simples','Mostrar para cinco pessoas','Lançar'],6,t=>['foco',hb(`${t} min no meu projeto`,'bool','livre',sem(3))],'usar o dom que recebi, mesmo começando pequeno']}},
estudo:{tr:['distrai','tempo','paro','cansaco'],g:{
ler:['Ler mais',t=>`Ler ${t<=10?6:t<=20?12:20} livros`,['Escolher os três primeiros','Terminar o primeiro','Chegar à metade'],12,t=>['foco',hb('Leitura','num','noite',mi(Math.min(t,30)))],'trocar um pouco de tela por um bom livro'],
faculdade:['Ir bem na escola ou faculdade',()=>'Manter os estudos em dia o semestre inteiro',['Montar a grade da semana','Revisar a matéria no mesmo dia','Fechar o primeiro bimestre sem acúmulo'],6,t=>['foco',hb(`Estudar ${t} min`,'bool','livre',sem(5))],'estudar com ordem, sem deixar para a última hora',c=>c('estuda')||c.v],
curso:['Terminar um curso',()=>'Concluir um curso do começo ao fim',['Escolher um só','Marcar os dias de aula','Chegar à metade','Terminar'],6,t=>['foco',hb(`Estudar ${t} min`,'bool','livre',sem(3))],'terminar o que comecei antes de abrir outro'],
idioma:['Destravar um idioma',()=>'Conversar em outro idioma por 15 minutos',['Escolher o método','Praticar quatro semanas','Ter a primeira conversa','Ver um filme sem legenda'],12,t=>['foco',hb('Praticar o idioma','num','livre',mi(Math.min(t,30)))],'praticar um pouco por dia, sem vergonha de errar'],
prova:['Passar em uma prova',()=>'Me preparar bem para a minha prova',['Ler o edital ou programa','Montar o cronograma','Fazer o primeiro simulado','Revisar os erros'],12,t=>['foco',hb(`Estudar ${t} min`,'bool','livre',sem(5))],'me preparar com diligência e descansar no resultado']}},
amor:{tr:['tempo','medo','cheia','cansaco'],g:{
familia:['Estar mais com a família',(t,c)=>c('pais')?'Ter um momento de qualidade com a família toda semana':'Ter um momento com a família toda semana',['Escolher o dia','Combinar o primeiro','Manter por dois meses'],3,()=>['social',hb('Momento em família','bool','livre',sem(1))],'honrar a minha família com tempo e atenção'],
amigas:['Ter amizades mais profundas',()=>'Encontrar minhas amigas duas vezes por mês',['Listar quem me aproxima de Deus','Marcar o primeiro encontro','Criar uma data fixa'],3,()=>['social',hb('Falar com uma amiga','bool','livre',sem(1))],'ser a amiga que procura, ouve e ora junto'],
namoro:['Cuidar do meu namoro ou noivado',()=>'Ter uma conversa com propósito por semana a dois',['Conversar sobre o que queremos construir','Combinar nossos limites','Ler um livro juntos'],3,null,'construir esse relacionamento com verdade e propósito',c=>c('par')],
casal:['Cuidar do casamento',()=>'Ter um encontro a dois a cada quinze dias',['Conversar sobre o que faz falta','Marcar o primeiro','Revezar quem escolhe'],3,null,'cuidar do meu casamento antes que ele precise de socorro',c=>c('casada')],
filhos:['Estar mais presente com meus filhos',()=>'Ter um tempo só com cada filho toda semana',['Escolher o dia de cada um','Deixar o celular longe','Manter por dois meses'],3,()=>['social',hb('Tempo com os filhos','bool','livre',sem(3))],'dar aos meus filhos atenção inteira, e não o que sobra',c=>c('filhos')],
nao:['Colocar limites',()=>'Dizer não ao que me sobrecarrega',['Listar o que aceito sem querer','Ensaiar uma frase gentil','Dizer o primeiro não','Sair de um compromisso'],3,null,'dizer sim de coração e não com gentileza'],
perdao:['Resolver uma relação difícil',()=>'Dar um passo de paz em uma relação difícil',['Orar por essa pessoa','Escrever o que eu preciso dizer','Ter a conversa, se for seguro'],3,null,'buscar a paz no que depender de mim']}},
casa:{tr:['tempo','cansaco','comeco','so'],g:{
ordem:['Ter ordem, sem peso',(t,c)=>c('casa')||c('casada')||c('filhos')?'Manter a casa em ordem com 15 minutos por dia':'Manter meu quarto em ordem com 10 minutos por dia',(t,c)=>c('casa')||c('casada')||c('filhos')?['Dividir por cômodo','Combinar as tarefas de cada um','Manter por um mês']:['Dar um lugar para cada coisa','Arrumar antes de dormir','Manter por um mês'],2,(t,c)=>['casa',hb(c('casa')||c('casada')||c('filhos')?'15 min de ordem':'10 min de ordem','bool','noite')],'cuidar do meu espaço com alegria, sem buscar perfeição'],
soltar:['Ter menos coisas',(t,c)=>c('casa')||c('casada')?'Organizar um cômodo por mês':'Ficar só com o que uso',['Começar pelo armário','Separar o que vai para doação','Terminar a segunda parte'],4,null,'ter menos e repartir mais'],
canto:['Deixar com a minha cara',()=>'Renovar um canto só meu',['Escolher o canto','Juntar referências no mural','Definir quanto posso gastar','Terminar'],4,null,'criar beleza com o que eu já tenho'],
receber:['Receber pessoas',(t,c)=>c('casa')||c('casada')?'Receber alguém em casa uma vez por mês':'Reunir amigas uma vez por mês',['Convidar a primeira pessoa','Preparar algo simples','Repetir no mês seguinte'],3,null,'abrir a porta mesmo sem tudo estar perfeito'],
ajudar:['Ajudar mais em casa',()=>'Assumir duas tarefas fixas em casa',['Conversar com a família','Escolher as duas tarefas','Manter por um mês'],2,()=>['casa',hb('Minha tarefa da casa','bool','livre',sem(4))],'servir em casa sem esperar que peçam',c=>c('pais')],
mudar:['Mudar de casa',()=>'Preparar minha mudança de casa',['Definir bairro e valor','Visitar cinco lugares','Guardar o valor da entrada','Assinar'],12,null,'preparar o meu lugar com paciência']}},
lazer:{tr:['cheia','culpa','tempo','grana'],g:{
domingo:['Guardar o domingo',()=>'Separar o domingo para Deus e para o descanso',['Resolver as tarefas até sábado','Avisar quem precisa saber','Guardar quatro domingos seguidos'],2,()=>['fe',hb('Domingo de descanso','bool','livre',sem(1))],'guardar o domingo sem culpa e sem pressa'],
viajar:['Viajar',()=>'Fazer uma viagem que eu quero muito',['Escolher o destino','Definir data e valor','Comprar a passagem','Reservar a estadia'],10,null,'ver com calma o que Deus criou'],
hobby:['Ter um hobby',()=>'Ter um hobby só meu',['Escolher um','Fazer a primeira vez','Repetir por um mês'],3,()=>['mente',hb('Tempo do meu hobby','bool','livre',sem(1))],'criar e brincar sem precisar produzir'],
folga:['Descansar sem culpa',()=>'Ter meio dia livre por semana',['Escolher o dia','Bloquear na agenda','Não marcar nada por um mês'],2,()=>['mente',hb('Meio dia livre','bool','livre',sem(1))],'parar antes de chegar ao limite']}}};
const DREG={celular:['mente','tela'],sono:['corpo','dormir'],sim:['amor','nao'],contas:['dinheiro','controle'],trabalho:['trabalho','limite'],comparar:['mente','tela'],bagunca:['casa','ordem'],relacao:['amor','perdao'],rotina:['mente','calma'],adiar:['trabalho','projeto'],solidao:['amor','amigas'],ansiedade:['fe','oracao'],longe:['fe','biblia'],cobranca:['lazer','folga']};
/* Palavras nas respostas abertas que apontam uma meta */
const VKW=[[/\borar\b|oracao/,'fe','oracao'],[/biblia|devocional|palavra de deus/,'fe','biblia'],[/igreja|ministerio/,'fe','igreja'],[/viag|viaj/,'lazer','viajar'],[/livro|leitura/,'estudo','ler'],[/ingles|espanhol|idioma|frances/,'estudo','idioma'],[/divida|cartao de credito/,'dinheiro','divida'],[/dinheiro|guardar|economi|reserva/,'dinheiro','reserva'],[/insonia|dormir|\bsono\b/,'corpo','dormir'],[/pilates|academia|treino|corrida|exercicio/,'corpo','mov'],[/terapia|ansiedade|psicolog/,'mente','terapia'],[/prova|concurso|vestibular|residencia/,'estudo','prova'],[/negocio|empreend|projeto|loja/,'trabalho','projeto'],[/amiga|amizade/,'amor','amigas'],[/familia|\bmae\b|\bpai\b/,'amor','familia'],[/celular|instagram|redes sociais/,'mente','tela']];
/* Sem resposta sobre o contexto, c.v = true e so somem as opcoes muito especificas */
const vCtx=r=>{const l=r.a.vida||[],c=k=>l.includes(k);c.v=!l.length;return c};
const vSe=(k,g,c)=>{const f=VG[k].g[g]?.[6];return!!VG[k].g[g]&&(!f||!!f(c))};

/* Sequencia: muda conforme as areas e o contexto */
function vSeq(r){
 const y=VY(),a=r.a,f=a.foco||[],c=vCtx(r);
 return[...VQ1(y-1).map(q=>({...q,e:0})),
 {id:'vida',e:1,k:'ate',n:8,t:'Como é a sua vida hoje?',s:'Marque tudo o que for verdade. As metas se ajustam a isso.',o:VID},
 {id:'nota',e:1,k:'nota',t:'Como está cada área?',s:'Arraste. Não é uma prova, é um retrato de hoje.'},
 {id:'foco',e:1,k:'ate',t:`Onde você quer crescer em ${y}?`,s:'De 1 a 3. Menos é mais.',o:VAR.map(x=>[x[0],x[2]]),req:1},
 ...f.flatMap(k=>[{id:'tr_'+k,e:2,k:'um',h:vaN(k),t:'O que mais te trava aqui?',o:VG[k].tr.map(t=>[t,TRV[t][0]])},{id:'q_'+k,e:2,k:'ate',n:2,h:vaN(k),t:`O que você gostaria de ver em ${y}?`,s:'Até 2, ou escreva do seu jeito.',o:Object.entries(VG[k].g).filter(([i])=>vSe(k,i,c)).map(([i,g])=>[i,g[0]]),x:'x_'+k,req:1},{id:'m_'+k,e:2,k:'um',h:vaN(k),t:'Por que isso importa para você?',s:'O motivo sustenta quando a vontade passa.',o:MOT}]),
 {id:'tempo',e:3,k:'um',t:'Quanto tempo por dia você tem de verdade?',s:'Suas metas vão caber nele.',o:[['10','10 min'],['20','20 min'],['40','40 min'],['60','1 hora ou mais']]},
 {id:'des',e:3,k:'um',t:'Quando uma meta não vai para frente, o que costuma acontecer?',o:DES.map(d=>[d[0],d[1]])},
 {id:'palN',e:3,k:'um',t:`Qual virtude você quer cultivar em ${y}?`,o:[...new Set([...f.flatMap(k=>VPAL[k]),'Fidelidade','Contentamento','Sabedoria'])].slice(0,8).map(x=>[x,x]),x:'palX',xp:'Ou escreva outra'},
 {id:'carta',e:3,k:'txt',t:'Escreva uma carta para você.',s:`Ela fica guardada e abre em dezembro de ${y}. Opcional.`,p:'O que você está pedindo a Deus? O que espera contar a si mesma no fim do ano?',g:1}];
}
const VET=y=>['Lembrar '+(y-1),'Examinar','Discernir','Resolver'];
const vTem=(r,q)=>{const v=r.a[q.id];return Array.isArray(v)?v.length>0:q.k==='nota'?!!v:!!String(v??'').trim()};

/* ---------- Leitura das respostas ---------- */
const vNota=(r,k)=>r.a.nota?.[k]??5;
const vPara=(r,k)=>{const m=MOT.find(x=>x[0]===r.a['m_'+k]);return m?', para '+m[1][0].toLowerCase()+m[1].slice(1):''};
const vRs=(r,k,t)=>`Com a ajuda de Deus, resolvo ${t}${vPara(r,k)}.`;
function vMetas(r){
 const a=r.a,y=VY(),t=+(a.tempo||20),c=vCtx(r),out=[],tem=new Set(),base=now()<y+'-01-01'?y+'-01-01':now();
 const pz=n=>{const m=mAdd(base.slice(0,7),n-1),k=m+'-'+mEnd(m);return k>y+'-12-31'?y+'-12-31':k};
 const bota=(k,g,pq)=>{const id=k+'.'+g;if(tem.has(id)||out.length>=8||!vSe(k,g,c))return;tem.add(id);const[,n,st,m,h,rs]=VG[k].g[g],tr=(a.foco||[]).includes(k)&&TRV[a['tr_'+k]];out.push({id,n:n(t,c,y,vNota(r,k)),pq,st:[...(tr?[tr[1](t)]:[]),...(typeof st==='function'?st(t,c):st)],k:pz(m),hab:h?.(t,c),rs:vRs(r,k,rs)})};
 const f=[...(a.foco||[])].sort((p,q)=>vNota(r,p)-vNota(r,q));
 for(const i of[0,1])for(const k of f){const g=(a['q_'+k]||[])[i];if(g)bota(k,g,`${vaN(k)}: hoje a nota é ${vNota(r,k)}.`)}
 for(const k of f){const x=(a['x_'+k]||'').trim();if(x){const tr=TRV[a['tr_'+k]];out.push({id:'x.'+k,n:cap(x).slice(0,120),pq:'Você escreveu assim.',st:[tr?tr[1](t):'Escrever só o primeiro passo','Fazer o primeiro passo esta semana','Rever daqui a um mês'],k:pz(6),rs:vRs(r,k,'dar um passo por semana nessa direção')})}}
 let n=0;for(const d of a.dre||[])if(n<2&&DREG[d]){const[k,g]=DREG[d],q=out.length;bota(k,g,`O que pesou em ${y-1}: ${DRE.find(x=>x[0]===d)[1].toLowerCase()}.`);if(out.length>q)n++}
 const tx=norm(['guardar','orgulho','aprendi','deixar','carta'].map(k=>a[k]||'').join(' ')),hit=VKW.find(([re,k,g])=>re.test(tx)&&!tem.has(k+'.'+g)&&vSe(k,g,c));if(hit)bota(hit[1],hit[2],'Apareceu nas suas respostas.');
 const e=(a.eng||[])[0],eN={so:'ficar em silêncio',criar:'criar',estudo:'aprender',familia:'a família',amigas:'as amigas',amor:'o meu relacionamento',treino:'me movimentar',trabalho:'o trabalho que eu gosto',fe:'estar com Deus',igreja:'a comunhão da igreja',viagem:'planejar viagens',natureza:'estar na natureza',casa:'a minha casa'}[e];if(eN&&out.length<8)out.push({id:'e.'+e,n:`Proteger um horário por semana para ${eN}`,pq:`Foi o que renovou suas forças em ${y-1}.`,st:['Escolher o dia','Bloquear na agenda','Manter por um mês'],k:pz(3),rs:'Com a ajuda de Deus, resolvo proteger o que renova as minhas forças.'});
 return[...out,...(r.own||[])].map(m=>({...m,...r.ed?.[m.id]}));
}
function vLeit(r){
 const a=r.a,y=VY(),n=VAR.map(x=>[x[0],vNota(r,x[0])]).sort((p,q)=>q[1]-p[1]),md=n.reduce((s,x)=>s+x[1],0)/n.length,N=k=>vNota(r,k),D=k=>(a.dre||[]).includes(k),E=k=>(a.eng||[]).includes(k),L=[],up=n[0],lo=n[n.length-1];
 const nm=l=>l.map(k=>ENG.find(x=>x[0]===k)?.[1].toLowerCase()).filter(Boolean).join(', ').replace(/, ([^,]*)$/,' e $1');
 if(md<=4)L.push(['Foi um ano pesado','Comece com uma meta só, bem pequena. Este não é o momento de provar nada.']);
 else if(lo[1]>=7)L.push(['Sua vida está em boa ordem',`${y} pode ser para aprofundar e servir mais, não para consertar.`]);
 if(D('longe')||N('fe')<=4)L.push(['A distância de Deus aparece primeiro',N('fe')<=4&&N('trabalho')+N('estudo')>=14?'Você cumpriu muito do lado de fora. Por dentro, ficou pouco espaço. Comece por aí, com poucos minutos.':'Não tente recuperar o tempo perdido. Volte hoje, com uma passagem curta e uma oração sincera.']);
 else if(E('fe')&&N('fe')>=7)L.push(['Você tem uma raiz firme','O tempo com Deus renovou suas forças. Apoie as outras metas nele, no mesmo horário.']);
 if(up[1]-lo[1]>=5&&L.length<3)L.push(['Suas áreas andam em ritmos diferentes',`Uma recebeu muito de você: ${vaN(up[0]).toLowerCase()}. Outra ficou esperando: ${vaN(lo[0]).toLowerCase()}.`]);
 if(D('ansiedade')&&(D('celular')||D('sono')))L.push(['Ansiedade, tela e sono andam juntos','Mexer em um alivia os outros. O mais simples é tirar o celular do quarto.']);
 else if(D('sono')&&N('corpo')<=6)L.push(['O sono vem primeiro','Dormir pouco deixa todo o resto mais difícil. Comece por ele.']);
 if((D('sim')||D('cobranca'))&&N('lazer')<=6)L.push(['Você serviu sem parar','Cuidou de muita gente e sobrou pouco fôlego. Descansar também é obediência.']);
 if(D('trabalho')&&(N('amor')<=6||N('lazer')<=6))L.push(['O trabalho ocupou o lugar do resto','Um limite claro devolve tempo sem precisar de mais esforço.']);
 if((D('contas')||a.foco?.includes('dinheiro'))&&N('dinheiro')<=5)L.push(['Clareza antes de economia','Saber para onde o dinheiro vai já diminui o peso.']);
 if(D('celular')&&D('comparar'))L.push(['Celular e comparação andam juntos','Menos tela à noite costuma aliviar os dois.']);
 if(D('adiar')||D('rotina'))L.push(['Falta um horário, não vontade','O que tem dia e hora acontece mais.']);
 if(D('solidao')&&N('amor')<=6)L.push(['Você não foi feita para caminhar só','Uma amiga e uma igreja por perto mudam o ano. Comece com uma mensagem.']);
 if(L.length<3&&a.eng?.length)L.push(['Você já sabe o que te fortalece',`${cap(nm(a.eng))}. Proteja isso antes de somar coisas novas.`]);
 if(!L.length)L.push(['Um ponto de partida firme',`Comece por ${vaN(lo[0]).toLowerCase()}. É onde um passo pequeno aparece mais.`]);
 const f=[...(a.foco||[])].sort((p,q)=>vNota(r,p)-vNota(r,q));
 return{L:L.slice(0,3),top:up,low:lo,f};
}

/* ---------- Flor: cada petala e uma area ---------- */
const vPet=n=>(.22+.78*n/10).toFixed(3);
const flor=(r,c='')=>{const P=360/VAR.length;return`<svg class="flo ${c}" width="320" height="300" viewBox="0 0 320 300" role="img" aria-label="${VAR.map(x=>`${x[1]} ${vNota(r,x[0])}`).join(', ')}">${[1,.61].map(s=>`<circle cx="160" cy="150" r="${(104*s).toFixed(0)}" class="fl0"/>`).join('')}${VAR.map(([k],i)=>`<g transform="translate(160 150) rotate(${i*P})"><path class="pet ${(r.a.foco||[]).includes(k)?'on':''}" data-p="${k}" style="transform:scale(${vPet(vNota(r,k))});animation-delay:${i*70}ms" d="M0 0C-31-26-33-82 0-104 33-82 31-26 0 0z"/></g>`).join('')}<circle cx="160" cy="150" r="7" class="fl1"/>${VAR.map(([k,n],i)=>{const t=i*P*Math.PI/180,sn=Math.sin(t),cs=Math.cos(t);return`<text x="${(160+sn*113).toFixed(0)}" y="${(150-cs*(cs<0?119:113)+(cs>.9?0:5)).toFixed(0)}" text-anchor="${Math.abs(sn)<.2?'middle':sn>0?'start':'end'}">${n}</text>`}).join('')}</svg>`};

/* ---------- Telas ---------- */
const vCampo=(r,q)=>{const a=r.a,v=a[q.id];
 if(q.k==='txt')return`<textarea id="vt_${q.id}" data-i="vrT" data-v="${q.id}" maxlength="${q.g?4000:600}" class="${q.g?'vg':''}" placeholder="${q.p}" aria-label="${esc(q.t)}">${esc(v)}</textarea>`;
 if(q.k==='nota')return`<div class="vn">${flor(r)}<div>${VAR.map(([k,,n])=>`<label class="vs"><span>${n}<b id="vo_${k}">${vNota(r,k)}</b></span><input type="range" min="0" max="10" step="1" value="${vNota(r,k)}" data-i="vrN" data-v="${k}" aria-label="${n}, de 0 a 10" style="--p:${vNota(r,k)*10}%"></label>`).join('')}</div></div>`;
 const on=x=>q.k==='um'?v===x:(v||[]).includes(x);
 return`<div class="vo ${q.o.some(x=>x[1].length>24)?'lg':''}">${q.o.map(([k,n])=>pr('vrO',q.id+'|'+k,on(k),`<span>${esc(n)}</span>${q.id==='foco'?`<em>${vNota(r,k)}</em>`:''}`,'')).join('')}</div>${q.x?`<input id="vx_${q.id}" data-i="vrT" data-v="${q.x}" maxlength="120" value="${esc(a[q.x])}" placeholder="${q.xp||'Ou escreva do seu jeito'}" aria-label="${q.xp||'Ou escreva do seu jeito'}">`:''}`};
/* Aquecimento, antes de liberar */
function vEspera(r){
 const d=virDia(),y=VY(),q=VQ1(y-1),f=q.slice(0,d).filter(x=>!vTem(r,x)),i=r.w!=null&&r.w<d?r.w:Math.max(0,f.length?q.indexOf(f[f.length-1]):d-1),x=q[i],ab=fmt(add(virD0(),VIR_D),{day:'numeric',month:'long'}),ft=VIR_D+1-d;
 return ban('questionario',VNOME,`Abre em ${ab}. ${ft===1?'Falta 1 dia':`Faltam ${ft} dias`}.`)+`<div class="vw"><section class="cd0 vq"><p class="vh">Aquecimento, dia ${i+1} de ${VIR_D}</p><h2>${x.t}</h2>${x.s?`<p class="m">${x.s}</p>`:''}${vCampo(r,x)}<p class="m">Salvo enquanto você responde. Já conta para o seu questionário.</p></section>
 <div class="vd" role="group" aria-label="Dias do aquecimento">${q.map((z,j)=>`<button data-a="vrW" data-v="${j}" ${j>=d?'disabled':''} aria-current="${j===i}" aria-label="Dia ${j+1}${vTem(r,z)?', respondido':''}">${vTem(r,z)?ic('check'):j+1}</button>`).join('')}</div>
 <section class="vl0"><h2 class="hx">O que vem em ${ab}</h2><ul>${[['Sua flor do ano','Nove áreas da sua vida em uma imagem.'],['Seu retrato de '+(y-1),'O que sustentou, o que pesou e o seu jeito de manter.'],['Resoluções e metas sob medida','Feitas das suas respostas, do seu tempo e da sua fase de vida. Você marca e elas vão para Metas.'],['Uma carta para dezembro','Você escreve agora e abre no fim do ano.']].map(([a,b])=>`<li><b>${a}</b><span class="m">${b}</span></li>`).join('')}</ul></section></div>`;
}
function vIntro(r){
 const y=VY(),q=vSeq(r),f=q.filter(x=>vTem(r,x)).length;
 return ban('questionario',VNOME,'Olhe para trás com gratidão e para frente com propósito.')+`<div class="vw"><section class="cd0 vq vi"><h2>Antes das metas, você.</h2><p>Responda com calma e sinceridade. Suas respostas viram um retrato de ${y-1}, com resoluções e metas para ${y} que cabem na sua fase de vida.</p><ol>${VET(y).map((e,i)=>`<li><b>${e}</b><span class="m">${['O que agradecer, o que pesou, o que Deus ensinou.','Sua fase de vida e uma nota para cada área.','O que trava, o que você deseja e por quê.','Seu tempo, seu ritmo e a virtude do ano.'][i]}</span></li>`).join('')}</ol><button class="btn" data-a="vrI">${f?'Continuar':'Começar'}</button><p class="m">Leva uns doze minutos. Dá para parar e voltar. Suas respostas ficam no seu planner.</p></section>${vCartas()}</div>`;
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
 return ban('questionario',VNOME,`Seu retrato de ${y-1} e o plano de ${y}.`)+`<div class="vr">
 <section class="cd0 vrt"><div>${flor(r,'blo')}</div><div class="g"><h2 class="vbg">${a.pal?`Seu ano de <em>${esc(a.pal.toLowerCase())}</em>`:`Seu ${y-1}`}</h2>${a.orgulho?.trim()?`<blockquote>${esc(a.orgulho.trim())}<cite>Onde você cresceu</cite></blockquote>`:''}${a.guardar?.trim()?`<blockquote>${esc(a.guardar.trim())}<cite>Sua gratidão</cite></blockquote>`:''}<dl><div><dt>Mais firme</dt><dd>${vaN(L.top[0])}, ${L.top[1]}</dd></div><div><dt>Pede cuidado</dt><dd>${vaN(L.low[0])}, ${L.low[1]}</dd></div></dl></div></section>
 <section><h2 class="hx">O que suas respostas mostram</h2><div class="v3">${L.L.map(([t,x])=>`<article><h3>${esc(t)}</h3><p>${esc(x)}</p></article>`).join('')}</div>${vNota(r,'mente')<=2?'<p class="vaj">Se os dias estiverem pesados, fale com alguém de confiança ou um profissional. O CVV atende de graça, 24 horas, no 188.</p>':''}</section>
 ${L.f.length?`<section><h2 class="hx">Seu caminho em cada área</h2><div class="vcm">${L.f.map(k=>{const g=M.find(m=>m.id.startsWith(k+'.')||m.id==='x.'+k),tr=TRV[a['tr_'+k]];return`<article class="cd0"><div class="row sp"><h3>${vaN(k)}</h3><b class="pc0">${vNota(r,k)}</b></div><p>${VCO[k][0]} <span class="m">${VCO[k][1]}.</span></p>${tr?`<p><b>${tr[0]}.</b> ${tr[2]}</p>`:''}${g?.rs?`<blockquote>${esc(g.rs)}<cite>Sua resolução</cite></blockquote>`:''}</article>`}).join('')}</div></section>`:''}
 <section class="v2">${pw?`<div class="vpw"><span class="m">Sua virtude de ${y}</span><b>${esc(pw)}</b>${VIRT[pw]?`<p>${VIRT[pw][0]} <span class="m">${VIRT[pw][1]}.</span></p><p class="vnt"><span class="m">Pergunta para a noite</span>${VIRT[pw][2]}</p>`:''}</div>`:''}${d?`<div class="vpw"><span class="m">Seu jeito de manter</span><h3>${d[2]}</h3><p>${d[3]}</p></div>`:''}</section>
 ${(()=>{const k=L.f[0]||L.low[0],[id,pv]=MUA[k],[n,q,t,fr]=MUL[id];return`<section class="vmu"><span class="m">Uma mulher para caminhar com você</span><h2>${n}</h2><p class="m">${q}</p>${fr?`<blockquote>${fr}</blockquote>`:''}<p>${t}</p><p><b>${pv}</b></p></section>`})()}
 <section class="vmt"><div class="hx"><h2>Suas metas para ${y}</h2><p class="m">Marque as que fazem sentido. Elas vão prontas para Metas, com passos e prazo.</p></div>
 <ul>${M.map((m,i)=>{const ja=vJa(m.id),on=s.includes(m.id)||ja;return`<li class="${on?'on':''}"><button class="vck" data-a="vrS" data-v="${m.id}" aria-pressed="${on}" ${ja?'disabled':''}><i>${ic('check')}</i><span>${i===0?'<small>Comece por esta</small>':''}<b>${esc(m.n)}</b><span class="m">${ja?'Já está em Metas.':esc(m.pq||'Adicionada por você.')}</span></span></button><details data-k="${m.id}"><summary>${m.st.length} passos, até ${esc(fmt(m.k,{month:'long'}))}</summary><ol>${m.st.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>${m.rs?`<p class="vrs">${esc(m.rs)}</p>`:''}${m.hab?`<p class="m">Hábito que sustenta: ${esc(m.hab[1].title)}</p>`:''}${ja?'':`<button class="lk" data-a="vrE" data-v="${m.id}">${ic('pencil')}Ajustar</button>`}</details></li>`}).join('')}</ul>
 <form id="vrA" class="qa"><input id="vrAi" data-i="none" maxlength="120" placeholder="Adicionar uma meta minha" aria-label="Adicionar uma meta minha"><button class="btn o" aria-label="Adicionar meta">${ic('plus')}</button></form>
 <button type="button" class="sw" role="switch" data-a="vrH" aria-checked="${r.hab!==false}"><span>Criar também os hábitos que sustentam</span><i></i></button><div class="vcta">${vCta(r)}</div></section>
 ${vCartas()}<div class="row wrap"><button class="lk" data-a="vrR">${ic('rotate-ccw')}Rever minhas respostas</button>${VD().metas.length?`<button class="lk" data-a="goM" data-v="metas">${ic('target')}Ver minhas metas</button>`:''}</div></div>`;
}
let virP=false; // respondendo agora
VN.questionario=()=>{const r=VR();return!virOk()?vEspera(r):virP?vPerg(r):r.fim?vRes(r):vIntro(r)};
/* Convite na tela Hoje. Some depois que as metas vao para o planner. */
function virH(){
 if(!verM('questionario'))return'';const r=VR(),y=VY(),c=(t,s,b)=>`<button class="vhj" data-a="goM" data-v="questionario"><span><small>${VNOME} ${y}</small><b>${t}</b><span class="m">${s}</span></span><em>${b}${ic('chevron-right')}</em></button>`;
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
 if(q.k==='um'){r.a[id]=r.a[id]===k?'':k;if(id==='palN'&&r.a[id])r.a.palX='';save('vida');render();const i=r.i;if(r.a[id]&&virP&&virOk())setTimeout(()=>{if(view==='questionario'&&virP&&VR().i===i&&VR().a[id]===k)vProx()},320);return}
 const l=r.a[id]??=[];if(l.includes(k))l.splice(l.indexOf(k),1);else if(l.length>=mx)return toast(`Escolha até ${mx}`);else l.push(k);save('vida');render()},
vrS(v,b){const r=VR(1),s=r.sel??=[];if(s.includes(v))s.splice(s.indexOf(v),1);else{s.push(v);atEl(b.querySelector('i'),6)}save('vida');const on=s.includes(v);b.setAttribute('aria-pressed',on);b.parentElement.classList.toggle('on',on);$('.vcta').innerHTML=vCta(r)},
vrH(){const r=VR(1);r.hab=r.hab===false;save('vida');render()},
vrE(v){const m=vMetas(VR()).find(x=>x.id===v),own=v.startsWith('o.');ask('Ajustar meta',[['n','O que você quer alcançar','text',m.n,'req'],['k','Prazo','date',m.k],['st','Passos, um por linha','area',m.st.join('\n'),1500]],o=>{const r=VR(1);(r.ed??={})[v]={n:o.n.trim(),k:o.k||m.k,st:o.st.split('\n').map(s=>s.trim()).filter(Boolean).slice(0,30)};if(!(r.sel??=[]).includes(v))r.sel.push(v);save('vida');render();toast('Meta ajustada')},own?['Excluir meta',()=>{const r=VR(1);r.own=r.own.filter(x=>x.id!==v);r.sel=(r.sel||[]).filter(x=>x!==v);save('vida');render()}]:undefined)},
vrR(){const r=VR(1);r.i=0;virP=true;save('vida');vTopo()},
vrM(){
 const r=VR(1),l=vSel(r),y=VY();if(!l.length)return;const tinha=VD().metas.some(m=>m.star&&!m.ok),nov=l.map((m,i)=>({id:uid(),n:m.n,h:'ano',k:m.k,star:!i&&!tinha,p:0,ok:'',st:m.st.map(t=>({t,d:false})),vi:y+'.'+m.id,rs:m.rs||''})),hs=[];
 if(r.hab!==false)for(const m of l){if(!m.hab)continue;const[a,h]=m.hab;if([...live(),...hs].some(x=>norm(x.title)===norm(h.title)))continue;const ar=S.main.areas.find(x=>x.id===a);if(ar)ar.on=true;hs.push(newHabit({...h,kw:[norm(h.title)]},a))}
 VD().metas.push(...nov);S.main.habits.push(...hs);save('vida');if(hs.length)save();go('metas');
 toast(`${nov.length} ${nov.length>1?'metas':'meta'}${hs.length?` e ${hs.length} ${hs.length>1?'hábitos':'hábito'}`:''} no planner`,()=>{const a=new Set(nov.map(x=>x.id)),b=new Set(hs.map(x=>x.id));VD().metas=VD().metas.filter(x=>!a.has(x.id));S.main.habits=S.main.habits.filter(x=>!b.has(x.id));save('vida');save();go('questionario')})}});
PF.vrA=()=>{const e=$('#vrAi'),n=e.value.trim();if(!n)return;const r=VR(1),y=VY(),id='o.'+uid();(r.own??=[]).push({id,n:cap(n),pq:'',st:['Escrever só o primeiro passo','Fazer o primeiro passo esta semana','Rever daqui a um mês'],k:y+'-12-31'});(r.sel??=[]).push(id);save('vida');render();$('#vrAi').focus({preventScroll:true})};
/* Exemplo da Sofia */
function demoQuest(){const y=VY();VD().vir={[y]:{i:0,fim:now(),sel:['dinheiro.reserva'],a:{pal:'Recomeço',guardar:'O fim de semana na praia com a minha irmã.',orgulho:'Voltei a cuidar de mim sem esperar a segunda feira.',eng:['fe','amigas','natureza'],dre:['celular','sim','sono'],aprendi:'Que eu não preciso dar conta de tudo sozinha.',deixar:'A culpa por descansar.',vida:['trabalha','pais','igreja'],nota:{fe:6,corpo:5,mente:6,dinheiro:4,trabalho:8,estudo:7,amor:8,casa:7,lazer:4},foco:['fe','dinheiro','corpo'],tr_fe:'distrai',q_fe:['biblia'],m_fe:'paz',tr_dinheiro:'comeco',q_dinheiro:['reserva'],m_dinheiro:'honra',tr_corpo:'paro',q_corpo:['mov'],m_corpo:'servir',tempo:'20',des:'tudo',palN:'Fidelidade',carta:'Espero que você tenha confiado mais e corrido menos.'}}}}
