// Os 10 eixos de tendência, um para cada tema do Mapa neural.
// ladoA = lado "pesado" e ladoB = lado "leve" (palavras simples, para o resultado ser fácil de ler).
// dicas = pequenos passos mostrados quando o lado A aparece em destaque.
export const EIXOS = [
  {
    id: "preocupacao",
    nome: "Preocupação",
    ladoA: "Preocupado",
    ladoB: "Tranquilo",
    topicId: "ansiedade",
    dominio: "mente",
    descricao: "Mede o quanto a mente antecipa problemas e o quanto você consegue se acalmar diante da incerteza.",
    leituraA: "A mente está antecipando bastante o que pode dar errado.",
    leituraB: "Você parece lidar com a incerteza com mais calma.",
    dicas: ["Anote o que está te preocupando e separe o que depende de você do que não depende.", "Respire devagar por 2 minutos, soltando o ar mais lentamente do que puxa."]
  },
  {
    id: "animo",
    nome: "Ânimo",
    ladoA: "Desanimado",
    ladoB: "Animado",
    topicId: "depressao",
    dominio: "sentido",
    descricao: "Observa o interesse, o prazer e a disposição para o dia a dia.",
    leituraA: "O ânimo e o interesse estão mais baixos do que o usual.",
    leituraB: "Há interesse e disposição para o dia a dia.",
    dicas: ["Escolha uma atividade pequena de que você gostava e faça por 10 minutos, sem cobrança.", "Mantenha horários simples para dormir, comer e sair um pouco de casa."]
  },
  {
    id: "carga",
    nome: "Carga do dia",
    ladoA: "Sobrecarregado",
    ladoB: "Com folga",
    topicId: "sobrecarga",
    dominio: "rotina",
    descricao: "Observa se o seu dia está pesado de tarefas ou se há folga para escolher e descansar.",
    leituraA: "A rotina está pesada, com pouca folga.",
    leituraB: "Há espaço no dia para escolher e descansar.",
    dicas: ["Escolha as 3 tarefas mais importantes do dia e deixe o resto para depois.", "Reserve um intervalo de descanso no seu dia, como se fosse um compromisso."]
  },
  {
    id: "iniciativa",
    nome: "Iniciativa",
    ladoA: "Adiando",
    ladoB: "Agindo",
    topicId: "procrastinacao",
    dominio: "rotina",
    descricao: "Avalia como você lida com o começo das tarefas: adiar ou dar o primeiro passo.",
    leituraA: "Começar tarefas difíceis está custando mais.",
    leituraB: "Você consegue dar o primeiro passo com facilidade.",
    dicas: ["Comece pelo menor passo possível, como abrir o arquivo ou separar os materiais.", "Use um temporizador de 10 minutos e, quando acabar, decida se quer continuar."]
  },
  {
    id: "foco",
    nome: "Foco",
    ladoA: "Disperso",
    ladoB: "Focado",
    topicId: "foco-e-atencao",
    dominio: "mente",
    descricao: "Mede o quanto a atenção consegue ficar em uma coisa de cada vez.",
    leituraA: "A atenção está se espalhando entre muitas coisas.",
    leituraB: "Você consegue sustentar a atenção no que está fazendo.",
    dicas: ["Faça uma coisa por vez e deixe o celular em outro cômodo por 25 minutos.", "Feche as abas e os apps que não são necessários para a tarefa."]
  },
  {
    id: "telas",
    nome: "Telas e redes",
    ladoA: "Preso às telas",
    ladoB: "Uso consciente",
    topicId: "ia-e-redes",
    dominio: "relacoes",
    descricao: "Observa como o celular e as redes entram no seu dia: no automático ou por escolha.",
    leituraA: "O celular e as redes estão ocupando mais do que você gostaria.",
    leituraB: "Você usa as telas com mais consciência.",
    dicas: ["Desative as notificações que não são essenciais.", "Defina um horário à noite para deixar o celular longe da cama."]
  },
  {
    id: "energia",
    nome: "Energia",
    ladoA: "Esgotado",
    ladoB: "Disposto",
    topicId: "burnout",
    dominio: "rotina",
    descricao: "Observa o seu nível de energia e de cansaço, físico e emocional.",
    leituraA: "O cansaço está acumulado e a energia, baixa.",
    leituraB: "Sua energia está dando conta do dia.",
    dicas: ["Proteja seu sono e inclua pausas curtas ao longo do dia.", "Se o cansaço continuar por semanas, converse com um profissional de saúde."]
  },
  {
    id: "vinculos",
    nome: "Vínculos",
    ladoA: "Isolado",
    ladoB: "Conectado",
    topicId: "solidao",
    dominio: "relacoes",
    descricao: "Observa a presença de pessoas de confiança e a sensação de proximidade.",
    leituraA: "Há pouco contato próximo com outras pessoas agora.",
    leituraB: "Você tem apoio e proximidade ao seu redor.",
    dicas: ["Mande uma mensagem simples para alguém de confiança, só para dizer oi.", "Escolha uma atividade em grupo pequeno, mesmo que por pouco tempo."]
  },
  {
    id: "autocritica",
    nome: "Autocrítica",
    ladoA: "Dura",
    ladoB: "Gentil",
    topicId: "autoestima",
    dominio: "mente",
    descricao: "Olha para o tom com que você fala consigo diante de erros e cobranças.",
    leituraA: "A cobrança interna está dura quando algo dá errado.",
    leituraB: "Você trata os próprios erros com mais gentileza.",
    dicas: ["Quando se criticar, pergunte: o que eu diria a um amigo nessa situação?", "Anote uma coisa que você fez bem hoje, por menor que seja."]
  },
  {
    id: "direcao",
    nome: "Direção",
    ladoA: "Sem rumo",
    ladoB: "Com rumo",
    topicId: "proposito",
    dominio: "sentido",
    descricao: "Compara a sensação de estar sem rumo com a clareza do que faz sentido para você.",
    leituraA: "O caminho à frente parece pouco claro.",
    leituraB: "Você enxerga melhor o que faz sentido fazer agora.",
    dicas: ["Escreva três coisas que importam para você e uma ação pequena para cada.", "Converse com alguém que você admira sobre como essa pessoa escolheu o caminho."]
  },
];

// Os eixos se agrupam em 4 áreas, usadas no "panorama geral" do resultado.
export const DOMINIOS = [
  { id: "mente", nome: "Mente", descricao: "Preocupação, foco e a conversa interna" },
  { id: "rotina", nome: "Energia e rotina", descricao: "Carga do dia, energia e iniciativa" },
  { id: "sentido", nome: "Ânimo e rumo", descricao: "Ânimo e direção" },
  { id: "relacoes", nome: "Relações e telas", descricao: "Vínculos e uso das telas" }
];
