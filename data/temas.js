// Temas do Mapa neural (texto, estudiosos, livros e frases).
// As fotos dos estudiosos ficam em img/estudiosos (lista em img/manifesto.json).
import { APROFUNDAMENTO } from "./aprofundamento/index.js";
const TEMAS_BASE = [
  {
    id: "ansiedade",
    ordem: 1,
    categoria: "SISTEMA DE ALERTA",
    titulo: "Ansiedade",
    resumo: "Quando a cabeça tenta prever tudo o que pode dar errado e tira a calma do agora.",
    secoesEstudo: [
      {
        subtitulo: "Como funciona",
        texto: "A ansiedade é um jeito natural do corpo se preparar para possíveis problemas. O problema é quando esse alerta fica ligado o tempo inteiro, mesmo sem perigo real naquela hora."
      },
      {
        subtitulo: "No dia a dia",
        texto: "Aparece como aperto no corpo, pensamentos acelerados, ficar imaginando cenários ruins e tentar controlar tudo."
      },
      {
        subtitulo: "Como lidar com calma",
        texto: "Separar o que é fato do que é só suposição e voltar para uma ação simples de agora ajuda a baixar a tensão. Conteúdo educativo; não substitui profissional."
      }
    ],
    estudiosos: [
      {
        nome: "Aaron T. Beck",
        area: "Terapia Cognitiva",
        contribuicao: "Mostrou como o jeito de interpretar situações alimenta a ansiedade."
      },
      {
        nome: "Robert L. Leahy",
        area: "Emoções e Preocupação",
        contribuicao: "Estudou a dificuldade de lidar com a incerteza e o excesso de preocupação."
      },
      {
        nome: "Judson Brewer",
        area: "Hábitos e Mente",
        contribuicao: "Pesquisou como o cérebro repete ciclos de preocupação e como quebrar isso."
      }
    ],
    livros: [
      {
        titulo: "Anxiety Disorders and Phobias",
        autor: "Aaron T. Beck e Gary Emery",
        foco: "Entender padrões de medo e encarar situações aos poucos."
      },
      {
        titulo: "The Worry Cure",
        autor: "Robert L. Leahy",
        foco: "Caminhos práticos para lidar com preocupação excessiva."
      },
      {
        titulo: "Unwinding Anxiety",
        autor: "Judson Brewer",
        foco: "Como perceber e encerrar ciclos de ansiedade."
      }
    ],
    frases: [
      "Tentar adivinhar o pior cenário não evita o problema — só cansa o seu hoje.",
      "Esperar ter certeza antes de agir é esperar por algo que quase nunca chega."
    ]
  },
  {
    id: "depressao",
    ordem: 2,
    categoria: "ENERGIA E ÂNIMO",
    titulo: "Depressão",
    resumo: "Queda prolongada de energia, vontade e interesse, pesando o ritmo do dia a dia.",
    secoesEstudo: [
      {
        subtitulo: "Como funciona",
        texto: "Vai além de um dia triste: é uma queda mais longa de energia, interesse e prazer, deixando tudo mais pesado."
      },
      {
        subtitulo: "No dia a dia",
        texto: "Coisas simples parecem grandes demais, o ritmo cai e dá vontade de se afastar de tudo."
      },
      {
        subtitulo: "Como lidar com calma",
        texto: "Falta de energia não é preguiça nem falta de caráter. Manter o mínimo possível e procurar ajuda profissional quando dura semanas é essencial."
      }
    ],
    estudiosos: [
      {
        nome: "Robert Sapolsky",
        area: "Estresse e Biologia",
        contribuicao: "Estudou como o estresse prolongado afeta energia, ânimo e corpo."
      },
      {
        nome: "Andrew Solomon",
        area: "Pesquisa e Relatos",
        contribuicao: "Reuniu histórias e pesquisas sobre a depressão e os caminhos de melhora."
      },
      {
        nome: "Aaron T. Beck",
        area: "Pensamento e Humor",
        contribuicao: "Descreveu como pensamentos muito pesados reforçam o desânimo."
      }
    ],
    livros: [
      {
        titulo: "The Noonday Demon",
        autor: "Andrew Solomon",
        foco: "Visão ampla sobre o que é a depressão e como se cuidar."
      },
      {
        titulo: "Behave",
        autor: "Robert Sapolsky",
        foco: "Como corpo, mente e ambiente se ligam nas nossas atitudes."
      },
      {
        titulo: "Cognitive Therapy of Depression",
        autor: "Aaron T. Beck et al.",
        foco: "Base sobre pensamentos no desânimo e retomada gradual."
      }
    ],
    frases: [
      "Falta de energia não é falta de caráter.",
      "Em fases pesadas, o tamanho de uma tarefa se mede pelo esforço que ela custa, não pelo que parece de fora."
    ]
  },
  {
    id: "sobrecarga",
    ordem: 3,
    categoria: "PESO E ROTINA",
    titulo: "Sobrecarga",
    resumo: "Quando tem coisa demais pedindo atenção ao mesmo tempo e falta respiro.",
    secoesEstudo: [
      {
        subtitulo: "Como funciona",
        texto: "Acontece quando trabalho, estudo, contas e escolhas passam do limite de energia e tempo que você tem."
      },
      {
        subtitulo: "No dia a dia",
        texto: "Cansaço para decidir qualquer coisa, sensação de estar sempre devendo e correria sem fim."
      },
      {
        subtitulo: "Como lidar com calma",
        texto: "Tentar dar conta de tudo de uma vez só aumenta o desgaste. Escolher o que pode esperar hoje alivia o peso."
      }
    ],
    estudiosos: [
      {
        nome: "Daniel Kahneman",
        area: "Mente e Decisões",
        contribuicao: "Mostrou que tomar muitas decisões seguidas cansa a mente."
      },
      {
        nome: "Greg McKeown",
        area: "Prioridades",
        contribuicao: "Trabalhou como separar o que realmente importa do que só ocupa espaço."
      },
      {
        nome: "Cal Newport",
        area: "Ritmo e Foco",
        contribuicao: "Mostrou como excesso de tarefas soltas quebra o ritmo do dia."
      }
    ],
    livros: [
      {
        titulo: "Essentialism",
        autor: "Greg McKeown",
        foco: "Como cortar excessos e focar no que importa."
      },
      {
        titulo: "Thinking, Fast and Slow",
        autor: "Daniel Kahneman",
        foco: "Como a mente gasta energia no dia a dia."
      },
      {
        titulo: "Effortless",
        autor: "Greg McKeown",
        foco: "Como tornar mais fácil o que é mais importante, sem avançar a todo custo."
      }
    ],
    frases: [
      "Dizer sim a tudo é dizer não ao que importa, só que sem perceber.",
      "Uma lista que só cresce costuma indicar falta de escolha, e não de velocidade."
    ]
  },
  {
    id: "procrastinacao",
    ordem: 4,
    categoria: "COMEÇO E HÁBITO",
    titulo: "Procrastinação",
    resumo: "Adiar o que importa por causa de desconforto, dúvida ou medo de errar.",
    secoesEstudo: [
      {
        subtitulo: "Como funciona",
        texto: "Quase sempre é um jeito rápido de fugir do incômodo de uma tarefa confusa, difícil ou que gera pressão."
      },
      {
        subtitulo: "No dia a dia",
        texto: "Trocar o que precisa ser feito por coisas fáceis ou ficar esperando a vontade perfeita chegar."
      },
      {
        subtitulo: "Como lidar com calma",
        texto: "Transformar a tarefa em um passo bem pequeno e fácil de começar diminui a trava."
      }
    ],
    estudiosos: [
      {
        nome: "Timothy A. Pychyl",
        area: "Adiamento e Emoções",
        contribuicao: "Mostrou que adiar tarefas costuma ser lidar mal com a emoção do momento."
      },
      {
        nome: "James Clear",
        area: "Hábitos",
        contribuicao: "Explicou como reduzir o atrito facilita começar e manter constância."
      },
      {
        nome: "BJ Fogg",
        area: "Pequenos Hábitos",
        contribuicao: "Estudou passos minúsculos para vencer a preguiça de começar."
      }
    ],
    livros: [
      {
        titulo: "Solving the Procrastination Puzzle",
        autor: "Timothy A. Pychyl",
        foco: "Por que adiamos e como destravar na prática."
      },
      {
        titulo: "Atomic Habits",
        autor: "James Clear",
        foco: "Pequenos ajustes que constroem constância."
      },
      {
        titulo: "Mini Habits",
        autor: "Stephen Guise",
        foco: "Como começar com metas bem simples todo dia."
      }
    ],
    frases: [
      "Adiar quase sempre é fugir de um incômodo, não só da tarefa.",
      "A vontade costuma aparecer depois do primeiro passo, e não antes."
    ]
  },
  {
    id: "foco-e-atencao",
    ordem: 5,
    categoria: "ATENÇÃO",
    titulo: "Foco e Atenção",
    resumo: "Dificuldade de manter a cabeça em uma coisa só no meio de tantas distrações.",
    secoesEstudo: [
      {
        subtitulo: "Como funciona",
        texto: "Manter atenção pede energia mental e um ambiente com menos coisas puxando o olhar."
      },
      {
        subtitulo: "No dia a dia",
        texto: "Abrir várias abas, pegar o celular sem perceber e sentir que passou horas sem avançar."
      },
      {
        subtitulo: "Como lidar com calma",
        texto: "Separar um tempo curto sem notificações ajuda a recuperar o fio."
      }
    ],
    estudiosos: [
      {
        nome: "Cal Newport",
        area: "Foco Profundo",
        contribuicao: "Mostrou como a conexão constante atrapalha o trabalho de verdade."
      },
      {
        nome: "Mihaly Csikszentmihalyi",
        area: "Concentração",
        contribuicao: "Estudou como acontece o estado de envolvimento total em uma atividade."
      },
      {
        nome: "Amishi Jha",
        area: "Atenção",
        contribuicao: "Pesquisou como cansaço e estresse espalham a atenção."
      }
    ],
    livros: [
      {
        titulo: "Deep Work",
        autor: "Cal Newport",
        foco: "Como proteger horas de concentração sem interrupção."
      },
      {
        titulo: "Flow",
        autor: "Mihaly Csikszentmihalyi",
        foco: "Foco e envolvimento no que você está fazendo."
      },
      {
        titulo: "Peak Mind",
        autor: "Amishi Jha",
        foco: "Como cuidar da atenção e evitar o esgotamento mental."
      }
    ],
    frases: [
      "O custo de uma interrupção não é o segundo que ela dura, e sim o tempo para voltar ao ponto em que você estava.",
      "Quem tenta fazer tudo ao mesmo tempo, na prática, troca de tarefa o tempo todo."
    ]
  },
  {
    id: "ia-e-redes",
    ordem: 6,
    categoria: "TELAS E IA",
    titulo: "IA e Redes Sociais",
    resumo: "Excesso de feed, comparação e respostas prontas que podem cansar ou acomodar a mente.",
    secoesEstudo: [
      {
        subtitulo: "Como funciona",
        texto: "As redes disputam atenção o tempo todo, e a IA entrega respostas rápidas — o que muda como pensamos e estudamos."
      },
      {
        subtitulo: "No dia a dia",
        texto: "Se comparar com a vida dos outros, ver opinião demais e pedir resposta pronta antes de tentar entender."
      },
      {
        subtitulo: "Como lidar com calma",
        texto: "Usar a IA para tirar dúvida e revisar é ótimo, mas continuar pensando por conta própria mantém sua independência."
      }
    ],
    estudiosos: [
      {
        nome: "Shoshana Zuboff",
        area: "Tecnologia e Dados",
        contribuicao: "Analisou como as plataformas digitais disputam e moldam comportamentos."
      },
      {
        nome: "Jonathan Haidt",
        area: "Vida Digital e Jovens",
        contribuicao: "Estudou os efeitos das redes sociais na atenção e nas relações."
      },
      {
        nome: "Nicholas Carr",
        area: "Leitura e Mídia",
        contribuicao: "Refletiu sobre como o consumo rápido muda nosso jeito de ler e pensar."
      }
    ],
    livros: [
      {
        titulo: "The Age of Surveillance Capitalism",
        autor: "Shoshana Zuboff",
        foco: "Como funcionam os modelos das grandes plataformas."
      },
      {
        titulo: "The Anxious Generation",
        autor: "Jonathan Haidt",
        foco: "Impactos da vida digital na atenção e convivência."
      },
      {
        titulo: "The Shallows",
        autor: "Nicholas Carr",
        foco: "O que muda quando só lemos e vemos tudo rápido demais."
      }
    ],
    frases: [
      "Ferramenta ajuda a andar mais rápido, mas não escolhe o destino por você.",
      "Quando a resposta vem rápido demais, vale perguntar o que você deixou de pensar."
    ]
  },
  {
    id: "burnout",
    ordem: 7,
    categoria: "ESGOTAMENTO",
    titulo: "Burnout",
    resumo: "Cansaço acumulado por muito tempo sem descanso de verdade, gerando desgaste e frieza.",
    secoesEstudo: [
      {
        subtitulo: "Como funciona",
        texto: "Surge quando a cobrança e o esforço continuam altos por meses sem tempo suficiente de recuperação."
      },
      {
        subtitulo: "No dia a dia",
        texto: "Acordar cansado, irritação fácil ou distanciamento e sensação de esforço sem recompensa."
      },
      {
        subtitulo: "Como lidar com calma",
        texto: "Forçar mais ritmo quando já está esgotado só piora; rever cargas e ter pausas reais é o primeiro passo."
      }
    ],
    estudiosos: [
      {
        nome: "Christina Maslach",
        area: "Trabalho e Esgotamento",
        contribuicao: "Definiu os principais sinais do esgotamento ligado ao trabalho e às demandas."
      },
      {
        nome: "Michael P. Leiter",
        area: "Saúde no Trabalho",
        contribuicao: "Pesquisou o que no ambiente e na rotina leva ao burnout."
      },
      {
        nome: "Emily Nagoski",
        area: "Estresse e Descanso",
        contribuicao: "Explicou a importância de fechar o ciclo do estresse com descanso real."
      }
    ],
    livros: [
      {
        titulo: "The Burnout Challenge",
        autor: "Christina Maslach e Michael P. Leiter",
        foco: "Como entender o esgotamento e reconstruir o fôlego."
      },
      {
        titulo: "Burnout",
        autor: "Emily Nagoski e Amelia Nagoski",
        foco: "Como lidar com o estresse e recuperar a energia."
      }
    ],
    frases: [
      "Descanso não é luxo depois que você quebra — é o que impede quebrar.",
      "Cansaço constante é aviso do corpo, não falha pessoal."
    ]
  },
  {
    id: "solidao",
    ordem: 8,
    categoria: "CONVIVÊNCIA",
    titulo: "Solidão",
    resumo: "Sentir falta de conexão verdadeira, mesmo estando cercado de gente ou em mudança de fase.",
    secoesEstudo: [
      {
        subtitulo: "Como funciona",
        texto: "Estar sozinho é só não ter ninguém por perto naquele momento; solidão é sentir falta de troca e de ser entendido."
      },
      {
        subtitulo: "No dia a dia",
        texto: "Costuma aparecer em mudanças de cidade, fim de ciclos ou quando só há conversas rápidas e superficiais."
      },
      {
        subtitulo: "Como lidar com calma",
        texto: "Uma mensagem sincera ou uma conversa simples já ajuda mais do que tentar resolver tudo de uma vez."
      }
    ],
    estudiosos: [
      {
        nome: "Vivek H. Murthy",
        area: "Conexão Social",
        contribuicao: "Mostrou como a falta de vínculo próximo pesa na saúde e no dia a dia."
      },
      {
        nome: "Irvin Yalom",
        area: "Relações e Existência",
        contribuicao: "Escreveu sobre o encontro humano e o peso do isolamento."
      },
      {
        nome: "John T. Cacioppo",
        area: "Solidão e Mente",
        contribuicao: "Estudou como a solidão afeta o corpo e o jeito de ver o mundo."
      }
    ],
    livros: [
      {
        titulo: "Together",
        autor: "Vivek H. Murthy",
        foco: "A importância de cultivar laços reais."
      },
      {
        titulo: "The Schopenhauer Cure",
        autor: "Irvin Yalom",
        foco: "Profundidade nas relações e encontros humanos."
      },
      {
        titulo: "Loneliness",
        autor: "John T. Cacioppo e William Patrick",
        foco: "Como entender a solidão e reaproximar-se."
      }
    ],
    frases: [
      "Dá para estar no meio de muita gente e ainda sentir falta de conversa real.",
      "Um contato pequeno e frequente costuma aproximar mais do que um grande encontro raro."
    ]
  },
  {
    id: "autoestima",
    ordem: 9,
    categoria: "COBRANÇA INTERNA",
    titulo: "Autoestima e Cobrança",
    resumo: "Pegar pesado demais consigo mesmo, se comparar e medir seu valor só por acerto.",
    secoesEstudo: [
      {
        subtitulo: "Como funciona",
        texto: "Quando você só se acha válido se acerta tudo, qualquer tropeço parece o fim do mundo."
      },
      {
        subtitulo: "No dia a dia",
        texto: "Falar mal de si mesmo depois de um erro, não enxergar o que já avançou e se comparar direto."
      },
      {
        subtitulo: "Como lidar com calma",
        texto: "Corrigir um erro é diferente de se detonar. Falar consigo com firmeza justa ajuda a aprender."
      }
    ],
    estudiosos: [
      {
        nome: "Carol S. Dweck",
        area: "Aprendizado e Esforço",
        contribuicao: "Mostrou a diferença entre achar que tudo é fixo ou que dá para aprender e evoluir."
      },
      {
        nome: "Brené Brown",
        area: "Vergonha e Perfeccionismo",
        contribuicao: "Estudou como o perfeccionismo e a vergonha travam as pessoas."
      },
      {
        nome: "Kristin Neff",
        area: "Autocompaixão",
        contribuicao: "Mostrou como se tratar com mais humanidade nos momentos difíceis."
      }
    ],
    livros: [
      {
        titulo: "Mindset",
        autor: "Carol S. Dweck",
        foco: "Como encarar desafios e aprendizado ao longo do tempo."
      },
      {
        titulo: "The Gifts of Imperfection",
        autor: "Brené Brown",
        foco: "Lidar com falhas e cobrança sem se esconder."
      },
      {
        titulo: "Self-Compassion",
        autor: "Kristin Neff",
        foco: "Como reduzir a autocrítica pesada."
      }
    ],
    frases: [
      "Falar consigo como falaria com um amigo é um bom teste: a maioria de nós seria bem mais gentil com ele.",
      "Errar em uma tarefa diz algo sobre a tarefa, não sobre o seu valor como pessoa."
    ]
  },
  {
    id: "proposito",
    ordem: 10,
    categoria: "DIREÇÃO",
    titulo: "Propósito e Sentido",
    resumo: "Dúvida sobre o rumo ou falta de sentido no dia a dia, muito comum em mudanças de fase.",
    secoesEstudo: [
      {
        subtitulo: "Como funciona",
        texto: "Aparece bastante quando termina um ciclo, começa outro ou quando a rotina fica só no automático."
      },
      {
        subtitulo: "No dia a dia",
        texto: "Ficar na dúvida sobre o próximo passo, sentir vazio depois de bater uma meta ou não saber o que priorizar."
      },
      {
        subtitulo: "Como lidar com calma",
        texto: "Você não precisa resolver a vida inteira hoje. Escolher o que importa nesta semana já dá direção."
      }
    ],
    estudiosos: [
      {
        nome: "Viktor E. Frankl",
        area: "Sentido da Vida",
        contribuicao: "Mostrou como a busca de sentido ajuda mesmo em situações difíceis."
      },
      {
        nome: "Daniel H. Pink",
        area: "Motivação",
        contribuicao: "Estudou o que move as pessoas: autonomia, melhorar no que fazem e sentido."
      },
      {
        nome: "William Damon",
        area: "Propósito",
        contribuicao: "Pesquisou como o propósito amadurece com o tempo e com escolhas reais."
      }
    ],
    livros: [
      {
        titulo: "Man's Search for Meaning",
        autor: "Viktor E. Frankl",
        foco: "Sentido, escolhas e força diante de fases duras."
      },
      {
        titulo: "Drive",
        autor: "Daniel H. Pink",
        foco: "O que dá vontade real de construir e fazer bem."
      },
      {
        titulo: "The Path to Purpose",
        autor: "William Damon",
        foco: "Como construir direção com calma e consistência."
      }
    ],
    frases: [
      "Nem sempre o sentido aparece antes de andar — às vezes ele surge no caminho.",
      "Não precisa do mapa inteiro hoje; só do próximo passo que faça sentido."
    ]
  }
];

// Une o resumo de cada tema com o estudo aprofundado (quando já existe).
export const TEMAS_PADRAO = TEMAS_BASE.map(t => ({ ...t, ...(APROFUNDAMENTO[t.id] || {}) }));
