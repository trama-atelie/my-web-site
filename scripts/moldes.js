(function(){
'use strict';

var $=function(s,c){return (c||document).querySelector(s)};
var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var BRL0=new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL',maximumFractionDigits:0});
var BRL2=new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL',minimumFractionDigits:2,maximumFractionDigits:2});
var STORE_KEY='trama-moldes-v2';
var SAVED_KEY='trama-moldes-v2-saved';
var PROTO='MLD-26-'+String(Math.floor(1000+Math.random()*9000));
var WPP='https://wa.me/5511999999999';

/* ---------- helpers ---------- */
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function slug(s){return String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'')}
function cap(s){s=String(s||'');return s.charAt(0).toUpperCase()+s.slice(1)}
function clone(o){return JSON.parse(JSON.stringify(o))}
function lum(hex){
 var h=String(hex||'').replace('#','');
 if(h.length===3)h=h[0]+h[0]+h[1]+h[1]+h[2]+h[2];
 var r=parseInt(h.substr(0,2),16)/255,g=parseInt(h.substr(2,2),16)/255,b=parseInt(h.substr(4,2),16)/255;
 function f(c){return c<=.03928?c/12.92:Math.pow((c+.055)/1.055,2.4)}
 return .2126*f(r)+.7152*f(g)+.0722*f(b);
}
function onColor(hex){return lum(hex)>.38?'#141612':'#EFECE4'}

/* ---------- toasts ---------- */
var toastsEl=$('#toasts');
function toast(msg,kind){
 if(!toastsEl)return;
 var t=document.createElement('div');t.className='toast'+(kind?' '+kind:'');t.textContent=msg;
 toastsEl.appendChild(t);
 while(toastsEl.children.length>3){toastsEl.removeChild(toastsEl.firstChild)}
 requestAnimationFrame(function(){requestAnimationFrame(function(){t.classList.add('in')})});
 setTimeout(function(){t.classList.remove('in');setTimeout(function(){if(t.parentNode)t.parentNode.removeChild(t)},400)},3200);
}

/* ---------- data: estilos ---------- */
var STYLES=[
 {id:'bruto',num:'01',name:'Bruto',mood:'ousado',moodLabel:'ousado',price:450,days:4,pop:96,theme:'light',p:'#D96B43',s:'#D99B38',lightBg:'#EFECE4',
  desc:'Título gigante, grade dura e índice numerado. Feito para quem tem opinião e quer ser lembrado.',
  tags:['sombra dura','índice numerado','caixa alta'],
  long:'O Bruto usa bordas grossas, sombra deslocada e tipografia em caixa alta. É um estilo de cartaz: cada bloco parece impresso à mão e nada fica discreto.',
  fit:'Combina com negócios que precisam de presença imediata: oficinas, estúdios, lançamentos e marcas de rua.',
  sw:[['#D96B43','#D99B38'],['#141612','#A3B86C'],['#4E67C8','#D96B43'],['#A3B86C','#141612']]},
 {id:'atelie',num:'02',name:'Ateliê',mood:'sobrio',moodLabel:'sóbrio',price:790,days:8,pop:82,theme:'light',p:'#7A9442',s:'#D96B43',
  desc:'Serifa clássica, muito respiro e filetes finos. O luxo silencioso de quem faz com calma.',
  tags:['serifado','centralizado','filetes'],
  long:'O Ateliê organiza tudo em coluna central, com serifa elegante, espaçamento generoso e fios finos separando seções. O ritmo é calmo e a leitura é quase um convite.',
  fit:'Bons parceiros: ateliês, arquitetura, clínicas, advocacia, consultorias e qualquer negócio que vende confiança.',
  sw:[['#7A9442','#D96B43'],['#D96B43','#D99B38'],['#4E67C8','#A3B86C'],['#141612','#D99B38']]},
 {id:'doce',num:'03',name:'Doce',mood:'playful',moodLabel:'playful',price:590,days:6,pop:92,theme:'light',p:'#D96B43',s:'#D99B38',
  desc:'Cantos arredondados, adesivos e blocos macios. Uma vitrine alegre que puxa o clique.',
  tags:['arredondado','adesivo','leve'],
  long:'O Doce arredonda tudo, usa cartões com sombra suave, etiquetas giradas e chamadas em tom de conversa. O layout lembra uma loja de bairro bem cuidada.',
  fit:'Feito para salões, confeitarias, pet shops, moda autoral e serviços que querem parecer próximos e simpáticos.',
  sw:[['#D96B43','#D99B38'],['#A3B86C','#D96B43'],['#8599E0','#D99B38'],['#4CA87A','#D96B43']]},
 {id:'terminal',num:'04',name:'Terminal',mood:'tecnico',moodLabel:'técnico',price:720,days:7,pop:84,theme:'dark',p:'#A3B86C',s:'#D99B38',
  desc:'Janela de terminal, tabelas monoespaçadas e linha de comando. Código à mostra.',
  tags:['mono','tabela','sistema'],
  long:'O Terminal imita uma janela de linha de comando: barra com janelas, textos monoespaçados, tabelas e um cursor piscando. Cada seção vira um comando.',
  fit:'Ideal para produtos digitais, agências técnicas, dados, automações e marcas que falam com gente que entende o assunto.',
  sw:[['#A3B86C','#D99B38'],['#8599E0','#D96B43'],['#D99B38','#4E67C8'],['#4CA87A','#A3B86C']]},
 {id:'jardim',num:'05',name:'Jardim',mood:'sobrio',moodLabel:'sóbrio',price:950,days:9,pop:70,theme:'light',p:'#7A9442',s:'#D96B43',
  desc:'Serifa botânica, arcos e curvas orgânicas. Calmo como uma tarde de quintal.',
  tags:['orgânico','serifado','curvas'],
  long:'O Jardim usa arcos, cantos assimétricos e uma paleta terrosa para criar uma sensação de cuidado. A serifa aparece nos títulos e o texto corrido fica leve.',
  fit:'Combina com clínicas naturais, floriculturas, restaurantes de fazenda, bem-estar e marcas que vendem origem e cuidado.',
  sw:[['#7A9442','#D96B43'],['#A3B86C','#D99B38'],['#4CA87A','#D96B43'],['#D99B38','#7A9442']]},
 {id:'neon',num:'06',name:'Neon',mood:'ousado',moodLabel:'ousado',price:1090,days:10,pop:78,theme:'dark',p:'#8599E0',s:'#D96B43',
  desc:'Fundo escuro, luz colorida e grade em perspectiva. Para marcas que brilham no feed.',
  tags:['escuro','gradiente','glow'],
  long:'O Neon aposta em fundo escuro, títulos com gradiente e cartões translúcidos. A grade em perspectiva na capa dá profundidade sem precisar de imagem.',
  fit:'Perfeito para estúdios criativos, música, games, eventos noturnos e lançamentos que querem impacto digital.',
  sw:[['#8599E0','#D96B43'],['#A3B86C','#8599E0'],['#D99B38','#D96B43'],['#4E67C8','#A3B86C']]},
 {id:'suico',num:'07',name:'Suíço',mood:'tecnico',moodLabel:'técnico',price:1290,days:12,pop:74,theme:'light',p:'#4E67C8',s:'#D96B43',lightBg:'#EFECE4',
  desc:'Grade rígida, números grandes e hierarquia de manual. O funcional pode ser bonito.',
  tags:['grade','hierarquia','minimalista'],
  long:'O Suíço é construído em cima de uma grade visível, com colunas numeradas, tipografia forte e muito contraste. É objetivo e fácil de escanear.',
  fit:'Bom para arquitetura, engenharia, educação, saúde, relatórios e negócios que precisam transmitir clareza e método.',
  sw:[['#4E67C8','#D96B43'],['#141612','#A3B86C'],['#D96B43','#D99B38'],['#7A9442','#4E67C8']]},
 {id:'feira',num:'08',name:'Feira',mood:'popular',moodLabel:'popular',price:650,days:6,pop:88,theme:'light',p:'#D99B38',s:'#D96B43',
  desc:'Etiquetas serrilhadas, carimbos e cartazes. O calor da feira livre em forma de site.',
  tags:['etiqueta','carimbo','popular'],
  long:'O Feira lembra uma banca de mercado: etiquetas com corte especial, carimbos inclinados, listas pontilhadas e cores quentes. É comunicativo e direto.',
  fit:'Feito para delivery, hortifruti, brechó, padaria, comércio de bairro e marcas que vivem de comunidade.',
  sw:[['#D99B38','#D96B43'],['#D96B43','#A3B86C'],['#A3B86C','#D99B38'],['#4CA87A','#D99B38']]},
 {id:'revista',num:'09',name:'Revista',mood:'ousado',moodLabel:'ousado',price:1590,days:14,pop:66,theme:'light',p:'#D96B43',s:'#A3B86C',
  desc:'Colagem editorial, serifa dramática e fita adesiva. Cada seção parece uma página de revista.',
  tags:['editorial','colagem','serifado'],
  long:'A Revista mistura serifa de display, capitular, colunas de texto e recortes com fita adesiva. É um layout com narrativa, feito para ser lido com calma.',
  fit:'Combina com fotografia, moda, gastronomia autoral, cultura e projetos que têm história para contar.',
  sw:[['#D96B43','#A3B86C'],['#141612','#D99B38'],['#4E67C8','#D96B43'],['#D99B38','#4E67C8']]},
 {id:'vidro',num:'10',name:'Vidro',mood:'playful',moodLabel:'playful',price:2040,days:16,pop:62,theme:'dark',p:'#8599E0',s:'#D96B43',
  desc:'Cartões translúcidos, luz suave e vidro fosco. Moderno sem ficar frio.',
  tags:['vidro','blur','gradiente'],
  long:'O Vidro usa camadas translúcidas com blur, gradientes suaves e cantos arredondados. Os cartões parecem flutuar sobre um fundo iluminado.',
  fit:'Bom para apps, fintechs, estúdios de design, produtos digitais e marcas que querem parecer atuais e leves.',
  sw:[['#8599E0','#D96B43'],['#A3B86C','#4E67C8'],['#D96B43','#D99B38'],['#4E67C8','#A3B86C']]}
];
var STYLE_BY_ID={};STYLES.forEach(function(s){STYLE_BY_ID[s.id]=s});
function getStyle(id){return STYLE_BY_ID[id]||STYLES[0]}

/* ---------- data: segmentos ---------- */
var SEGS=[
 {id:'serv',name:'Serviços',label:'serviços',business:'Estúdio Aurora',tagline:'Projetos sob medida, do briefing à entrega.',add:0,days:0,
  kicker:'estúdio de projetos',heroA:'Projeto bom',heroB:'é feito sob medida',cta:'Pedir orçamento',cta2:'Ver trabalhos',burst:'ORÇA',
  nav:['trabalhos','processo','contato'],tags:['sob medida','autoral','do bairro'],
  items:[{t:'Identidade visual',s:'marca, papelaria e manual de uso',p:'a partir de R$ 1.200'},{t:'Site institucional',s:'até 6 páginas, texto e publicação',p:'a partir de R$ 1.900'},{t:'Consultoria de marca',s:'duas sessões + plano de ação',p:'R$ 680'},{t:'Direção de arte',s:'campanha, social e materiais',p:'sob consulta'}],
  cards:[{t:'Escuta',d:'Entender o negócio antes de abrir qualquer arquivo.',e:'01'},{t:'Costura',d:'Protótipo semanal, ajuste fino e nada de surpresa.',e:'02'},{t:'Entrega',d:'Arquivos abertos, manual e aula de uso.',e:'03'}],
  quotes:[{q:'A marca finalmente parece com a gente — e o site vende sozinho.',by:'Marina · Estúdio Aurora'},{q:'Prazo cumprido, preço fechado e zero reunião desnecessária.',by:'Caio · Oficina Norte'}],
  stats:[{n:'12',l:'anos de oficina'},{n:'84',l:'projetos entregues'},{n:'4,9',l:'nota dos clientes'}],
  prices:[{t:'Diagnóstico',s:'uma sessão de 60 min + resumo',e:'R$ 280'},{t:'Identidade',s:'marca completa + manual',e:'R$ 1.200'},{t:'Site',s:'até 6 páginas responsivas',e:'R$ 1.900'},{t:'Acompanhamento',s:'2 meses de ajustes',e:'R$ 390/mês'}],
  band:'Vamos tirar seu projeto do papel?',foot:'Estúdio Aurora · São Paulo'},
 {id:'cat',name:'Catálogo',label:'catálogo',business:'Oficina Raiz',tagline:'Peças feitas à mão, em séries pequenas.',add:90,days:1,
  kicker:'produção autoral',heroA:'Feito à mão',heroB:'em série curta',cta:'Ver catálogo',cta2:'Falar no zap',burst:'NOVO',
  nav:['catálogo','oficina','contato'],tags:['manual','série curta','presente'],
  items:[{t:'Cerâmica',s:'vasos e canecas esmaltadas',p:'R$ 90–340'},{t:'Tecelagem',s:'tapetes e almofadas em tear',p:'R$ 140–580'},{t:'Madeira',s:'utensílios e bandejas',p:'R$ 70–290'},{t:'Kits presente',s:'caixa com peça e cartão',p:'a partir de R$ 160'}],
  cards:[{t:'Barro',d:'Peças torneadas e queimadas em forno próprio.',e:'01'},{t:'Fio',d:'Tear manual, tingimento natural e trama aberta.',e:'02'},{t:'Encomenda',d:'Séries personalizadas para lojas e presentes.',e:'03'}],
  quotes:[{q:'Comprei um kit e chegou embalado como presente de verdade.',by:'Joana · Pinheiros'},{q:'A qualidade da cerâmica é de loja grande, com cheiro de oficina.',by:'Rafael · Vila Madalena'}],
  stats:[{n:'100%',l:'feito à mão'},{n:'48h',l:'para despachar'},{n:'0',l:'plástico na embalagem'}],
  prices:[{t:'Caneca',s:'esmalte fosco, 300ml',e:'R$ 90'},{t:'Vaso médio',s:'20cm, queima alta',e:'R$ 190'},{t:'Tapete 1,20m',s:'algodão e lã',e:'R$ 420'},{t:'Kit presente',s:'peça + cartão + sacola',e:'R$ 160'}],
  band:'Quer uma série sob medida?',foot:'Oficina Raiz · Embu'},
 {id:'book',name:'Agendamento',label:'agenda',business:'Salão da Marli',tagline:'Agenda aberta, atendimento sem fila.',add:220,days:3,
  kicker:'agenda online',heroA:'Seu horário',heroB:'sem telefone tocando',cta:'Agendar horário',cta2:'Ver serviços',burst:'AGENDA',
  nav:['serviços','equipe','agendar'],tags:['agenda','lembrete','salão'],
  items:[{t:'Corte',s:'com consultoria de visagismo',p:'R$ 90'},{t:'Coloração',s:'técnica + hidratação',p:'R$ 190'},{t:'Escova',s:'modelada, com finalização',p:'R$ 70'},{t:'Combo noiva',s:'teste, dia e acompanhante',p:'R$ 680'}],
  cards:[{t:'Agende pelo zap',d:'Escolha o serviço, o dia e o horário em 30 segundos.',e:'01'},{t:'Lembrete na véspera',d:'Mensagem automática que reduz falta em 70%.',e:'02'},{t:'Ficha do cliente',d:'Histórico, cor e preferências sempre à mão.',e:'03'}],
  quotes:[{q:'Minha agenda encheu sem eu passar o dia no telefone.',by:'Marli · Salão da Marli'},{q:'Cheguei, sentei e fui atendida na hora. Coisa rara.',by:'Bianca · cliente'}],
  stats:[{n:'-6h',l:'de telefone por semana'},{n:'+38',l:'clientes por mês'},{n:'21',l:'dias para ficar pronto'}],
  prices:[{t:'Corte',s:'45 min',e:'R$ 90'},{t:'Coloração',s:'2h · com hidratação',e:'R$ 190'},{t:'Escova',s:'40 min',e:'R$ 70'},{t:'Combo noiva',s:'teste + dia',e:'R$ 680'}],
  band:'Sua agenda também pode ficar cheia.',foot:'Salão da Marli · Perdizes'},
 {id:'folio',name:'Portfólio',label:'portfólio',business:'Rafa Nunes',tagline:'Imagem, espaço e identidade.',add:320,days:4,
  kicker:'fotografia & direção',heroA:'Imagem que',heroB:'fica na memória',cta:'Ver projetos',cta2:'Fazer orçamento',burst:'2026',
  nav:['projetos','sobre','contato'],tags:['editorial','luz','autoral'],
  items:[{t:'Ensaio editorial',s:'direção, captação e tratamento',p:'a partir de R$ 1.800'},{t:'Fotografia de produto',s:'até 20 peças em estúdio',p:'a partir de R$ 1.200'},{t:'Cobertura de evento',s:'4 horas de registro',p:'R$ 1.500'},{t:'Retrato corporativo',s:'equipe inteira no local',p:'sob consulta'}],
  cards:[{t:'Luz',d:'Estúdio, locação e luz natural sem fórmula pronta.',e:'01'},{t:'Direção',d:'Moodboard, casting e roteiro de cena.',e:'02'},{t:'Entrega',d:'Galeria online, seleção e arquivos finais.',e:'03'}],
  quotes:[{q:'As fotos do nosso catálogo dobraram o tempo de visita no site.',by:'Clara · marca autoral'},{q:'Ele enxerga a cena antes de apertar o botão.',by:'Diego · editor'}],
  stats:[{n:'9',l:'anos de estúdio'},{n:'240',l:'ensaios realizados'},{n:'3',l:'prêmios de fotografia'}],
  prices:[{t:'Ensaio editorial',s:'4 horas · 20 imagens',e:'R$ 1.800'},{t:'Produto',s:'até 20 peças',e:'R$ 1.200'},{t:'Evento',s:'4 horas de cobertura',e:'R$ 1.500'},{t:'Retrato',s:'equipe · meio período',e:'R$ 2.400'}],
  band:'Vamos combinar a próxima luz?',foot:'Rafa Nunes · Vila Madalena'},
 {id:'inst',name:'Instituição',label:'institucional',business:'Escola Semear',tagline:'Educação pública de bairro, desde 1998.',add:180,days:3,
  kicker:'escola comunitária',heroA:'Educação que',heroB:'fica no bairro',cta:'Conhecer a escola',cta2:'Agendar visita',burst:'1998',
  nav:['a escola','projetos','matrículas'],tags:['comunitário','educação','bairro'],
  items:[{t:'Educação infantil',s:'3 a 5 anos, período integral',p:'gratuito'},{t:'Fundamental I',s:'1º ao 5º ano',p:'gratuito'},{t:'Oficinas do contra-turno',s:'arte, horta e música',p:'gratuito'},{t:'Biblioteca aberta',s:'empréstimo para a comunidade',p:'gratuito'}],
  cards:[{t:'Aprender fazendo',d:'Projeto pedagógico com horta, leitura e arte.',e:'01'},{t:'Portas abertas',d:'Famílias participam de todas as decisões.',e:'02'},{t:'Raiz no bairro',d:'Parcerias com comércio e coletivos locais.',e:'03'}],
  quotes:[{q:'Meu filho aprendeu a ler na horta da escola.',by:'Dona Cida · mãe do 2º ano'},{q:'A escola é o centro do bairro — todo mundo passa por aqui.',by:'Seu Antônio · morador'}],
  stats:[{n:'27',l:'anos de história'},{n:'380',l:'estudantes'},{n:'42',l:'educadores'}],
  prices:[{t:'Educação infantil',s:'3 a 5 anos · integral',e:'gratuito'},{t:'Fundamental I',s:'1º ao 5º ano',e:'gratuito'},{t:'Contra-turno',s:'arte, horta e música',e:'gratuito'},{t:'Matrícula 2027',s:'documentos e calendário',e:'saiba mais'}],
  band:'Venha conhecer a escola de perto.',foot:'Escola Semear · Brasilândia'},
 {id:'menu',name:'Cardápio',label:'cardápio',business:'Café do Zé',tagline:'Comida de feira, prato do dia e café coado.',add:60,days:1,
  kicker:'cozinha de bairro',heroA:'Comida de feira',heroB:'servida quentinha',cta:'Ver cardápio',cta2:'Pedir no zap',burst:'HOJE',
  nav:['cardápio','a casa','pedidos'],tags:['delivery','almoço','popular'],
  items:[{t:'Prato do dia',s:'arroz, feijão, proteína e duas saladas',p:'R$ 24'},{t:'Feijoada de sábado',s:'com laranja, couve e farofa',p:'R$ 34'},{t:'Café coado + pão na chapa',s:'até 10h30',p:'R$ 12'},{t:'Bolo de pote',s:'feito todo dia de manhã',p:'R$ 9'}],
  cards:[{t:'Panela de ontem',d:'Tempero base descansado desde o dia anterior.',e:'01'},{t:'Feira da esquina',d:'Verdura e legumes comprados toda terça.',e:'02'},{t:'Marmita pra levar',d:'Embalagem retornável com desconto.',e:'03'}],
  quotes:[{q:'Almoço aqui todo dia e nunca tem gosto de comida de ontem.',by:'Seu Paulo · pedreiro'},{q:'O café coado é o melhor do bairro, sem exagero.',by:'Lúcia · professora'}],
  stats:[{n:'17',l:'anos de fogão'},{n:'120',l:'pratos por dia'},{n:'4,8',l:'no Google'}],
  prices:[{t:'Prato do dia',s:'segunda a sexta',e:'R$ 24'},{t:'Feijoada',s:'sábado, até acabar',e:'R$ 34'},{t:'Café + pão',s:'até 10h30',e:'R$ 12'},{t:'Bolo de pote',s:'sabores do dia',e:'R$ 9'}],
  band:'Bateu a fome? Chama no zap.',foot:'Café do Zé · Mercado Municipal'},
 {id:'app',name:'App / Produto',label:'produto digital',business:'Rotina',tagline:'Seu treino e sua agenda em um só lugar.',add:560,days:6,
  kicker:'produto digital',heroA:'Seu corre',heroB:'na palma da mão',cta:'Criar conta grátis',cta2:'Ver demonstração',burst:'BETA',
  nav:['recursos','planos','entrar'],tags:['produto','assinatura','mobile'],
  items:[{t:'Plano livre',s:'treino avulso, sem mensalidade',p:'R$ 19,90'},{t:'Plano pro',s:'treinos + agenda + lembretes',p:'R$ 39,90/mês'},{t:'Plano equipe',s:'até 10 profissionais',p:'R$ 99/mês'},{t:'Setup white-label',s:'seu app, sua marca',p:'sob consulta'}],
  cards:[{t:'Tudo sincronizado',d:'Treino, agenda e pagamento no mesmo painel.',e:'01'},{t:'Offline primeiro',d:'Funciona no sinal fraco e sincroniza depois.',e:'02'},{t:'Notificação que ajuda',d:'Lembrete no horário certo, sem spam.',e:'03'}],
  quotes:[{q:'Fechei com meus alunos e parei de responder 40 mensagens por dia.',by:'Ana · personal trainer'},{q:'A agenda agora se organiza sozinha entre os profissionais.',by:'Marcos · estúdio de treino'}],
  stats:[{n:'62',l:'alunos ativos'},{n:'4,9',l:'avaliação nas lojas'},{n:'35',l:'dias de construção'}],
  prices:[{t:'Livre',s:'treino avulso',e:'R$ 19,90'},{t:'Pro',s:'treino + agenda',e:'R$ 39,90/mês'},{t:'Equipe',s:'até 10 profissionais',e:'R$ 99/mês'},{t:'White-label',s:'seu app, sua marca',e:'sob consulta'}],
  band:'Comece grátis por 14 dias.',foot:'Rotina · app independente'},
 {id:'event',name:'Evento',label:'evento',business:'Feira Gráfica',tagline:'Dois dias de impressão, papo e música.',add:140,days:2,
  kicker:'mostra independente',heroA:'Dois dias',heroB:'de tinta e encontro',cta:'Garantir ingresso',cta2:'Ver programação',burst:'2 DIAS',
  nav:['programação','expositores','ingressos'],tags:['festival','impresso','encontro'],
  items:[{t:'Feira de editoras',s:'40 selos e ateliês independentes',p:'entrada livre'},{t:'Oficinas',s:'serigrafia, encadernação e zine',p:'R$ 80'},{t:'Shows',s:'sexta e sábado à noite',p:'R$ 40'},{t:'Rodas de conversa',s:'com artistas e pesquisadores',p:'entrada livre'}],
  cards:[{t:'Impresso vivo',d:'Demonstrações de prensa e tipografia ao vivo.',e:'01'},{t:'Encontro',d:'Gente que faz e gente que lê na mesma sala.',e:'02'},{t:'Acesso',d:'Espaço acessível e intérprete de Libras.',e:'03'}],
  quotes:[{q:'Voltei com a mochila cheia de zines e a cabeça cheia de ideia.',by:'Nina · ilustradora'},{q:'É a feira mais gentil que a gente já participou.',by:'Ateliê Miolo · expositor'}],
  stats:[{n:'40',l:'expositores'},{n:'2',l:'dias de feira'},{n:'18',l:'oficinas e shows'}],
  prices:[{t:'Ingresso diário',s:'sexta ou sábado',e:'R$ 20'},{t:'Passaporte 2 dias',s:'inclui shows',e:'R$ 35'},{t:'Oficina',s:'vaga com material incluso',e:'R$ 80'},{t:'Feira',s:'entrada livre',e:'grátis'}],
  band:'Reserve seu lugar na próxima edição.',foot:'Feira Gráfica · Galpão Central'}
];
var SEG_BY_ID={};SEGS.forEach(function(s){SEG_BY_ID[s.id]=s});
function getSeg(id){return SEG_BY_ID[id]||SEGS[0]}

var STYLE_SEG={bruto:'serv',atelie:'folio',doce:'book',terminal:'app',jardim:'menu',neon:'event',suico:'inst',feira:'cat',revista:'folio',vidro:'app'};
var CATALOG_BIZ={revista:{seg:'folio',name:'Clara Luz',tag:'Ensaio, retrato e direção de arte.'},vidro:{seg:'app',name:'Pulso',tag:'Sua rotina de treino, simples e visual.'}};

/* ---------- data: blocos ---------- */
var BLOCKS=[
 {id:'hero',name:'Capa',hint:'primeira dobra, sempre entra',price:0,days:0,locked:true},
 {id:'sobre',name:'Sobre',hint:'história, números e jeito de trabalhar',price:80,days:1},
 {id:'servicos',name:'Serviços / produtos',hint:'a lista do que você oferece',price:140,days:2},
 {id:'galeria',name:'Galeria',hint:'fotos, trabalhos e recortes',price:110,days:1},
 {id:'depoimentos',name:'Depoimentos',hint:'voz de cliente de verdade',price:70,days:1},
 {id:'precos',name:'Preços / cardápio',hint:'tabela clara, sem "sob consulta"',price:90,days:1},
 {id:'agenda',name:'Agenda / reservas',hint:'chamada forte pra marcar horário',price:120,days:2},
 {id:'contato',name:'Contato',hint:'rodapé com endereço, zap e domínio',price:40,days:1}
];
var DEFAULT_BLOCKS={hero:true,sobre:true,servicos:true,galeria:false,depoimentos:true,precos:false,agenda:false,contato:true};

/* ---------- state ---------- */
function styleDefaults(styleId){
 var st=getStyle(styleId||'bruto');
 return {style:st.id,seg:'serv',name:'',tag:'',domain:'',p:st.p,s:st.s,theme:st.theme,exp:50,den:100,ts:100,grain:true,blocks:clone(DEFAULT_BLOCKS),integ:1,copy:true,train:false};
}
function normalizeState(raw){
 var base=styleDefaults(raw&&raw.style);
 if(!raw||typeof raw!=='object')return base;
 var st=getStyle(raw.style);
 var s=clone(base);
 s.style=st.id;
 if(SEG_BY_ID[raw.seg])s.seg=raw.seg;
 s.name=typeof raw.name==='string'?raw.name.slice(0,34):'';
 s.tag=typeof raw.tag==='string'?raw.tag.slice(0,96):'';
 s.domain=typeof raw.domain==='string'?raw.domain.slice(0,40):'';
 s.p=/^#[0-9a-f]{6}$/i.test(raw.p||'')?raw.p:st.p;
 s.s=/^#[0-9a-f]{6}$/i.test(raw.s||'')?raw.s:st.s;
 s.theme=raw.theme==='dark'||raw.theme==='light'?raw.theme:st.theme;
 s.exp=clampNum(raw.exp,0,100,50);
 s.den=clampNum(raw.den,70,140,100);
 s.ts=clampNum(raw.ts,85,125,100);
 s.grain=raw.grain!==false;
 s.integ=clampNum(raw.integ,0,6,1);
 s.copy=raw.copy!==false;
 s.train=!!raw.train;
 s.blocks=clone(DEFAULT_BLOCKS);
 if(raw.blocks&&typeof raw.blocks==='object'){
  BLOCKS.forEach(function(b){ if(b.locked){s.blocks[b.id]=true;return} if(typeof raw.blocks[b.id]==='boolean')s.blocks[b.id]=raw.blocks[b.id]; });
 }
 s.blocks.hero=true;
 return s;
}
function clampNum(v,min,max,def){
 v=parseFloat(v);
 if(isNaN(v))return def;
 return Math.min(max,Math.max(min,v));
}
function loadState(){
 try{var raw=JSON.parse(localStorage.getItem(STORE_KEY)||'null');if(raw)return normalizeState(raw)}catch(e){}
 return styleDefaults('bruto');
}
function saveState(){
 try{localStorage.setItem(STORE_KEY,JSON.stringify(state))}catch(e){}
}

var state=loadState();
var history=[];
function snapshot(){
 var cur=JSON.stringify(state);
 if(history[history.length-1]!==cur){history.push(cur);if(history.length>40)history.shift()}
}

/* ---------- preview variables ---------- */
var T_LIGHT={bg:'#F1EEE6',fg:'#141612',card:'#E4DFD3',mut:'#5F5D52',line:'rgba(20,22,18,.16)'};
var T_DARK={bg:'#141612',fg:'#EFECE4',card:'#1C1F19',mut:'#A8A69A',line:'rgba(239,236,228,.16)'};
function pvVars(st,stt,opts){
 opts=opts||{};
 var theme=opts.theme||stt.theme;
 var p=opts.p||stt.p;
 var s=opts.s||stt.s;
 var t=theme==='dark'?T_DARK:{bg:st.lightBg||T_LIGHT.bg,fg:T_LIGHT.fg,card:T_LIGHT.card,mut:T_LIGHT.mut,line:T_LIGHT.line};
 return {
  bg:t.bg,fg:t.fg,card:t.card,mut:t.mut,line:t.line,p:p,s:s,acc:p,acc2:s,
  'on-p':onColor(p),'on-s':onColor(s),grain:stt.grain!==false?1:0,
  u:(8*(stt.den||100)/100)+'px',ts:(stt.ts||100)/100,x:(stt.exp==null?50:stt.exp)/100
 };
}
function varsStr(o){
 var out=[];
 for(var k in o){if(Object.prototype.hasOwnProperty.call(o,k))out.push('--'+k+':'+o[k])}
 return out.join(';');
}
function applyVars(el,o){
 if(!el)return;
 for(var k in o){if(Object.prototype.hasOwnProperty.call(o,k))el.style.setProperty('--'+k,o[k])}
}

/* ---------- preview markup builders ---------- */
function pvImg(label,sub,style){
 return '<div class="pv-img" style="'+(style||'')+'"><b>'+esc(label)+'</b>'+(sub?'<small>'+esc(sub)+'</small>':'')+'</div>';
}
function segData(stt){
 var seg=getSeg(stt.seg);
 var nm=(stt.name||'').trim()||seg.business;
 var tg=(stt.tag||'').trim()||seg.tagline;
 var dm=(stt.domain||'').trim()||(slug(nm)+'.com.br');
 return {seg:seg,nm:esc(nm),rawNm:nm,tg:esc(tg),dm:esc(dm),ini:esc(nm.charAt(0).toUpperCase()),B:stt.blocks||DEFAULT_BLOCKS};
}

var PV={};

PV.bruto=function(d){
 var s=[];
 s.push('<div class="bt-bar"><b>'+d.nm+'</b><span>'+d.seg.nav.join(' / ')+'</span></div>');
 s.push('<div class="bt-hero"><span class="bt-k">'+d.seg.kicker+' — '+d.seg.label+'</span><h1>'+d.seg.heroA+'<br><em>'+d.seg.heroB+'</em></h1><p class="bt-sub">'+d.tg+'</p><div class="bt-cta"><span class="bt-btn">'+d.seg.cta+'</span><span class="bt-btn ghost">'+d.seg.cta2+'</span></div></div>');
 s.push('<div class="bt-mq">'+d.nm+' ✦ '+d.seg.tags.join(' ✦ ')+' ✦ '+d.seg.label+' ✦ '+d.nm+' ✦ '+d.seg.foot+'</div>');
 if(d.B.servicos){
  s.push('<div class="bt-sec"><h2><i>01</i>'+cap(d.seg.label)+'</h2>'+d.seg.items.map(function(it,i){
   return '<div class="bt-row"><i>0'+(i+1)+'</i><div><b>'+it.t+'</b><small>'+it.s+'</small></div><em>'+it.p+'</em></div>';
  }).join('')+'</div>');
 }
 if(d.B.sobre){
  s.push('<div class="bt-sec"><h2><i>02</i>Sobre</h2><div class="bt-grid">'+d.seg.stats.map(function(st){
   return '<div class="bt-card"><b>'+st.n+'</b><p>'+st.l+'</p></div>';
  }).join('')+'</div></div>');
 }
 if(d.B.galeria){
  s.push('<div class="bt-sec"><h2><i>03</i>Galeria</h2><div class="bt-grid">'+d.seg.cards.map(function(c){
   return '<div class="bt-card" style="padding:0;overflow:hidden"><div class="pv-img" style="height:110px"><b>'+c.e+'</b></div><div style="padding:12px"><b>'+c.t+'</b><p>'+c.d+'</p></div></div>';
  }).join('')+'</div></div>');
 }
 if(d.B.precos){
  s.push('<div class="bt-sec"><h2><i>04</i>Preços</h2>'+d.seg.prices.map(function(it,i){
   return '<div class="bt-row"><i>0'+(i+1)+'</i><div><b>'+it.t+'</b><small>'+it.s+'</small></div><em>'+it.e+'</em></div>';
  }).join('')+'</div>');
 }
 if(d.B.depoimentos){
  s.push('<div class="bt-sec"><h2><i>05</i>Vozes</h2>'+d.seg.quotes.map(function(q){
   return '<div class="bt-q"><p>“'+q.q+'”</p><b>— '+q.by+'</b></div>';
  }).join('')+'</div>');
 }
 if(d.B.agenda){
  s.push('<div class="bt-sec"><div class="bt-band"><h3>'+d.seg.band+'</h3><span class="bt-btn">'+d.seg.cta+'</span></div></div>');
 }
 s.push('<div class="bt-foot"><span>'+d.nm+'</span><span>'+d.seg.foot+'</span><span>'+d.dm+'</span></div>');
 return s.join('');
};

PV.atelie=function(d){
 var s=[];
 s.push('<div class="at-nav"><b>'+d.nm+'</b><span>'+d.seg.kicker+'</span></div>');
 s.push('<div class="at-hero"><h1>'+d.seg.heroA+'<br>'+d.seg.heroB+'</h1><p class="at-sub">'+d.tg+'</p><div class="at-rule"></div><div><span class="at-link">'+d.seg.cta+'</span><span class="at-link">'+d.seg.cta2+'</span></div></div>');
 if(d.B.sobre){
  s.push('<div class="at-sec"><span class="at-eyebrow">sobre</span><h2>'+d.nm+' em números</h2><div class="at-cols">'+d.seg.stats.map(function(st){
   return '<div class="at-col"><b>'+st.n+'</b><span>'+st.l+'</span></div>';
  }).join('')+'</div></div>');
 }
 if(d.B.servicos){
  s.push('<div class="at-sec"><span class="at-eyebrow">'+d.seg.label+'</span><h2>O que fazemos</h2><div class="at-list">'+d.seg.items.map(function(it){
   return '<div class="at-item"><div><b>'+it.t+'</b><small>'+it.s+'</small></div><span class="dots"></span><em>'+it.p+'</em></div>';
  }).join('')+'</div></div>');
 }
 if(d.B.galeria){
  s.push('<div class="at-sec"><span class="at-eyebrow">galeria</span><h2>Por dentro</h2><div class="at-arch pv-img"><b>'+d.ini+'</b><small>'+d.seg.label+'</small></div></div>');
 }
 if(d.B.precos){
  s.push('<div class="at-sec"><span class="at-eyebrow">investimento</span><h2>Valores</h2><div class="at-list">'+d.seg.prices.map(function(it){
   return '<div class="at-item"><div><b>'+it.t+'</b><small>'+it.s+'</small></div><span class="dots"></span><em>'+it.e+'</em></div>';
  }).join('')+'</div></div>');
 }
 if(d.B.depoimentos){
  s.push('<div class="at-sec">'+d.seg.quotes.map(function(q){
   return '<p class="at-q">“'+q.q+'”</p><p class="at-qby">— '+q.by+'</p>';
  }).join('')+'</div>');
 }
 if(d.B.agenda){
  s.push('<div class="at-sec"><span class="at-eyebrow">agenda</span><h2>'+d.seg.band+'</h2><span class="at-link">'+d.seg.cta+'</span></div>');
 }
 s.push('<div class="at-foot">'+d.nm+' · '+d.seg.foot+' · '+d.dm+'</div>');
 return s.join('');
};

PV.doce=function(d){
 var s=[];
 s.push('<div class="dc-nav"><i>'+d.ini+'</i><b>'+d.nm+'</b><button>'+d.seg.cta+'</button></div>');
 s.push('<div class="dc-hero"><div class="dc-blob"></div><span class="dc-sticker">'+d.seg.kicker+'</span><h1>'+d.seg.heroA+'<br>'+d.seg.heroB+'</h1><p class="dc-sub">'+d.tg+'</p><div class="dc-cta"><span class="dc-btn">'+d.seg.cta+'</span><span class="dc-btn alt">'+d.seg.cta2+'</span></div></div>');
 s.push('<svg class="dc-wave" viewBox="0 0 400 26" preserveAspectRatio="none" aria-hidden="true"><path d="M0 20 Q50 0 100 16 T200 14 T300 18 T400 10 V26 H0Z" fill="currentColor"/></svg>');
 if(d.B.servicos){
  s.push('<div class="dc-sec"><h2>O que tem aqui</h2><div class="dc-grid">'+d.seg.cards.map(function(c){
   return '<div class="dc-card"><i>'+c.e+'</i><b>'+c.t+'</b><p>'+c.d+'</p></div>';
  }).join('')+'</div></div>');
 }
 if(d.B.precos){
  s.push('<div class="dc-sec plain"><h2>Cardápio de valores</h2><div class="dc-grid">'+d.seg.prices.map(function(it){
   return '<div class="dc-card"><b>'+it.t+'</b><p>'+it.s+'</p><em>'+it.e+'</em></div>';
  }).join('')+'</div></div>');
 }
 if(d.B.sobre){
  s.push('<div class="dc-sec"><h2>Do jeito da casa</h2><div class="dc-grid">'+d.seg.stats.map(function(st){
   return '<div class="dc-card"><b>'+st.n+'</b><p>'+st.l+'</p></div>';
  }).join('')+'</div></div>');
 }
 if(d.B.galeria){
  s.push('<div class="dc-sec plain"><h2>Um olhar</h2><div class="dc-grid">'+d.seg.cards.map(function(c){
   return '<div class="dc-card" style="padding:0;overflow:hidden"><div class="pv-img" style="height:100px"><b>'+c.e+'</b></div></div>';
  }).join('')+'</div></div>');
 }
 if(d.B.depoimentos){
  s.push('<div class="dc-sec plain">'+d.seg.quotes.map(function(q){
   return '<div class="dc-bubble"><p>“'+q.q+'”</p><b>— '+q.by+'</b></div>';
  }).join('')+'</div>');
 }
 if(d.B.agenda){
  s.push('<div class="dc-band"><h3>'+d.seg.band+'</h3><span class="dc-btn">'+d.seg.cta+'</span></div>');
 }
 s.push('<div class="dc-foot">'+d.nm+' · '+d.seg.foot+' · '+d.dm+'</div>');
 return s.join('');
};

PV.terminal=function(d){
 var s=[];
 s.push('<div class="tm-win"><div class="tm-bar"><i></i><i></i><i></i><span>'+d.dm+'</span></div>');
 s.push('<div class="tm-body"><div class="tm-line">$ whoami → '+d.nm+' <span class="tm-caret"></span></div><h1>'+d.seg.heroA+'<br>'+d.seg.heroB+'</h1><p class="tm-sub">'+d.tg+'</p><span class="tm-btn">'+d.seg.cta+'</span><span class="tm-btn ghost">'+d.seg.cta2+'</span></div>');
 if(d.B.servicos){
  s.push('<div class="tm-sec"><h2>'+d.seg.label+'</h2><table class="tm-table">'+d.seg.items.map(function(it,i){
   return '<tr><td>0'+(i+1)+'</td><td><b>'+it.t+'</b><small>'+it.s+'</small></td><td>'+it.p+'</td></tr>';
  }).join('')+'</table></div>');
 }
 if(d.B.sobre){
  s.push('<div class="tm-sec"><h2>sobre</h2><table class="tm-table">'+d.seg.stats.map(function(st){
   return '<tr><td>&gt;</td><td><b>'+st.n+'</b></td><td>'+st.l+'</td></tr>';
  }).join('')+'</table></div>');
 }
 if(d.B.precos){
  s.push('<div class="tm-sec"><h2>precos</h2><table class="tm-table">'+d.seg.prices.map(function(it,i){
   return '<tr><td>0'+(i+1)+'</td><td><b>'+it.t+'</b><small>'+it.s+'</small></td><td>'+it.e+'</td></tr>';
  }).join('')+'</table></div>');
 }
 if(d.B.galeria){
  s.push('<div class="tm-sec"><h2>galeria</h2><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">'+d.seg.cards.map(function(c){
   return '<div class="pv-img" style="height:90px"><b>'+c.e+'</b></div>';
  }).join('')+'</div></div>');
 }
 if(d.B.depoimentos){
  s.push('<div class="tm-sec"><h2>depoimentos</h2>'+d.seg.quotes.map(function(q){
   return '<div class="tm-q">“'+q.q+'”<b>— '+q.by+'</b></div>';
  }).join('')+'</div>');
 }
 if(d.B.agenda){
  s.push('<div class="tm-band"><b>$ ./'+slug(d.seg.cta)+'</b><br>'+d.seg.band+'</div>');
 }
 s.push('<div class="tm-foot"><span>'+d.nm+'</span><span>'+d.seg.foot+'</span><span>'+d.dm+'</span></div></div>');
 return s.join('');
};

PV.jardim=function(d){
 var s=[];
 s.push('<div class="jd-nav"><span class="jd-leaf"></span><b>'+d.nm+'</b><button>'+d.seg.cta+'</button></div>');
 s.push('<div class="jd-hero"><div><span class="jd-k">'+d.seg.kicker+'</span><h1>'+d.seg.heroA+'<br>'+d.seg.heroB+'</h1><p class="jd-sub">'+d.tg+'</p><button class="jd-btn">'+d.seg.cta+'</button></div><div class="jd-arch pv-img"><b>'+d.ini+'</b><small>'+d.seg.label+'</small></div></div>');
 if(d.B.servicos){
  s.push('<div class="jd-sec tint"><h2>'+cap(d.seg.label)+'</h2>'+d.seg.items.map(function(it){
   return '<div class="jd-row"><span class="jd-thumb"></span><div><b>'+it.t+'</b><small>'+it.s+'</small></div><em>'+it.p+'</em></div>';
  }).join('')+'</div>');
 }
 if(d.B.sobre){
  s.push('<div class="jd-sec"><h2>Sobre</h2>'+d.seg.stats.map(function(st){
   return '<div class="jd-q"><p>'+st.n+'</p><b>'+st.l+'</b></div>';
  }).join('')+'</div>');
 }
 if(d.B.precos){
  s.push('<div class="jd-sec tint"><h2>Valores</h2>'+d.seg.prices.map(function(it){
   return '<div class="jd-row"><span class="jd-thumb"></span><div><b>'+it.t+'</b><small>'+it.s+'</small></div><em>'+it.e+'</em></div>';
  }).join('')+'</div>');
 }
 if(d.B.galeria){
  s.push('<div class="jd-sec"><h2>Galeria</h2><div class="jd-arch pv-img" style="width:100%;aspect-ratio:16/9"><b>'+d.ini+'</b><small>'+d.seg.label+'</small></div></div>');
 }
 if(d.B.depoimentos){
  s.push('<div class="jd-sec tint">'+d.seg.quotes.map(function(q){
   return '<div class="jd-q"><p>“'+q.q+'”</p><b>— '+q.by+'</b></div>';
  }).join('')+'</div>');
 }
 if(d.B.agenda){
  s.push('<div class="jd-band"><h3>'+d.seg.band+'</h3><button class="jd-btn">'+d.seg.cta+'</button></div>');
 }
 s.push('<div class="jd-foot"><span>'+d.nm+'</span><span>'+d.seg.foot+'</span><span>'+d.dm+'</span></div>');
 return s.join('');
};

PV.neon=function(d){
 var s=[];
 s.push('<div class="nn-nav"><span class="nn-dot"></span><b>'+d.nm+'</b><button>'+d.seg.cta+'</button></div>');
 s.push('<div class="nn-hero"><div class="nn-grid"></div><span class="nn-k">'+d.seg.kicker+'</span><h1>'+d.seg.heroA+'<br>'+d.seg.heroB+'</h1><p class="nn-sub">'+d.tg+'</p><div class="nn-cta"><span class="nn-btn">'+d.seg.cta+'</span><span class="nn-btn ghost">'+d.seg.cta2+'</span></div></div>');
 if(d.B.servicos){
  s.push('<div class="nn-sec"><h2>'+cap(d.seg.label)+'</h2><div class="nn-grid3">'+d.seg.cards.map(function(c){
   return '<div class="nn-card"><b>'+c.t+'</b><p>'+c.d+'</p><em>'+c.e+'</em></div>';
  }).join('')+'</div></div>');
 }
 if(d.B.sobre){
  s.push('<div class="nn-sec"><h2>Sobre</h2><div class="nn-grid3">'+d.seg.stats.map(function(st){
   return '<div class="nn-card"><b>'+st.n+'</b><p>'+st.l+'</p></div>';
  }).join('')+'</div></div>');
 }
 if(d.B.precos){
  s.push('<div class="nn-sec"><h2>Planos</h2><div class="nn-grid3">'+d.seg.prices.map(function(it){
   return '<div class="nn-card"><b>'+it.t+'</b><p>'+it.s+'</p><em>'+it.e+'</em></div>';
  }).join('')+'</div></div>');
 }
 if(d.B.galeria){
  s.push('<div class="nn-sec"><h2>Galeria</h2><div class="nn-grid3">'+d.seg.cards.map(function(c){
   return '<div class="pv-img" style="height:100px;border-radius:10px"><b>'+c.e+'</b></div>';
  }).join('')+'</div></div>');
 }
 if(d.B.depoimentos){
  s.push('<div class="nn-sec"><h2>Vozes</h2>'+d.seg.quotes.map(function(q){
   return '<div class="nn-q"><p>“'+q.q+'”</p><b>— '+q.by+'</b></div>';
  }).join('')+'</div>');
 }
 if(d.B.agenda){
  s.push('<div class="nn-band"><h3>'+d.seg.band+'</h3><span class="nn-btn">'+d.seg.cta+'</span></div>');
 }
 s.push('<div class="nn-foot"><span>'+d.nm+'</span><span>'+d.seg.foot+'</span><span>'+d.dm+'</span></div>');
 return s.join('');
};

PV.suico=function(d){
 var s=[];
 s.push('<div class="sw-nav"><b>'+d.nm+'</b><span>'+d.seg.label+'</span><span>'+d.seg.foot+'</span><span>'+d.seg.cta+'</span></div>');
 s.push('<div class="sw-hero"><h1>'+d.seg.heroA+'<br>'+d.seg.heroB+'</h1><div class="sw-meta"><b>'+d.seg.kicker+'</b>'+d.tg+'<br><span class="sw-btn">'+d.seg.cta+'</span><span class="sw-btn ghost">'+d.seg.cta2+'</span></div></div>');
 if(d.B.servicos){
  s.push('<div class="sw-sec"><div class="sw-h"><i>01</i><h2>'+cap(d.seg.label)+'</h2></div><table class="sw-tab">'+d.seg.items.map(function(it,i){
   return '<tr><td>0'+(i+1)+'</td><td><b>'+it.t+'</b><small>'+it.s+'</small></td><td>'+it.p+'</td></tr>';
  }).join('')+'</table></div>');
 }
 if(d.B.sobre){
  s.push('<div class="sw-sec"><div class="sw-h"><i>02</i><h2>Sobre</h2></div>'+d.seg.stats.map(function(st){
   return '<div class="sw-q"><i>'+st.n+'</i><div>'+st.l+'</div></div>';
  }).join('')+'</div>');
 }
 if(d.B.precos){
  s.push('<div class="sw-sec"><div class="sw-h"><i>03</i><h2>Valores</h2></div><table class="sw-tab">'+d.seg.prices.map(function(it,i){
   return '<tr><td>0'+(i+1)+'</td><td><b>'+it.t+'</b><small>'+it.s+'</small></td><td>'+it.e+'</td></tr>';
  }).join('')+'</table></div>');
 }
 if(d.B.galeria){
  s.push('<div class="sw-sec"><div class="sw-h"><i>04</i><h2>Galeria</h2></div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px">'+d.seg.cards.map(function(c){
   return '<div class="pv-img" style="height:90px"><b>'+c.e+'</b></div>';
  }).join('')+'</div></div>');
 }
 if(d.B.depoimentos){
  s.push('<div class="sw-sec"><div class="sw-h"><i>05</i><h2>Vozes</h2></div>'+d.seg.quotes.map(function(q){
   return '<div class="sw-q"><i>“</i><div>'+q.q+'<b>— '+q.by+'</b></div></div>';
  }).join('')+'</div>');
 }
 if(d.B.agenda){
  s.push('<div class="sw-band"><h3>'+d.seg.band+'</h3><span class="sw-btn">'+d.seg.cta+'</span></div>');
 }
 s.push('<div class="sw-foot"><span>'+d.nm+'</span><span>'+d.seg.foot+'</span><span>'+d.dm+'</span></div>');
 return s.join('');
};

PV.feira=function(d){
 var s=[];
 s.push('<div class="fr-top">'+d.seg.kicker+' · '+d.dm+'</div>');
 s.push('<div class="fr-nav"><b>'+d.nm+'</b><button>'+d.seg.cta+'</button></div>');
 s.push('<div class="fr-hero"><div class="fr-burst">'+d.seg.burst+'</div><h1>'+d.seg.heroA+'<br>'+d.seg.heroB+'</h1><p class="fr-sub">'+d.tg+'</p><span class="fr-btn">'+d.seg.cta+'</span></div>');
 if(d.B.servicos){
  s.push('<div class="fr-sec"><h2>'+cap(d.seg.label)+'</h2><div class="fr-tags">'+d.seg.items.map(function(it){
   return '<div class="fr-tag"><i></i><b>'+it.t+'</b><small>'+it.s+'</small><em>'+it.p+'</em></div>';
  }).join('')+'</div></div>');
 }
 if(d.B.sobre){
  s.push('<div class="fr-sec"><h2>A casa</h2><div class="fr-stamp"><b>'+d.seg.kicker+'</b>'+d.seg.band+'</div>'+d.seg.stats.map(function(st){
   return '<div class="fr-line"><span>'+st.l+'</span><span class="lead"></span><em>'+st.n+'</em></div>';
  }).join('')+'</div>');
 }
 if(d.B.precos){
  s.push('<div class="fr-sec"><h2>Tabela do dia</h2>'+d.seg.prices.map(function(it){
   return '<div class="fr-line"><span>'+it.t+' · '+it.s+'</span><span class="lead"></span><em>'+it.e+'</em></div>';
  }).join('')+'</div>');
 }
 if(d.B.galeria){
  s.push('<div class="fr-sec"><h2>Mural</h2><div class="fr-tags">'+d.seg.cards.map(function(c){
   return '<div class="fr-tag"><i></i><b>'+c.t+'</b><small>'+c.d+'</small></div>';
  }).join('')+'</div></div>');
 }
 if(d.B.depoimentos){
  s.push('<div class="fr-sec"><h2>Quem passa aqui</h2>'+d.seg.quotes.map(function(q){
   return '<div class="fr-stamp"><b>'+q.by+'</b>“'+q.q+'”</div>';
  }).join('')+'</div>');
 }
 if(d.B.agenda){
  s.push('<div class="fr-band"><h3>'+d.seg.band+'</h3><span class="fr-btn">'+d.seg.cta+'</span></div>');
 }
 s.push('<div class="fr-foot">'+d.nm+' · '+d.seg.foot+' · '+d.dm+'</div>');
 return s.join('');
};

PV.revista=function(d){
 var s=[];
 s.push('<div class="rv-mast"><b>'+d.nm+'</b><span>'+d.seg.kicker+' · edição '+d.seg.burst+'</span></div>');
 s.push('<div class="rv-hero"><div><h1>'+d.seg.heroA+'<br>'+d.seg.heroB+'</h1><p class="rv-drop">'+d.tg+' '+d.seg.items[0].s+'. '+d.seg.cards[0].d+'</p><span class="rv-btn">'+d.seg.cta+'</span><span class="rv-btn ghost">'+d.seg.cta2+'</span></div><div class="rv-cut pv-img"><div class="rv-tape"></div><b>'+d.ini+'</b><small>'+d.seg.label+'</small></div></div>');
 if(d.B.servicos){
  s.push('<div class="rv-sec"><span class="rv-k">'+d.seg.label+'</span><h2>O que entra na edição</h2><div class="rv-collage">'+d.seg.cards.map(function(c){
   return '<div class="rv-clip"><div class="rv-ph pv-img"><b>'+c.e+'</b></div><b>'+c.t+'</b><small>'+c.d+'</small><em>'+c.e+'</em></div>';
  }).join('')+'</div></div>');
 }
 if(d.B.sobre){
  s.push('<div class="rv-sec"><span class="rv-k">sobre</span><h2>'+d.nm+' em poucas linhas</h2><p class="rv-pull">'+d.seg.band+'</p><p class="rv-by">'+d.seg.stats.map(function(st){return st.n+' '+st.l}).join(' · ')+'</p></div>');
 }
 if(d.B.precos){
  s.push('<div class="rv-sec"><span class="rv-k">valores</span><h2>Tabela da redação</h2><div class="rv-collage">'+d.seg.prices.map(function(it){
   return '<div class="rv-clip"><b>'+it.t+'</b><small>'+it.s+'</small><em>'+it.e+'</em></div>';
  }).join('')+'</div></div>');
 }
 if(d.B.galeria){
  s.push('<div class="rv-sec"><span class="rv-k">galeria</span><h2>Recortes</h2><div class="rv-collage">'+d.seg.cards.map(function(c){
   return '<div class="rv-clip"><div class="rv-ph pv-img"><b>'+c.e+'</b></div><b>'+c.t+'</b><small>'+c.d+'</small></div>';
  }).join('')+'</div></div>');
 }
 if(d.B.depoimentos){
  s.push('<div class="rv-sec">'+d.seg.quotes.map(function(q){
   return '<p class="rv-pull">“'+q.q+'”</p><p class="rv-by">— '+q.by+'</p>';
  }).join('')+'</div>');
 }
 if(d.B.agenda){
  s.push('<div class="rv-band"><h3>'+d.seg.band+'</h3><span class="rv-btn">'+d.seg.cta+'</span></div>');
 }
 s.push('<div class="rv-foot"><span>'+d.nm+'</span><span>'+d.seg.foot+'</span><span>'+d.dm+'</span></div>');
 return s.join('');
};

PV.vidro=function(d){
 var s=[];
 s.push('<div class="vd-nav"><i>'+d.ini+'</i><b>'+d.nm+'</b><button>'+d.seg.cta+'</button></div>');
 s.push('<div class="vd-hero"><span class="vd-k">'+d.seg.kicker+'</span><h1>'+d.seg.heroA+'<br>'+d.seg.heroB+'</h1><p class="vd-sub">'+d.tg+'</p><div class="vd-cta"><span class="vd-btn">'+d.seg.cta+'</span><span class="vd-btn ghost">'+d.seg.cta2+'</span></div><div class="vd-pills">'+d.seg.stats.map(function(st){
   return '<span class="vd-pill"><b>'+st.n+'</b> '+st.l+'</span>';
  }).join('')+'</div></div>');
 if(d.B.servicos){
  s.push('<div class="vd-sec"><h2>'+cap(d.seg.label)+'</h2><div class="vd-grid">'+d.seg.cards.map(function(c){
   return '<div class="vd-card"><i>'+c.e+'</i><b>'+c.t+'</b><p>'+c.d+'</p></div>';
  }).join('')+'</div></div>');
 }
 if(d.B.precos){
  s.push('<div class="vd-sec"><h2>Planos</h2><div class="vd-grid">'+d.seg.prices.map(function(it){
   return '<div class="vd-card"><b>'+it.t+'</b><p>'+it.s+'</p><em>'+it.e+'</em></div>';
  }).join('')+'</div></div>');
 }
 if(d.B.galeria){
  s.push('<div class="vd-sec"><h2>Galeria</h2><div class="vd-grid">'+d.seg.cards.map(function(c){
   return '<div class="pv-img" style="height:100px;border-radius:12px"><b>'+c.e+'</b></div>';
  }).join('')+'</div></div>');
 }
 if(d.B.depoimentos){
  s.push('<div class="vd-sec"><h2>Vozes</h2>'+d.seg.quotes.map(function(q){
   return '<div class="vd-q"><p>“'+q.q+'”</p><b>— '+q.by+'</b></div>';
  }).join('')+'</div>');
 }
 if(d.B.agenda){
  s.push('<div class="vd-band"><h3>'+d.seg.band+'</h3><span class="vd-btn">'+d.seg.cta+'</span></div>');
 }
 s.push('<div class="vd-foot"><span>'+d.nm+'</span><span>'+d.seg.foot+'</span><span>'+d.dm+'</span></div>');
 return s.join('');
};

function pvBody(st,stt,opts){
 var d=segData(stt);
 var grain=stt.grain!==false?'<div class="pv-grain"></div>':'';
 return grain+'<div class="mini-in">'+(PV[st.id]||PV.bruto)(d)+'</div>';
}
function buildPV(st,stt,opts){
 var o=pvVars(st,stt,opts);
 return '<div class="pv st-'+st.id+'" style="'+varsStr(o)+'">'+pvBody(st,stt,opts)+'</div>';
}

/* ---------- pricing / ficha / brief ---------- */
function compute(){
 var st=getStyle(state.style),sg=getSeg(state.seg);
 var rows=[];
 rows.push({k:'estilo '+st.name.toLowerCase(),v:BRL0.format(st.price)});
 rows.push({k:'ramo '+sg.label,v:sg.add?BRL0.format(sg.add):'incluído'});
 var blocksTotal=0,blocksDays=0;
 BLOCKS.forEach(function(b){
  if(b.id==='hero')return;
  if(state.blocks[b.id]){
   blocksTotal+=b.price;blocksDays+=b.days;
   rows.push({k:b.name.toLowerCase(),v:'+ '+BRL0.format(b.price)});
  }
 });
 var integTotal=state.integ*90;
 if(state.integ>0)rows.push({k:state.integ+' integraç'+(state.integ>1?'ões':'ão'),v:'+ '+BRL0.format(integTotal)});
 if(state.copy)rows.push({k:'textos escritos por nós',v:'+ '+BRL0.format(190)});
 if(state.train)rows.push({k:'aula gravada de uso',v:'+ '+BRL0.format(140)});
 var total=st.price+sg.add+blocksTotal+integTotal+(state.copy?190:0)+(state.train?140:0);
 total=Math.max(450,Math.min(4120,Math.round(total/10)*10));
 var days=Math.max(4,Math.min(43,Math.round(st.days+sg.days+blocksDays+state.integ*1.5+(state.copy?2:0)+(state.train?1:0))));
 return {st:st,sg:sg,rows:rows,total:total,days:days,parcel:total/12};
}
function buildBrief(){
 var c=compute();
 var activeBlocks=BLOCKS.filter(function(b){return state.blocks[b.id]}).map(function(b){return b.name});
 var extras=[state.integ+' integração'+(state.integ>1?'ões':''),state.copy?'textos escritos':'sem textos',state.train?'aula gravada':'sem aula'];
 var name=(state.name||'').trim()||c.sg.business;
 var tag=(state.tag||'').trim()||c.sg.tagline;
 var dm=(state.domain||'').trim()||(slug(name)+'.com.br');
 return [
  'TRAMA · MOLDES — brief de adaptação',
  'protocolo: '+PROTO,
  'estilo: '+c.st.name+' ('+c.st.moodLabel+') · tema: '+(state.theme==='dark'?'escuro':'claro'),
  'ramo: '+c.sg.name,
  'negócio: '+name,
  'frase: '+tag,
  'domínio: '+dm,
  'cores: principal '+state.p.toUpperCase()+' · apoio '+state.s.toUpperCase(),
  'expressão: '+state.exp+'% · respiro: '+state.den+'% · tipo: '+state.ts+'% · textura: '+(state.grain?'sim':'não'),
  'blocos: '+activeBlocks.join(', '),
  'extras: '+extras.join(' · '),
  'investimento estimado: '+BRL0.format(c.total)+' (ou 12x de '+BRL2.format(c.parcel)+')',
  'prazo estimado: '+c.days+' dias'
 ].join('\n');
}
function briefMessage(){
 var c=compute();
 return 'Oi! Quero uma adaptação da TRAMA.\n\n'+buildBrief()+'\n\nPode me chamar pra conversar?';
}

/* ---------- elements ---------- */
var catGrid=$('#catGrid'),qInput=$('#qInput'),filterRow=$('#filterRow'),sortSel=$('#sortSel'),resCount=$('#resCount');
var pvFrame=$('#pvFrame'),pvRoot=$('#pvRoot'),urlBar=$('#urlBar'),runwayBtn=$('#runwayBtn'),runDots=$('#runDots');
var stageStyle=$('#stageStyle'),stageDev=$('#stageDev');
var fProto=$('#fProto'),fRows=$('#fRows'),fTotal=$('#fTotal'),fParcel=$('#fParcel'),fDays=$('#fDays');
var saveName=$('#saveName'),saveBtn=$('#saveBtn'),svList=$('#svList');
var styleMood=$('#styleMood'),styleGrid=$('#styleGrid'),styleHint=$('#styleHint'),segSel=$('#segSel');
var nameIn=$('#nameIn'),tagIn=$('#tagIn'),domainIn=$('#domainIn');
var colP=$('#colP'),colPv=$('#colPv'),colS=$('#colS'),colSv=$('#colSv'),swatches=$('#swatches');
var expIn=$('#expIn'),expOut=$('#expOut'),denIn=$('#denIn'),denOut=$('#denOut'),tsIn=$('#tsIn'),tsOut=$('#tsOut'),grainIn=$('#grainIn');
var blockList=$('#blockList'),intIn=$('#intIn'),intOut=$('#intOut'),copyIn=$('#copyIn'),trainIn=$('#trainIn');
var undoBtn=$('#undoBtn'),resetBtn=$('#resetBtn'),randBtn=$('#randBtn'),copyBrief=$('#copyBrief'),dlJson=$('#dlJson'),requestBtn=$('#requestBtn');
var provaRow=$('#provaRow'),briefBox=$('#briefBox'),briefCopy2=$('#briefCopy2'),briefZap=$('#briefZap');
var infoModal=$('#infoModal'),infoBody=$('#infoBody'),reqModal=$('#reqModal'),reqForm=$('#reqForm'),rName=$('#rName'),rContact=$('#rContact'),rBrief=$('#rBrief'),reqSubmit=$('#reqSubmit'),reqOk=$('#reqOk'),okLine=$('#okLine'),okZap=$('#okZap'),okAgain=$('#okAgain');

/* ---------- catalog ---------- */
var MOODS=[{id:'todos',label:'Todos'},{id:'ousado',label:'Ousado'},{id:'sobrio',label:'Sóbrio'},{id:'playful',label:'Playful'},{id:'tecnico',label:'Técnico'},{id:'popular',label:'Popular'}];
var catFilter={q:'',mood:'todos',sort:'rel'};
function catStateFor(st){
 var ov=CATALOG_BIZ[st.id]||{};
 return {style:st.id,seg:ov.seg||STYLE_SEG[st.id],name:ov.name||'',tag:ov.tag||'',domain:'',p:st.p,s:st.s,theme:st.theme,exp:50,den:100,ts:100,grain:true,blocks:clone(DEFAULT_BLOCKS),integ:0,copy:false,train:false};
}
function catBase(st){var s=catStateFor(st);return st.price+getSeg(s.seg).add}
function catDays(st){var s=catStateFor(st);return st.days+getSeg(s.seg).days}
function renderFilters(){
 if(!filterRow)return;
 filterRow.innerHTML=MOODS.map(function(m){
  return '<button class="fchip'+(catFilter.mood===m.id?' on':'')+'" type="button" data-mood="'+m.id+'">'+m.label+'</button>';
 }).join('');
}
function renderCatalog(){
 if(!catGrid)return;
 var q=catFilter.q.trim().toLowerCase();
 var list=STYLES.filter(function(st){
  var seg=getSeg((CATALOG_BIZ[st.id]&&CATALOG_BIZ[st.id].seg)||STYLE_SEG[st.id]);
  if(catFilter.mood!=='todos'&&st.mood!==catFilter.mood)return false;
  if(!q)return true;
  var hay=[st.name,st.desc,st.long,st.fit,st.moodLabel,st.tags.join(' '),seg.name,seg.business,seg.label,seg.tagline].join(' ').toLowerCase();
  return hay.indexOf(q)>-1;
 });
 var idx={};STYLES.forEach(function(s,i){idx[s.id]=i});
 list.sort(function(a,b){
  if(catFilter.sort==='pop')return b.pop-a.pop;
  if(catFilter.sort==='price')return catBase(a)-catBase(b);
  if(catFilter.sort==='days')return catDays(a)-catDays(b);
  return idx[a.id]-idx[b.id];
 });
 if(!list.length){
  catGrid.innerHTML='<div class="empty"><b>Nenhum molde com esse filtro</b><p>Tenta outra palavra ou volta pra biblioteca inteira.</p><button class="btn sm" type="button" id="clearFilters">Limpar filtros<svg class="ic"><use href="#i-arrow"/></svg></button></div>';
 }else{
  catGrid.innerHTML=list.map(function(st){
   var cs=catStateFor(st),seg=getSeg(cs.seg);
   var price=catBase(st),days=catDays(st);
   return '<article class="mcard'+(st.id===state.style?' active':'')+'" data-style="'+st.id+'" style="--ca:'+st.p+'">'+
    '<div class="mini"><span class="mini-badge">'+esc(seg.business)+' · '+esc(seg.name)+'</span>'+buildPV(st,cs)+'</div>'+
    '<div class="mc-body">'+
     '<div class="mc-top"><h3>'+st.name+'</h3><span class="mc-num">'+st.num+' / 10</span></div>'+
     '<div class="mc-seg">vista em: '+esc(seg.business)+' · '+esc(seg.label)+'</div>'+
     '<p class="mc-desc">'+st.desc+'</p>'+
     '<div class="mc-tags"><i>'+st.moodLabel+'</i>'+st.tags.map(function(t){return '<i>'+t+'</i>'}).join('')+'</div>'+
     '<div class="mc-foot"><span class="mc-price"><small>a partir de</small>'+BRL0.format(price)+'</span><span class="mc-days">'+days+' dias</span></div>'+
     '<div class="mc-actions"><button class="btn dark sm" type="button" data-info="'+st.id+'">Ficha</button><button class="btn sm" type="button" data-try="'+st.id+'">Testar no lab<svg class="ic"><use href="#i-arrow"/></svg></button></div>'+
    '</div></article>';
  }).join('');
 }
 if(resCount)resCount.innerHTML='mostrando <b>'+list.length+'</b> de '+STYLES.length+' estilos';
}
function updateCatalogActive(){
 $$('#catGrid .mcard').forEach(function(c){c.classList.toggle('active',c.getAttribute('data-style')===state.style)});
}

/* ---------- lab rendering ---------- */
var DEV={desk:{w:'100%',label:'desktop · 100%'},tab:{w:'720px',label:'tablet · 720px'},mob:{w:'390px',label:'celular · 390px'}};
var currentDev='desk';
function renderFicha(){
 var c=compute();
 if(fProto)fProto.textContent='Nº '+PROTO;
 if(fRows){
  var html=c.rows.map(function(r){return '<div class="frow"><span>'+esc(r.k)+'</span><span>'+esc(r.v)+'</span></div>'}).join('');
  html+='<div class="frow inc"><span>responsivo + SEO + WhatsApp</span><span>incluso</span></div>';
  html+='<div class="frow inc"><span>código no seu nome</span><span>incluso</span></div>';
  html+='<div class="frow inc"><span>7 dias de garantia</span><span>incluso</span></div>';
  fRows.innerHTML=html;
 }
 if(fTotal)fTotal.textContent=BRL0.format(c.total);
 if(fParcel)fParcel.textContent='12x '+BRL2.format(c.parcel);
 if(fDays)fDays.textContent='pronto em '+c.days+' dias';
}
function renderBrief(){
 var b=buildBrief();
 if(briefBox)briefBox.textContent=b;
 if(briefZap)briefZap.href=WPP+'?text='+encodeURIComponent(briefMessage());
}
function renderProva(){
 if(!provaRow)return;
 var trio=['bruto','atelie','terminal'];
 provaRow.innerHTML=trio.map(function(id){
  var st=getStyle(id);
  return '<div class="prova-item"><div class="mini">'+buildPV(st,state,{theme:st.theme,p:st.p,s:st.s})+'</div>'+
   '<div class="prova-cap"><b>'+st.name+'</b><span>'+esc(getSeg(state.seg).name)+'</span></div></div>';
 }).join('');
}
function updateUrl(){
 if(!urlBar)return;
 var dm=(state.domain||'').trim().replace(/^https?:\/\//,'')||(slug((state.name||'').trim()||getSeg(state.seg).business)+'.com.br');
 urlBar.textContent='https://'+dm;
}
function updateRunDots(){
 if(!runDots)return;
 runDots.innerHTML=STYLES.map(function(st){return '<i class="'+(st.id===state.style?'on':'')+'"></i>'}).join('');
}
function renderLab(){
 var st=getStyle(state.style);
 var o=pvVars(st,state);
 if(pvRoot){
  pvRoot.className='pv st-'+st.id;
  pvRoot.setAttribute('style',varsStr(o));
  pvRoot.innerHTML=pvBody(st,state);
 }
 applyVars(pvFrame,o);
 if(stageStyle)stageStyle.textContent=st.name;
 updateUrl();renderFicha();renderBrief();renderProva();updateCatalogActive();updateRunDots();
}
function setVal(el,v){if(el&&el.value!==String(v))el.value=v}
function setRange(el,out,v,suffix){
 if(!el)return;
 el.value=v;
 if(out)out.textContent=v+(suffix||'');
 var min=+el.min,max=+el.max;
 var pct=max>min?((v-min)/(max-min))*100:0;
 el.style.setProperty('--val',pct+'%');
}
function renderSwatches(st){
 if(!swatches)return;
 swatches.innerHTML=st.sw.map(function(pair){
  return '<button type="button" data-p="'+pair[0]+'" data-s="'+pair[1]+'" style="background:linear-gradient(135deg,'+pair[0]+','+pair[1]+')" aria-label="Paleta '+pair[0]+' e '+pair[1]+'"></button>';
 }).join('');
}
function syncControls(){
 var st=getStyle(state.style);
 $$('#styleGrid .sbtn').forEach(function(b){b.classList.toggle('on',b.getAttribute('data-style')===state.style)});
 if(styleMood)styleMood.textContent=st.moodLabel;
 if(styleHint)styleHint.textContent=st.long;
 renderSwatches(st);
 if(segSel)segSel.value=state.seg;
 setVal(nameIn,state.name);setVal(tagIn,state.tag);setVal(domainIn,state.domain);
 setVal(colP,state.p);setVal(colS,state.s);
 if(colPv)colPv.textContent=state.p.toUpperCase();
 if(colSv)colSv.textContent=state.s.toUpperCase();
 var th=document.getElementById(state.theme==='dark'?'th1':'th0');if(th)th.checked=true;
 setRange(expIn,expOut,state.exp,'%');
 setRange(denIn,denOut,state.den,'%');
 setRange(tsIn,tsOut,state.ts,'%');
 if(grainIn)grainIn.checked=!!state.grain;
 if(copyIn)copyIn.checked=!!state.copy;
 if(trainIn)trainIn.checked=!!state.train;
 if(intIn){intIn.value=state.integ;setRange(intIn,intOut,state.integ,'');}
 $$('#blockList input[data-block]').forEach(function(cb){cb.checked=!!state.blocks[cb.getAttribute('data-block')]});
}
function syncAll(){
 syncControls();
 renderLab();
 renderSaved();
 saveState();
}

/* ---------- runway ---------- */
var runwayOn=false,runwayTimer=null,runwayIdx=0;
function setRunway(on){
 runwayOn=!!on;
 if(runwayBtn){
  runwayBtn.classList.toggle('on',runwayOn);
  runwayBtn.setAttribute('aria-pressed',String(runwayOn));
  runwayBtn.innerHTML='<svg class="ic"><use href="#'+(runwayOn?'i-pause':'i-play')+'"/></svg>'+(runwayOn?'Pausar':'Desfile');
 }
 if(runwayTimer){clearInterval(runwayTimer);runwayTimer=null}
 if(runwayOn){
  runwayIdx=Math.max(0,STYLES.findIndex(function(s){return s.id===state.style}));
  updateRunDots();
  runwayTimer=setInterval(function(){
   runwayIdx=(runwayIdx+1)%STYLES.length;
   var st=STYLES[runwayIdx];
   state.style=st.id;state.p=st.p;state.s=st.s;state.theme=st.theme;state.exp=50;
   saveState();syncControls();renderLab();
  },2200);
 }else updateRunDots();
}

/* ---------- saved versions ---------- */
function getSaved(){
 try{var a=JSON.parse(localStorage.getItem(SAVED_KEY)||'[]');return Array.isArray(a)?a:[]}catch(e){return []}
}
function setSaved(a){try{localStorage.setItem(SAVED_KEY,JSON.stringify(a))}catch(e){}}
function renderSaved(){
 if(!svList)return;
 var list=getSaved();
 if(!list.length){svList.innerHTML='<span class="sv-empty">nenhuma versão salva ainda — monte e salve a sua.</span>';return}
 svList.innerHTML=list.map(function(item,i){
  var s=normalizeState(item.state);
  var st=getStyle(s.style),sg=getSeg(s.seg);
  return '<div class="sv"><button class="load" type="button" data-load="'+i+'">'+esc(item.name||'versão '+(i+1))+' · '+st.name+' / '+sg.name+'</button><button class="del" type="button" data-del="'+i+'" aria-label="Excluir versão"><svg class="ic"><use href="#i-x"/></svg></button></div>';
 }).join('');
}

/* ---------- modals ---------- */
var lastFocus=null;
function openModal(m){
 if(!m)return;
 lastFocus=document.activeElement;
 m.classList.add('open');
 requestAnimationFrame(function(){requestAnimationFrame(function(){m.classList.add('in')})});
 document.body.classList.add('lock');
 var f=m.querySelector('input,textarea,button');
 if(f)setTimeout(function(){try{f.focus({preventScroll:true})}catch(e){}},140);
}
function closeModal(m){
 if(!m)return;
 m.classList.remove('in');
 document.body.classList.remove('lock');
 setTimeout(function(){if(!m.classList.contains('in'))m.classList.remove('open')},330);
 if(lastFocus&&lastFocus.focus)try{lastFocus.focus({preventScroll:true})}catch(e){}
}
function openInfo(id){
 var st=getStyle(id),cs=catStateFor(st),seg=getSeg(cs.seg);
 if(!infoBody||!infoModal)return;
 infoBody.innerHTML=
  '<p class="m-kicker"><svg class="on-paper" aria-hidden="true"><use href="#brandMark"/></svg>Ficha do molde · '+st.num+' / 10</p>'+
  '<h3>'+st.name+'</h3>'+
  '<p>'+st.desc+'</p>'+
  '<div class="m-chips"><span class="chip hot">'+st.moodLabel+'</span>'+st.tags.map(function(t){return '<span class="chip">'+t+'</span>'}).join('')+'</div>'+
  '<div class="m-preview">'+buildPV(st,cs)+'</div>'+
  '<h4>Personalidade</h4><p>'+st.long+'</p>'+
  '<h4>Combina com</h4><p>'+st.fit+'</p>'+
  '<h4>O que já vem em qualquer estilo</h4><ul class="m-list">'+
   ['Layout responsivo','Formulário que chega no seu e-mail','Botão de WhatsApp','Velocidade otimizada + SEO básico','Analytics e publicação no seu domínio'].map(function(x){return '<li><svg class="ic"><use href="#i-spark"/></svg>'+x+'</li>'}).join('')+
  '</ul>'+
  '<div class="m-chips"><span class="chip">a partir de '+BRL0.format(st.price+seg.add)+'</span><span class="chip">'+(st.days+seg.days)+' a '+(st.days+seg.days+12)+' dias</span><span class="chip">vista em '+esc(seg.business)+'</span></div>'+
  '<button class="btn wide" type="button" data-use-style="'+st.id+'">Testar no laboratório<svg class="ic"><use href="#i-arrow"/></svg></button>';
 openModal(infoModal);
}
function openRequest(){
 if(!reqModal)return;
 if(reqOk)reqOk.classList.remove('show');
 if(reqForm)reqForm.style.display='';
 if(rBrief)rBrief.value=buildBrief();
 $$('.field.bad',reqForm).forEach(function(f){f.classList.remove('bad')});
 openModal(reqModal);
}
function validContact(v){
 v=(v||'').trim();
 if(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v))return true;
 var digits=v.replace(/\D/g,'');
 return digits.length>=10&&digits.length<=13;
}
function setFieldBad(name,bad){
 var f=reqForm?reqForm.querySelector('[data-f="'+name+'"]'):null;
 if(f)f.classList.toggle('bad',bad);
}

/* ---------- copy / download ---------- */
function fallbackCopy(txt,msg){
 var ta=document.createElement('textarea');ta.value=txt;ta.setAttribute('readonly','');ta.style.position='fixed';ta.style.top='-1000px';ta.style.opacity='0';
 document.body.appendChild(ta);ta.select();
 try{document.execCommand('copy');toast(msg)}catch(e){toast('Não deu pra copiar — selecione o texto','err')}
 document.body.removeChild(ta);
}
function copyText(txt,msg){
 if(navigator.clipboard&&navigator.clipboard.writeText){
  navigator.clipboard.writeText(txt).then(function(){toast(msg)},function(){fallbackCopy(txt,msg)});
 }else fallbackCopy(txt,msg);
}
function downloadJson(){
 var c=compute();
 var payload={
  app:'trama-moldes',version:2,protocol:PROTO,generatedAt:new Date().toISOString(),
  brief:buildBrief(),
  estimate:{total:c.total,parcel12:c.parcel,days:c.days,currency:'BRL'},
  style:{id:c.st.id,name:c.st.name},segment:{id:c.sg.id,name:c.sg.name},
  state:state
 };
 var blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json'});
 var a=document.createElement('a');
 a.href=URL.createObjectURL(blob);
 a.download='trama-molde-'+state.style+'-'+state.seg+'.json';
 document.body.appendChild(a);a.click();
 setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},500);
 toast('Arquivo .json baixado');
}

/* ---------- build controls ---------- */
function buildControls(){
 if(segSel){
  segSel.innerHTML=SEGS.map(function(sg){return '<option value="'+sg.id+'">'+sg.name+' · '+sg.label+'</option>'}).join('');
 }
 if(styleGrid){
  styleGrid.innerHTML=STYLES.map(function(st){
   return '<button class="sbtn" type="button" data-style="'+st.id+'" style="--c1:'+st.p+';--c2:'+st.s+'"><i></i><b>'+st.name+'</b><span>'+st.moodLabel+' · '+BRL0.format(st.price)+'</span></button>';
  }).join('');
 }
 if(blockList){
  blockList.innerHTML=BLOCKS.map(function(b){
   return '<label class="tgl'+(b.locked?' off':'')+'"><input type="checkbox" data-block="'+b.id+'"'+(state.blocks[b.id]?' checked':'')+(b.locked?' disabled':'')+'><span class="tgl-box"></span><span class="tgl-txt">'+b.name+'<small>'+(b.locked?'sempre incluso':(b.price?'+ '+BRL0.format(b.price)+' · +'+b.days+' dia'+(b.days>1?'s':''):'incluído'))+'</small></span></label>';
  }).join('');
 }
 renderFilters();
}

/* ---------- style application ---------- */
function applyStyle(id,opts){
 var st=getStyle(id);
 state.style=st.id;
 state.p=st.p;state.s=st.s;state.theme=st.theme;state.exp=50;
 syncAll();
 if(!opts||!opts.silent)toast('Estilo '+st.name+' carregado no laboratório');
}

/* ---------- events ---------- */
function bindEvents(){
 /* catalog */
 if(catGrid)catGrid.addEventListener('click',function(e){
  var info=e.target.closest('[data-info]');
  var tryBtn=e.target.closest('[data-try]');
  var clear=e.target.closest('#clearFilters');
  if(info){openInfo(info.getAttribute('data-info'));return}
  if(tryBtn){
   var id=tryBtn.getAttribute('data-try');
   snapshot();if(runwayOn)setRunway(false);applyStyle(id);
   var lab=document.getElementById('lab');if(lab)lab.scrollIntoView({behavior:reduced?'auto':'smooth',block:'start'});
   return;
  }
  if(clear){catFilter={q:'',mood:'todos',sort:'rel'};if(qInput)qInput.value='';if(sortSel)sortSel.value='rel';renderFilters();renderCatalog()}
 });
 if(qInput)qInput.addEventListener('input',function(){catFilter.q=qInput.value;renderCatalog()});
 if(sortSel)sortSel.addEventListener('change',function(){catFilter.sort=sortSel.value;renderCatalog()});
 if(filterRow)filterRow.addEventListener('click',function(e){
  var b=e.target.closest('[data-mood]');if(!b)return;
  catFilter.mood=b.getAttribute('data-mood');renderFilters();renderCatalog();
 });

 /* style grid */
 if(styleGrid)styleGrid.addEventListener('click',function(e){
  var b=e.target.closest('[data-style]');if(!b)return;
  snapshot();if(runwayOn)setRunway(false);applyStyle(b.getAttribute('data-style'));
 });

 /* content inputs */
 if(segSel)segSel.addEventListener('change',function(){snapshot();state.seg=segSel.value;saveState();renderLab()});
 if(nameIn)nameIn.addEventListener('input',function(){state.name=nameIn.value;saveState();renderLab()});
 if(tagIn)tagIn.addEventListener('input',function(){state.tag=tagIn.value;saveState();renderLab()});
 if(domainIn)domainIn.addEventListener('input',function(){state.domain=domainIn.value;saveState();renderLab()});

 /* colors */
 if(colP)colP.addEventListener('input',function(){snapshot();state.p=colP.value;if(colPv)colPv.textContent=state.p.toUpperCase();saveState();renderLab()});
 if(colS)colS.addEventListener('input',function(){snapshot();state.s=colS.value;if(colSv)colSv.textContent=state.s.toUpperCase();saveState();renderLab()});
 if(swatches)swatches.addEventListener('click',function(e){
  var b=e.target.closest('[data-p]');if(!b)return;
  snapshot();state.p=b.getAttribute('data-p');state.s=b.getAttribute('data-s');
  saveState();syncControls();renderLab();
 });

 /* theme */
 $$('input[name="theme"]').forEach(function(r){
  r.addEventListener('change',function(){if(!r.checked)return;snapshot();state.theme=r.value;saveState();renderLab()});
 });

 /* sliders */
 function bindRange(el,key,out,suffix){
  if(!el)return;
  el.addEventListener('input',function(){
   snapshot();state[key]=+el.value;
   if(out)out.textContent=el.value+(suffix||'');
   var min=+el.min,max=+el.max;
   el.style.setProperty('--val',(((state[key]-min)/(max-min))*100)+'%');
   saveState();renderLab();
  });
 }
 bindRange(expIn,'exp',expOut,'%');
 bindRange(denIn,'den',denOut,'%');
 bindRange(tsIn,'ts',tsOut,'%');
 if(intIn)intIn.addEventListener('input',function(){
  snapshot();state.integ=+intIn.value;
  if(intOut)intOut.textContent=state.integ;
  intIn.style.setProperty('--val',(state.integ/6*100)+'%');
  saveState();renderLab();
 });

 /* toggles */
 if(grainIn)grainIn.addEventListener('change',function(){snapshot();state.grain=grainIn.checked;saveState();renderLab()});
 if(copyIn)copyIn.addEventListener('change',function(){snapshot();state.copy=copyIn.checked;saveState();renderLab()});
 if(trainIn)trainIn.addEventListener('change',function(){snapshot();state.train=trainIn.checked;saveState();renderLab()});
 if(blockList)blockList.addEventListener('change',function(e){
  var cb=e.target.closest('input[data-block]');if(!cb)return;
  snapshot();state.blocks[cb.getAttribute('data-block')]=cb.checked;saveState();renderLab();
 });

 /* aux actions */
 if(undoBtn)undoBtn.addEventListener('click',function(){
  if(!history.length){toast('Nada pra desfazer ainda','warn');return}
  var prev=history.pop();
  try{state=normalizeState(JSON.parse(prev))}catch(e){}
  syncAll();toast('Última alteração desfeita');
 });
 if(resetBtn)resetBtn.addEventListener('click',function(){
  snapshot();if(runwayOn)setRunway(false);
  state=styleDefaults('bruto');syncAll();toast('Voltou ao padrão da casa');
 });
 if(randBtn)randBtn.addEventListener('click',function(){
  snapshot();if(runwayOn)setRunway(false);
  var st=STYLES[Math.floor(Math.random()*STYLES.length)];
  var sg=SEGS[Math.floor(Math.random()*SEGS.length)];
  var pair=st.sw[Math.floor(Math.random()*st.sw.length)];
  var blocks={};BLOCKS.forEach(function(b){blocks[b.id]=b.locked?true:Math.random()>.42});
  state=normalizeState({
   style:st.id,seg:sg.id,name:'',tag:'',domain:'',p:pair[0],s:pair[1],theme:Math.random()>.5?'dark':st.theme,
   exp:Math.round((Math.random()*70+15)/5)*5,den:Math.round((Math.random()*50+85)/5)*5,ts:Math.round((Math.random()*30+90)/5)*5,
   grain:Math.random()>.2,blocks:blocks,integ:Math.floor(Math.random()*4),copy:Math.random()>.4,train:Math.random()>.5
  });
  syncAll();toast('Sorteado: '+st.name+' · '+sg.name);
 });
 if(copyBrief)copyBrief.addEventListener('click',function(){copyText(buildBrief(),'Brief copiado')});
 if(briefCopy2)briefCopy2.addEventListener('click',function(){copyText(buildBrief(),'Brief copiado')});
 if(dlJson)dlJson.addEventListener('click',downloadJson);

 /* saved versions */
 if(saveBtn)saveBtn.addEventListener('click',function(){
  var list=getSaved();
  var st=getStyle(state.style),sg=getSeg(state.seg);
  var nm=(saveName&&saveName.value.trim())||(st.name+' · '+sg.name);
  list.unshift({name:nm,state:clone(state),at:Date.now()});
  if(list.length>12)list.length=12;
  setSaved(list);if(saveName)saveName.value='';
  renderSaved();toast('Versão "'+nm+'" salva');
 });
 if(svList)svList.addEventListener('click',function(e){
  var load=e.target.closest('[data-load]');
  var del=e.target.closest('[data-del]');
  var list=getSaved();
  if(load){
   var item=list[+load.getAttribute('data-load')];if(!item)return;
   snapshot();if(runwayOn)setRunway(false);
   state=normalizeState(item.state);syncAll();toast('Versão carregada');
   return;
  }
  if(del){
   var i=+del.getAttribute('data-del');
   if(!list[i])return;
   list.splice(i,1);setSaved(list);renderSaved();toast('Versão excluída');
  }
 });

 /* device + runway */
 $$('.devseg button').forEach(function(b){
  b.addEventListener('click',function(){
   var k=b.getAttribute('data-dev');if(!DEV[k])return;
   currentDev=k;
   if(pvFrame)pvFrame.style.maxWidth=DEV[k].w;
   if(stageDev)stageDev.textContent=DEV[k].label;
   $$('.devseg button').forEach(function(x){var on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-pressed',String(on))});
  });
 });
 if(runwayBtn)runwayBtn.addEventListener('click',function(){setRunway(!runwayOn)});

 /* request modal + global modal controls */
 $$('[data-open-request]').forEach(function(b){b.addEventListener('click',openRequest)});
 if(requestBtn)requestBtn.addEventListener('click',openRequest);
 $$('[data-close]').forEach(function(b){
  b.addEventListener('click',function(){var m=b.closest('.modal');if(m)closeModal(m)});
 });
 document.addEventListener('click',function(e){
  var use=e.target.closest('[data-use-style]');
  if(use){
   var id=use.getAttribute('data-use-style');
   closeModal(infoModal);
   snapshot();if(runwayOn)setRunway(false);applyStyle(id);
   setTimeout(function(){var lab=document.getElementById('lab');if(lab)lab.scrollIntoView({behavior:reduced?'auto':'smooth',block:'start'})},80);
  }
 });
 document.addEventListener('keydown',function(e){
  if(e.key==='Escape'){
   $$('.modal.open').forEach(function(m){closeModal(m)});
   if(menuOpen)setMenu(false);
  }
 });
 if(reqForm)reqForm.addEventListener('submit',function(e){
  e.preventDefault();
  var nm=(rName&&rName.value||'').trim();
  var ct=(rContact&&rContact.value||'').trim();
  var badName=nm.length<2,badContact=!validContact(ct);
  setFieldBad('name',badName);setFieldBad('contact',badContact);
  if(badName||badContact){
   var first=reqForm.querySelector('.field.bad input');if(first)first.focus();
   toast('Confere os campos obrigatórios','warn');return;
  }
  var c=compute();
  var msg=briefMessage()+'\n\nnome: '+nm+'\ncontato: '+ct;
  if(reqSubmit){reqSubmit.disabled=true;reqSubmit.innerHTML='Enviando…'}
  setTimeout(function(){
   if(reqSubmit){reqSubmit.disabled=false;reqSubmit.innerHTML='Enviar pedido<svg class="ic"><use href="#i-arrow"/></svg>'}
   if(reqForm)reqForm.style.display='none';
   if(okLine)okLine.textContent='protocolo '+PROTO+'\n'+c.st.name+' · '+c.sg.name+' · '+BRL0.format(c.total)+' · '+c.days+' dias\nretorno em: '+ct;
   if(okZap)okZap.href=WPP+'?text='+encodeURIComponent(msg);
   if(reqOk)reqOk.classList.add('show');
   var panel=reqModal?reqModal.querySelector('.modal-panel'):null;if(panel)panel.scrollTop=0;
   toast('Pedido protocolado · '+PROTO);
  },420);
 });
 if(okAgain)okAgain.addEventListener('click',function(){
  if(reqForm){reqForm.reset();reqForm.style.display='';$$('.field.bad',reqForm).forEach(function(f){f.classList.remove('bad')})}
  if(reqOk)reqOk.classList.remove('show');
  if(rBrief)rBrief.value=buildBrief();
  if(rName)rName.focus();
 });
 $$('[data-f] input',reqForm||document).forEach(function(inp){
  inp.addEventListener('input',function(){var f=inp.closest('.field');if(f)f.classList.remove('bad')});
 });

 /* footer mood jumps */
 $$('[data-jump]').forEach(function(a){
  a.addEventListener('click',function(){
   var mood=a.getAttribute('data-jump');
   catFilter.mood=MOODS.some(function(m){return m.id===mood})?mood:'todos';
   catFilter.q='';if(qInput)qInput.value='';
   renderFilters();renderCatalog();
  });
 });

 /* FAQ */
 $$('#faqList .faq-item').forEach(function(item){
  var q=item.querySelector('.faq-q');if(!q)return;
  q.addEventListener('click',function(){
   var open=item.classList.contains('open');
   $$('#faqList .faq-item').forEach(function(it){it.classList.remove('open');var b=it.querySelector('.faq-q');if(b)b.setAttribute('aria-expanded','false')});
   if(!open){item.classList.add('open');q.setAttribute('aria-expanded','true')}
  });
 });
}

/* ---------- header / scroll / clock / reveal ---------- */
var menuOpen=false;
function setMenu(open){
 menuOpen=!!open;
 var burger=$('#burgerBtn'),mmenu=$('#mobileMenu');
 if(burger){burger.classList.toggle('x',menuOpen);burger.setAttribute('aria-expanded',String(menuOpen));burger.setAttribute('aria-label',menuOpen?'Fechar menu':'Abrir menu')}
 if(mmenu){mmenu.classList.toggle('open',menuOpen);mmenu.setAttribute('aria-hidden',String(!menuOpen))}
 document.body.classList.toggle('lock',menuOpen);
}
function initChrome(){
 var header=$('#siteHeader'),tapeFill=$('#tapeFill'),tapePct=$('#tapePct'),toTop=$('#toTop');
 var ticking=false;
 function onScroll(){
  if(ticking)return;ticking=true;
  requestAnimationFrame(function(){
   ticking=false;
   var y=window.scrollY||window.pageYOffset||0;
   if(header)header.classList.toggle('scrolled',y>12);
   var h=document.documentElement.scrollHeight-window.innerHeight;
   var p=h>0?Math.min(100,Math.max(0,y/h*100)):0;
   if(tapeFill)tapeFill.style.width=p+'%';
   if(tapePct)tapePct.textContent=Math.round(p)+'%';
   if(toTop)toTop.classList.toggle('show',y>640);
  });
 }
 window.addEventListener('scroll',onScroll,{passive:true});onScroll();
 if(toTop)toTop.addEventListener('click',function(){window.scrollTo({top:0,behavior:reduced?'auto':'smooth'})});
 var burger=$('#burgerBtn');
 if(burger)burger.addEventListener('click',function(){setMenu(!menuOpen)});
 $$('#mobileMenu a').forEach(function(a){a.addEventListener('click',function(){setMenu(false)})});

 /* clock */
 var clockFmt=new Intl.DateTimeFormat('pt-BR',{timeZone:'America/Sao_Paulo',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false});
 var clockEls=$$('[data-clock]');
 function tickClock(){var s=clockFmt.format(new Date());clockEls.forEach(function(el){el.textContent=s})}
 tickClock();setInterval(tickClock,1000);

 /* reveal */
 if('IntersectionObserver' in window){
  var revObs=new IntersectionObserver(function(entries){
   entries.forEach(function(en){if(en.isIntersecting){en.target.classList.add('is-in');revObs.unobserve(en.target)}});
  },{threshold:.08,rootMargin:'0px 0px -8% 0px'});
  $$('[data-reveal]').forEach(function(el){revObs.observe(el)});

  /* nav spy */
  var navLinks=$$('nav.desk a[data-nav]');
  var spyObs=new IntersectionObserver(function(entries){
   entries.forEach(function(en){
    if(!en.isIntersecting)return;
    var id=en.target.id;
    navLinks.forEach(function(a){a.classList.toggle('on',a.getAttribute('data-nav')===id)});
   });
  },{rootMargin:'-42% 0px -52% 0px',threshold:0});
  ['estilos','lab','prova','adaptacao','pedir'].forEach(function(id){var s=document.getElementById(id);if(s)spyObs.observe(s)});
 }else{
  $$('[data-reveal]').forEach(function(el){el.classList.add('is-in')});
 }
}

/* ---------- hero canvas: trama viva ---------- */
function initHeroCanvas(){
 var cv=$('#heroCanvas');if(!cv)return;
 var ctx=cv.getContext&&cv.getContext('2d');if(!ctx)return;
 var hero=cv.parentElement;
 var w=0,h=0,dpr=1,t=0,mx=.5,my=.5,tx=.5,ty=.5,pulse=0;
 function resize(){
  dpr=Math.min(2,window.devicePixelRatio||1);
  w=hero.clientWidth||window.innerWidth;
  h=hero.clientHeight||window.innerHeight;
  cv.width=Math.max(1,Math.floor(w*dpr));cv.height=Math.max(1,Math.floor(h*dpr));
  ctx.setTransform(dpr,0,0,dpr,0,0);
 }
 function draw(){
  ctx.clearRect(0,0,w,h);
  var cols=Math.max(12,Math.floor(w/70)),rows=Math.max(7,Math.floor(h/58));
  var i,j,x,y;
  /* warp (vertical) */
  for(i=0;i<=cols;i++){
   x=(i/cols)*w;
   var wob=Math.sin(t*.0006+i*.55)*10+(x/w-mx)*34*Math.sin(t*.0009+i);
   ctx.beginPath();
   for(y=0;y<=h+14;y+=14){
    var xx=x+Math.sin(y*.012+t*.0008+i*.7)*(6+pulse*22)+wob*(y/h);
    if(y===0)ctx.moveTo(xx,y);else ctx.lineTo(xx,y);
   }
   ctx.lineWidth=i%5===0?1.2:1;
   ctx.strokeStyle=i%5===0?'rgba(163,184,108,.20)':'rgba(239,236,228,.065)';
   ctx.stroke();
  }
  /* weft (horizontal) */
  for(j=0;j<=rows;j++){
   y=(j/rows)*h;
   var amp=Math.sin(t*.0007+j*.6)*8+(y/h-my)*26;
   ctx.beginPath();
   for(x=0;x<=w+16;x+=16){
    var yy=y+Math.sin(x*.010+t*.0009+j*.8)*amp+Math.cos(x*.006-t*.0005+j)*(4+pulse*10);
    if(x===0)ctx.moveTo(x,yy);else ctx.lineTo(x,yy);
   }
   ctx.lineWidth=j%4===0?1.2:1;
   ctx.strokeStyle=j%4===0?'rgba(217,107,67,.16)':(j%7===0?'rgba(78,103,200,.17)':'rgba(239,236,228,.055)');
   ctx.stroke();
  }
  /* fio que escapa */
  ctx.beginPath();
  for(x=0;x<=w;x+=18){
   var yf=h*.32+Math.sin(x*.008+t*.0011)*(28+pulse*40)+Math.sin(x*.021-t*.0007)*10+(x/w-.5)*40;
   if(x===0)ctx.moveTo(x,yf);else ctx.lineTo(x,yf);
  }
  ctx.lineWidth=1.6;
  ctx.strokeStyle='rgba(217,107,67,.30)';
  ctx.stroke();
  if(!reduced){
   t+=16;pulse*=.94;
   mx+=(tx-mx)*.05;my+=(ty-my)*.05;
   requestAnimationFrame(draw);
  }
 }
 resize();
 draw();
 window.addEventListener('resize',function(){resize();if(reduced)draw()});
 if(!reduced){
  hero.addEventListener('pointermove',function(e){
   var r=hero.getBoundingClientRect();
   tx=Math.min(1,Math.max(0,(e.clientX-r.left)/r.width));
   ty=Math.min(1,Math.max(0,(e.clientY-r.top)/r.height));
  },{passive:true});
  hero.addEventListener('pointerdown',function(){pulse=1});
 }
}

/* ---------- boot ---------- */
buildControls();
bindEvents();
initChrome();
initHeroCanvas();
syncAll();
renderCatalog();

})();
