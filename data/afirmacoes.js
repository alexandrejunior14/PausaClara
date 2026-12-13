// Afirmações da escala Likert (edite aqui para alterar ou acrescentar perguntas).
//
// Cada afirmação pertence a UM eixo (veja data/eixos.js) e tem um "lado":
//   lado "a" -> concordar puxa o eixo para o ladoA
//   lado "b" -> concordar puxa o eixo para o ladoB
// Cada eixo tem 20 afirmações (10 de cada lado) para evitar que a pessoa
// marque "concordo" em tudo sem pensar.

export const MODOS = [
  { chave: "basica", selo: "BÁSICA", total: 60, tempo: "cerca de 8 min", desc: "Uma leitura inicial: 6 afirmações por eixo." },
  { chave: "ampla", selo: "AMPLA", total: 120, tempo: "cerca de 16 min", desc: "Um retrato detalhado: 12 afirmações por eixo." },
  { chave: "extrema", selo: "EXTREMA", total: 200, tempo: "cerca de 27 min", desc: "O máximo de precisão: 20 afirmações por eixo. Você pode pausar e continuar depois." }
];

// Resposta de -100 (discordo totalmente) a +100 (concordo totalmente), por barra ou por botões.
export const NIVEIS = ["Discordo totalmente", "Discordo", "Discordo parcialmente", "Neutro", "Concordo parcialmente", "Concordo", "Concordo totalmente"];
export const VALORES_BOTOES = [-100, -67, -33, 0, 33, 67, 100];

// A barra tem 7 faixas iguais; o nível é a faixa em que o valor cai (34% = "Concordo parcialmente").
export const indiceDoValor = v => Math.max(0, Math.min(6, Math.floor(((v + 100) * 7) / 200)));
export const rotuloDoValor = v => NIVEIS[indiceDoValor(v)];
export const textoDoValor = v => (v === 0 ? "0%: Neutro" : `${Math.abs(v)}%: ${rotuloDoValor(v)}`);

export const ORDEM_EIXOS = ["preocupacao", "animo", "carga", "iniciativa", "foco", "telas", "energia", "vinculos", "autocritica", "direcao"];

// Cada afirmação vem em 3 textos: [afirmação, o que significa concordar, o que significa discordar].
// Os textos de cada eixo vêm em PARES: (lado "a" = pesado, lado "b" = leve).
// Tom: primeira pessoa, linguagem do dia a dia, sem julgamento. As explicações aparecem
// no botão "Entenda" de cada pergunta.
const TEXTOS = {
  preocupacao: [
    ["Minha mente costuma criar cenários ruins sobre coisas que ainda nem aconteceram.", "Sua mente tenta proteger você imaginando o pior com antecedência. É muito comum e se chama preocupação antecipatória.", "Você costuma ficar no presente, sem montar muitos cenários ruins na cabeça."],
    ["Quando algo me preocupa, consigo me acalmar depois de um tempo.", "Depois do susto ou da preocupação, seu corpo e sua mente conseguem baixar a guarda.", "A preocupação tende a ficar por muito tempo, mesmo quando você tenta se acalmar."],
    ["Meus pensamentos preocupados voltam várias vezes ao dia, mesmo quando tento pensar em outra coisa.", "Você repete os mesmos pensamentos sem chegar a uma solução. Isso cansa e tem nome: ruminação.", "Quando você decide pensar em outra coisa, os pensamentos costumam acompanhar sua escolha."],
    ["Consigo respirar fundo e seguir em frente quando fico nervoso.", "Você tem algum recurso para acalmar o corpo na hora do nervosismo, e isso protege muito.", "O nervosismo costuma tomar conta, e fica difícil recuperar a calma na hora."],
    ["Às vezes sinto o corpo tenso, com o coração acelerado ou aperto no peito, sem uma causa clara.", "A ansiedade também aparece no corpo. Se isso for frequente, vale conversar com um médico para entender.", "Seu corpo costuma ficar tranquilo, sem sinais de alerta sem motivo aparente."],
    ["Encaro situações novas com mais curiosidade do que medo.", "Novidades despertam sua curiosidade, e isso mostra confiança de que você dá conta.", "Situações novas costumam trazer mais medo do que curiosidade."],
    ["Evito certas situações por medo de como vou me sair.", "Evitar traz alívio rápido, mas pode aumentar o medo com o tempo. É um padrão comum e tem saída.", "Você costuma enfrentar as situações, mesmo com algum receio."],
    ["Consigo aceitar que nem tudo está sob o meu controle.", "Você consegue conviver com a incerteza sem tentar controlar tudo, e isso poupa muita energia.", "Aceitar o que não controla ainda é difícil, e a incerteza incomoda bastante."],
    ["Preciso ter certeza de tudo antes de agir.", "A busca por certeza tenta dar segurança, mas a vida raramente oferece garantias. Isso pode travar.", "Você costuma agir mesmo sem ter todas as respostas."],
    ["Quando as coisas dão errado, consigo pensar com clareza no que fazer.", "Mesmo sob pressão, sua cabeça segue funcionando e você encontra caminhos.", "Quando as coisas dão errado, a cabeça costuma embaralhar e fica difícil decidir."],
    ["Fico repassando conversas na cabeça, pensando no que eu deveria ter dito.", "Reviver conversas é uma forma de a mente tentar evitar erros. Mas pode manter você preso ao passado.", "Depois de uma conversa, você costuma deixá-la para trás com facilidade."],
    ["Consigo dormir bem mesmo quando tenho algo importante para resolver no dia seguinte.", "Sua mente consegue desligar à noite, o que protege o descanso e o humor.", "Preocupações com o dia seguinte costumam atrapalhar o seu sono."],
    ["Quando alguém demora a responder, logo penso que fiz algo errado.", "Ler sinais neutros como rejeição é um padrão comum de quem está ansioso. Costuma dizer mais sobre a preocupação do que sobre a situação.", "Quando alguém demora, você costuma pensar em explicações simples, como falta de tempo."],
    ["Quando sinto medo, consigo lembrar que sentir não é o mesmo que estar em perigo.", "Diferenciar o medo que você sente do perigo real é uma habilidade que acalma o corpo e a mente.", "Quando o medo aparece, ele costuma parecer um perigo real e difícil de questionar."],
    ["Sinto um nó no estômago ou um aperto quando penso em compromissos futuros.", "O corpo antecipa o que a mente teme. É ansiedade antecipatória, comum e com manejo.", "Compromissos futuros costumam ser encarados com tranquilidade no corpo."],
    ["Consigo confiar que, se algo der errado, vou encontrar um jeito de lidar.", "Confiar na própria capacidade de lidar com problemas reduz o peso da incerteza.", "Costuma ser difícil confiar que você daria conta se algo desse errado."],
    ["Peço garantias ou confirmo as coisas várias vezes para me sentir seguro.", "Buscar garantias dá alívio rápido, mas costuma aumentar a necessidade delas. Muita gente passa por isso.", "Você costuma se sentir seguro sem precisar conferir ou pedir garantias várias vezes."],
    ["Tenho momentos do dia em que a mente fica realmente quieta.", "Ter momentos de silêncio mental é um ótimo sinal de que a mente consegue descansar.", "A mente raramente fica quieta, nem nos momentos de descanso."],
    ["Notícias ruins ou o que vejo nas redes me deixam inquieto por muito tempo.", "Muita informação ruim mantém o alerta ligado. Dosar o consumo costuma ajudar.", "Você costuma absorver as notícias sem ficar inquieto por muito tempo."],
    ["Consigo ter pensamentos preocupantes sem me deixar dominar por eles.", "Observar o pensamento sem segui-lo é uma habilidade central em abordagens como a atenção plena.", "Quando um pensamento preocupante aparece, ele costuma tomar conta de você."]
  ],
  animo: [
    ["Coisas que antes me davam prazer perderam a graça.", "Perder o interesse no que antes agradava é um sinal importante do corpo e da mente. Vale prestar atenção nisso.", "Você ainda sente prazer nas coisas de que gosta."],
    ["Ainda consigo sentir prazer em coisas simples, como um café ou uma conversa.", "Sua capacidade de aproveitar o dia a dia está preservada, e isso protege o humor.", "Mesmo as coisas simples têm dado pouco prazer."],
    ["Tem sido difícil sair da cama e começar o dia.", "Começar o dia pesa quando o ânimo está baixo. Não é preguiça: é um cansaço que vem de dentro.", "Você acorda com alguma disposição para começar o dia."],
    ["Meu humor tem estado, na maior parte dos dias, estável e leve.", "Seu humor tem sustentado você, e isso é um bom ponto de apoio.", "Seu humor tem oscilado ou ficado pesado na maior parte dos dias."],
    ["Tenho me sentido para baixo quase todos os dias.", "Tristeza que dura semanas merece cuidado. Falar com um profissional de saúde ajuda a entender e aliviar.", "Os dias ruins existem, mas não são a regra para você."],
    ["Tenho vontade de fazer planos, mesmo que pequenos.", "Fazer planos mostra que você enxerga futuro, mesmo pequeno, e isso dá força.", "Planejar, mesmo coisas pequenas, tem parecido sem sentido ou cansativo."],
    ["Tudo parece exigir mais esforço do que deveria.", "Quando o ânimo cai, até tarefas simples parecem pesadas. É um sinal de que você precisa de cuidado.", "As tarefas do dia a dia têm um peso normal para você."],
    ["Quando algo bom acontece, consigo me animar de verdade.", "Você ainda reage às coisas boas, e isso é um sinal saudável de ânimo.", "Mesmo quando coisas boas acontecem, a alegria parece vir pela metade."],
    ["Tenho me sentido vazio ou sem emoção.", "A sensação de vazio pode ser a mente se protegendo do cansaço. Vale conversar com alguém sobre isso.", "Você consegue sentir suas emoções, tanto as boas quanto as difíceis."],
    ["Sinto que as coisas ainda podem melhorar.", "Esperança é um recurso poderoso: ela ajuda a atravessar as fases difíceis.", "Tem sido difícil acreditar que as coisas vão melhorar."],
    ["Tenho adiado coisas simples, como responder mensagens ou arrumar a casa, por falta de ânimo.", "Quando o ânimo cai, até o simples cansa. Isso pesa, mas não define quem você é.", "Mesmo tarefas simples costumam fluir sem muita resistência."],
    ["Tenho vontade de cuidar da minha aparência, da casa ou do meu espaço.", "Cuidar do que é seu costuma acompanhar um ânimo preservado.", "A vontade de cuidar de si e do espaço tem diminuído."],
    ["Meu apetite ou meu sono mudaram bastante nas últimas semanas.", "Mudanças em sono e apetite costumam acompanhar o humor. Se durarem, vale conversar com um profissional de saúde.", "Seu sono e seu apetite têm se mantido mais ou menos como sempre."],
    ["Tenho momentos em que rio ou me divirto de verdade.", "Rir e se divertir de verdade são sinais de que o prazer ainda está ao seu alcance.", "Rir ou se divertir de verdade tem acontecido pouco."],
    ["Tenho me sentido cansado e sem graça mesmo em fins de semana tranquilos.", "Cansaço que o descanso não alivia pode estar ligado ao humor, e não só ao corpo. Vale observar.", "O descanso costuma devolver a sua disposição."],
    ["Costumo ter vontade de ver amigos ou fazer programas, mesmo que às vezes eu precise me esforçar para ir.", "Querer estar com as pessoas ajuda o humor e é um bom sinal.", "Tem sido difícil ter vontade de sair ou encontrar pessoas."],
    ["Tenho me sentido mais irritado ou sensível do que o normal.", "Irritação e sensibilidade também podem ser sinais de que o ânimo não está bem.", "Seu humor tem estado mais estável do que sensível ou irritado."],
    ["Ainda tenho curiosidade por aprender ou descobrir coisas novas.", "Curiosidade é combustível do ânimo e mostra que a mente segue aberta.", "A curiosidade por coisas novas tem diminuído."],
    ["Sinto que perdi a vontade de cuidar de coisas que importam.", "Perder a vontade de cuidar do que importa é um sinal para observar, e vale conversar com alguém.", "Você ainda sente vontade de cuidar do que importa."],
    ["Meu corpo tem energia para se mexer, como caminhar ou me alongar.", "Ter energia para o movimento ajuda o humor e a disposição.", "Até mover o corpo tem parecido pesado e custoso."]
  ],
  carga: [
    ["Sinto que corro o dia inteiro e, mesmo assim, as coisas se acumulam.", "A rotina está maior do que o tempo que você tem. Isso gera cansaço e culpa, e não é falta de capacidade.", "Você costuma conseguir dar conta do que o dia pede."],
    ["Consigo escolher o que é prioridade e deixar o resto para depois sem culpa.", "Saber priorizar é uma habilidade que protege você do excesso.", "Priorizar é difícil, e tudo parece igualmente urgente."],
    ["Tenho dificuldade de dizer não quando me pedem mais coisas.", "Dizer sim demais costuma vir do medo de decepcionar. Mas cada sim aos outros pode ser um não a você.", "Você consegue dizer não quando precisa."],
    ["Meus dias têm momentos de calma, mesmo quando estão cheios.", "Ter pausas no meio da correria mostra que a sua rotina tem respiro.", "Mesmo nos dias cheios, quase não há pausas."],
    ["Termino o dia com a sensação de que não dei conta de tudo.", "A lista de tarefas quase nunca acaba, e isso passa a sensação de falha. A cobrança vem da carga, não de você.", "Você costuma terminar o dia com a sensação de ter feito o possível."],
    ["Costumo deixar uma folga na agenda para imprevistos.", "Folga na agenda é proteção: os imprevistos não viram crise.", "A agenda vive apertada, e qualquer imprevisto bagunça tudo."],
    ["Minha lista de pendências só cresce.", "Quando as pendências se acumulam, a mente cansa só de olhar para elas. Dividir em partes pequenas ajuda.", "Suas pendências estão sob controle."],
    ["Consigo descansar sem sentir que estou perdendo tempo.", "Você entende que descansar faz parte de produzir bem.", "Descansar costuma vir acompanhado de culpa."],
    ["Quase não sobra tempo para o que eu gosto de fazer.", "Quando só sobra obrigação, a vida perde a cor. Reservar um pequeno espaço para você faz diferença.", "Você consegue reservar tempo para o que gosta."],
    ["Quando o dia aperta, consigo reorganizar o que é essencial.", "Ajustar a rota sob pressão é uma habilidade valiosa.", "Quando o dia aperta, tudo parece embolar."],
    ["Costumo levar trabalho ou estudo para casa e para o fim de semana.", "Quando o trabalho invade o descanso, a mente não recarrega. Vale desenhar fronteiras.", "Você costuma separar bem o tempo de trabalho do tempo de descanso."],
    ["Sei dizer, no começo da semana, o que realmente precisa ser feito.", "Ter clareza do que é essencial reduz a sensação de caos.", "No começo da semana, tudo parece urgente e confuso."],
    ["Sinto que as pessoas esperam que eu dê conta de tudo.", "Expectativas altas, reais ou imaginadas, aumentam o peso. Conversar sobre limites ajuda.", "Você sente que os outros respeitam o que você consegue fazer."],
    ["Consigo pedir ajuda ou dividir tarefas quando estou apertado.", "Dividir a carga é uma forma inteligente de cuidar do seu limite.", "Pedir ajuda ou dividir tarefas costuma ser difícil."],
    ["Troco refeições, sono ou descanso por mais tempo de trabalho.", "Cortar o básico para render mais costuma cobrar a conta depois, em cansaço e irritação.", "Você costuma preservar sono e refeições mesmo em semanas puxadas."],
    ["Tenho pelo menos um horário da semana que é só meu.", "Ter um espaço só seu é um bom antídoto contra a sobrecarga.", "Quase nenhum horário da semana é só seu."],
    ["Sinto que estou sempre atrasado com alguma coisa.", "Viver com a sensação de atraso mantém o corpo em alerta. Rever prazos e prioridades pode aliviar.", "Você costuma estar em dia com o que precisa fazer."],
    ["Termino o dia com a sensação de ter feito o que era importante.", "Fechar o dia com a sensação de realização protege o humor.", "O dia costuma terminar com a sensação de que o importante ficou para trás."],
    ["Aceito tarefas novas antes mesmo de terminar as que já tenho.", "Acumular compromissos costuma vir da vontade de ajudar ou do medo de recusar. A conta chega depois.", "Você costuma fechar o que tem antes de aceitar algo novo."],
    ["Consigo planejar semanas mais leves depois de semanas muito pesadas.", "Alternar períodos intensos com períodos leves é o que permite a recuperação.", "Depois de uma semana pesada, a seguinte costuma ser igualmente pesada."]
  ],
  iniciativa: [
    ["Deixo para depois as tarefas difíceis, até o prazo apertar.", "Adiar costuma ser uma tentativa de fugir do desconforto da tarefa. Não é preguiça, e muita gente faz isso.", "Você costuma começar as tarefas difíceis antes de o prazo apertar."],
    ["Quando uma tarefa parece grande, consigo começar por um pedacinho.", "Dividir a tarefa em partes pequenas é uma das estratégias mais eficazes contra o adiamento.", "Tarefas grandes costumam paralisar antes de você conseguir começar."],
    ["Fico travado na hora de começar, mesmo sabendo que preciso.", "Saber o que fazer e não conseguir começar é muito comum. Costuma ser medo de errar ou cansaço.", "Quando você sabe o que precisa fazer, costuma conseguir começar."],
    ["Costumo começar o que preciso sem esperar ter vontade.", "Agir antes de a vontade chegar é um ótimo hábito. A motivação muitas vezes vem depois do começo.", "Você costuma esperar sentir vontade para começar."],
    ["Encontro outras coisas para fazer só para fugir da tarefa principal.", "Fugir para tarefas menores dá sensação de produtividade, mas adia o que pesa.", "Você costuma ir direto ao que precisa ser feito."],
    ["Divido o que preciso fazer em partes menores.", "Planejar em etapas reduz o medo de começar e deixa tudo mais leve.", "Você costuma encarar a tarefa inteira de uma vez, o que pode pesar."],
    ["Sinto culpa por adiar, mas mesmo assim adio de novo.", "A culpa piora o desconforto e alimenta o adiamento. Ser mais gentil consigo costuma ajudar.", "Quando percebe o adiamento, você costuma conseguir retomar."],
    ["Costumo terminar o que começo.", "Concluir o que começa mostra constância e dá sensação de realização.", "Muitas coisas ficam pela metade."],
    ["Tarefas pequenas ficam semanas esperando por mim.", "Pendências pequenas acumuladas ocupam espaço mental. Resolver uma por dia já alivia.", "Você costuma resolver as tarefas pequenas logo."],
    ["Consigo combinar prazos comigo mesmo e cumprir.", "Cumprir o que combina consigo constrói confiança em si mesmo.", "Os prazos que você mesmo coloca costumam ser deixados de lado."],
    ["Preciso de um prazo apertado para finalmente começar.", "A urgência vira combustível. Funciona às vezes, mas custa estresse e qualidade.", "Você costuma começar bem antes de o prazo apertar."],
    ["Tenho uma rotina simples que me ajuda a começar o dia com o pé direito.", "Rotinas reduzem a necessidade de decidir e facilitam começar.", "Começar o dia bem depende muito de sorte ou de humor."],
    ["Passo bastante tempo pesquisando ou planejando em vez de colocar a mão na massa.", "Planejar demais pode ser uma forma de adiar, porque parece produtivo sem o risco de errar.", "Depois de planejar o necessário, você costuma partir para a ação."],
    ["Quando erro no começo, consigo ajustar e continuar.", "Aceitar o erro inicial como parte do processo mantém você em movimento.", "Um erro no começo costuma fazer você parar ou desistir."],
    ["Abro o arquivo ou o material, olho e acabo fechando sem fazer nada.", "Abrir e fechar é sinal de que o primeiro passo ainda está grande demais. Reduzi-lo ajuda.", "Quando você abre o material, costuma conseguir avançar um pouco."],
    ["Tenho um lugar ou um horário que já me coloca no modo de trabalhar.", "Gatilhos de ambiente e de hora ajudam o cérebro a entrar no modo de fazer.", "Não há um lugar ou horário que ajude você a entrar no modo de trabalhar."],
    ["Tenho medo de começar porque o resultado não vai ficar bom o bastante.", "O medo de não ficar bom trava muita gente. Aceitar um primeiro rascunho imperfeito costuma destravar.", "Você costuma começar mesmo sabendo que o primeiro resultado será imperfeito."],
    ["Comemoro quando termino uma etapa, mesmo pequena.", "Reconhecer pequenas vitórias alimenta a motivação para a próxima etapa.", "As pequenas etapas concluídas costumam passar despercebidas."],
    ["Deixo tarefas desconfortáveis, como ligar ou resolver burocracias, para depois.", "O desconforto imediato vence o benefício futuro. Fazer a parte difícil primeiro ajuda.", "Você costuma resolver logo o que é desconfortável."],
    ["Costumo combinar um prazo com alguém para me manter no caminho.", "Compromissos com outras pessoas aumentam a chance de cumprir o que você planejou.", "Você costuma se organizar sozinho, sem combinar prazos com ninguém."]
  ],
  foco: [
    ["Troco de assunto ou de tela o tempo todo, mesmo sem querer.", "Sua atenção está sendo puxada em muitas direções. Isso é comum num mundo cheio de estímulos.", "Você consegue se manter no que escolheu fazer."],
    ["Consigo ficar um bom tempo em uma única tarefa.", "Sustentar a atenção é uma habilidade preciosa, e você a tem.", "É difícil permanecer muito tempo na mesma tarefa."],
    ["Perco o fio do que estava fazendo com facilidade.", "Perder o fio é sinal de uma mente sobrecarregada, não de falta de inteligência.", "Você costuma lembrar o ponto em que parou."],
    ["Quando estudo ou trabalho, consigo deixar as distrações de lado.", "Você sabe se proteger das distrações, o que melhora muito o rendimento.", "As distrações costumam vencer e tirar você do que estava fazendo."],
    ["Minha cabeça pula de um assunto para outro enquanto tento me concentrar.", "Uma mente muito agitada dificulta a concentração. Pausas e menos estímulos ajudam.", "Sua mente costuma ficar no assunto que você escolhe."],
    ["Consigo ler um texto longo até o fim sem me dispersar.", "Ler com profundidade exige atenção, e você a mantém.", "Textos longos costumam ser abandonados no meio."],
    ["Releio a mesma frase várias vezes porque a atenção foge.", "Quando a atenção foge, o conteúdo não fixa. Descansar e reduzir distrações costuma ajudar.", "Você costuma absorver o que lê de primeira."],
    ["Consigo voltar ao que fazia depois de uma interrupção.", "Retomar o foco depois de interrupções é uma habilidade que poupa muita energia.", "Depois de uma interrupção, é difícil recuperar o foco."],
    ["Tenho dificuldade de prestar atenção em conversas longas.", "A mente corre mais do que a conversa. Isso não é desinteresse: pode ser cansaço ou excesso de estímulos.", "Você consegue acompanhar conversas longas."],
    ["Quando me concentro, o tempo passa sem eu perceber.", "Esse envolvimento total tem nome, fluxo, e faz bem à mente.", "Mesmo concentrado, você nota cada minuto passando."],
    ["Pego o celular ou abro outra aba sempre que a tarefa fica difícil ou chata.", "Fugir do desconforto da tarefa é um jeito comum de a atenção escapar.", "Quando a tarefa fica difícil, você costuma permanecer nela."],
    ["Consigo organizar meu espaço para trabalhar com poucas distrações.", "Um ambiente organizado poupa muita energia de atenção.", "O espaço onde você trabalha costuma ser cheio de distrações."],
    ["Tenho dificuldade de assistir a um filme ou vídeo longo sem mexer em outra coisa.", "Dividir a atenção entre telas é muito comum, mas enfraquece a atenção sustentada.", "Você costuma assistir ao que escolheu do começo ao fim, sem se dividir."],
    ["Consigo me concentrar mesmo com algum barulho ao redor.", "Filtrar ruídos mostra uma boa capacidade de atenção seletiva.", "Qualquer barulho ao redor costuma tirar o seu foco."],
    ["Esqueço o que ia fazer quando me levanto ou troco de cômodo.", "Esquecimentos assim são comuns quando a mente está sobrecarregada ou dividida. Pausas e menos estímulos ajudam.", "Você costuma lembrar o que ia fazer ao mudar de lugar."],
    ["Consigo me manter atento em uma aula, reunião ou conversa até o fim.", "Atenção sustentada em momentos coletivos é uma habilidade valiosa.", "Em aulas, reuniões ou conversas longas, a atenção costuma se perder no meio."],
    ["Começo a ler um texto, mas minha mente vai para outro lugar.", "Ler com a mente em outro lugar é comum quando estamos cansados ou ansiosos.", "Quando lê, sua mente costuma ficar no texto."],
    ["Consigo dividir o dia em blocos de foco e blocos de descanso.", "Alternar foco e pausa respeita o jeito como a atenção funciona.", "Foco e descanso costumam se misturar ao longo do dia, sem separação clara."],
    ["Sinto uma pressa interna que me impede de ficar numa tarefa só.", "A pressa interna costuma ser sinal de agitação mental. Respirar e reduzir o ritmo ajuda.", "Você consegue ficar calmo em uma tarefa só."],
    ["Costumo terminar o que estava fazendo antes de passar para a próxima coisa.", "Terminar uma coisa de cada vez poupa atenção e dá sensação de controle.", "É comum deixar coisas pela metade para passar a outra."]
  ],
  telas: [
    ["Pego o celular quase sem perceber, mesmo quando estou fazendo algo importante.", "O gesto virou automático. Os aplicativos são desenhados para isso, então não é fraqueza sua.", "Você costuma escolher quando pegar o celular."],
    ["Consigo deixar o celular longe enquanto faço algo importante.", "Você cria espaço para a atenção sem interferências.", "Deixar o celular longe, mesmo por pouco tempo, costuma ser difícil."],
    ["Começo a ver um vídeo e acabo em vários outros sem querer.", "As plataformas são feitas para continuar. Reconhecer isso é o primeiro passo para escolher quando parar.", "Você costuma parar quando decide parar."],
    ["Costumo escolher o que vou ver, em vez de ficar rolando sem parar.", "Escolher o conteúdo devolve o controle do tempo a você.", "Você costuma rolar a tela sem escolher o que vê."],
    ["Rolo as redes mesmo sem estar gostando do que vejo.", "Rolar no automático cansa e raramente nutre. Muita gente faz isso.", "Você costuma sair das redes quando não está gostando."],
    ["Consigo ficar um tempo sem olhar o celular sem me sentir ansioso.", "Ficar longe da tela sem desconforto mostra uma relação mais livre com o celular.", "Ficar sem o celular costuma gerar ansiedade ou inquietação."],
    ["Me comparo com a vida que as pessoas mostram nas redes.", "As redes mostram recortes escolhidos. Comparar-se com eles costuma doer, e muita gente passa por isso.", "Você consegue ver as redes sem se comparar tanto."],
    ["Percebo quando o meu tempo de tela já passou do que eu queria.", "Perceber o excesso é metade do caminho para equilibrar.", "O tempo passa e você só percebe depois que já foi demais."],
    ["Uso o celular até tarde e isso atrapalha meu sono.", "A luz e o conteúdo da tela mantêm o cérebro em alerta. Um horário sem tela antes de dormir ajuda.", "Você costuma deixar a tela de lado a tempo de dormir bem."],
    ["Tenho horários ou lugares em que deixo o celular de lado.", "Limites simples como esses protegem a atenção e o descanso.", "O celular costuma estar com você em todos os momentos."],
    ["Olho o celular logo ao acordar, antes mesmo de levantar da cama.", "O primeiro estímulo do dia define o tom da atenção. Esse hábito é muito comum e pode ser mudado.", "Você costuma começar o dia sem olhar o celular logo de cara."],
    ["Consigo comer, conversar ou caminhar sem mexer no celular.", "Momentos sem tela ajudam a estar presente no que se faz.", "Mesmo em refeições e conversas, o celular costuma estar na mão."],
    ["Fico com a sensação de que estou perdendo algo se não olhar as redes.", "O medo de ficar de fora é alimentado pelas plataformas. Reconhecer isso diminui o poder dele.", "Ficar sem olhar as redes não gera a sensação de estar perdendo algo."],
    ["Já silenciei ou deixei de seguir algo que me fazia mal nas redes.", "Cuidar do que você consome é um passo importante para o bem-estar.", "Mesmo conteúdos que fazem mal costumam continuar no seu feed."],
    ["Vejo mensagens e notificações o tempo todo, mesmo em horários de descanso.", "Estar sempre disponível impede o descanso de verdade. Horários sem notificações ajudam.", "Você costuma ter horários em que não vê mensagens nem notificações."],
    ["Uso a tecnologia mais para o que eu quero do que para passar o tempo.", "Usar a tecnologia com intenção é a chave de uma relação saudável com ela.", "Muito do tempo de tela é para passar o tempo, sem uma intenção clara."],
    ["Já tentei reduzir o tempo de tela e não consegui.", "Reduzir o uso é difícil porque os aplicativos são feitos para prender. Mudar o ambiente ajuda mais do que força de vontade.", "Quando decide reduzir o tempo de tela, você costuma conseguir."],
    ["Quando uso IA ou busco respostas rápidas, ainda me esforço para pensar por conta própria.", "Usar ferramentas como apoio, e não no lugar do pensar, preserva o seu raciocínio.", "Costuma ser mais fácil pedir logo a resposta pronta do que pensar primeiro."],
    ["Sinto que o tempo nas telas me deixa mais cansado, mas continuo.", "Continuar mesmo cansado é o efeito dos estímulos contínuos. Perceber isso é o primeiro passo.", "Você costuma largar a tela quando percebe que está se cansando."],
    ["Tenho atividades fora da tela que me dão prazer de verdade.", "Ter prazer fora da tela equilibra o dia e protege o humor.", "Quase todo o seu lazer acontece na tela."]
  ],
  energia: [
    ["Sinto um cansaço que não passa nem depois de dormir.", "Cansaço que o sono não resolve pode indicar esgotamento. Vale prestar atenção e, se durar, buscar ajuda.", "Dormir costuma restaurar a sua energia."],
    ["Acordo com energia suficiente para o dia.", "Sua energia está dando conta da rotina, e isso é um bom sinal.", "Você costuma acordar já cansado."],
    ["No fim do dia, não tenho energia para mais nada.", "Quando tudo vai para as obrigações, sobra pouco para você. Isso é um sinal de limite.", "No fim do dia ainda sobra energia para algo de que você gosta."],
    ["Depois de um dia cheio, ainda me sobra energia para algo de que gosto.", "Ter energia para o que nutre é um sinal de equilíbrio.", "Depois de um dia cheio, quase nada sobra para você."],
    ["Tenho me sentido emocionalmente esgotado com o que faço.", "O esgotamento emocional é um dos sinais clássicos de burnout. Vale se cuidar antes de passar do limite.", "Você ainda se sente emocionalmente inteiro diante do que faz."],
    ["Consigo me recuperar depois de períodos puxados.", "Recuperar-se é a base da resiliência, e você consegue.", "Depois de períodos puxados, a recuperação demora e nunca é completa."],
    ["Tenho perdido a paciência com mais facilidade.", "Irritação fácil costuma vir de quem está no limite. Não significa que você seja uma pessoa difícil.", "Sua paciência tem estado como de costume."],
    ["Sinto que o que faço ainda vale a pena.", "Ver sentido no que faz protege contra o esgotamento.", "Tem sido difícil enxergar valor no que você faz."],
    ["Fico pensando no trabalho ou nos estudos mesmo nas folgas.", "Não conseguir desligar impede o descanso de verdade. Rituais de fim de dia ajudam.", "Nas folgas você consegue desligar."],
    ["Consigo me desligar do trabalho ou dos estudos quando termino.", "Desligar de verdade é o que permite recarregar.", "Mesmo depois de terminar, a cabeça continua nas obrigações."],
    ["Preciso de café ou de estímulos fortes para aguentar o dia.", "Depender de estímulos para render é um sinal de que a energia está baixa. Observe o sono e as pausas.", "Você costuma ter energia ao longo do dia sem depender de estímulos."],
    ["Meu corpo costuma me avisar a hora de descansar, e eu respeito.", "Respeitar os sinais do corpo evita chegar ao limite.", "Os sinais de cansaço do corpo costumam ser ignorados."],
    ["Tenho dores de cabeça, tensão muscular ou desconfortos que aumentam em semanas puxadas.", "O corpo guarda o estresse. Se os sintomas forem frequentes, vale conversar com um profissional de saúde.", "Seu corpo costuma suportar bem as semanas puxadas."],
    ["Dependo pouco de força de vontade para me manter ativo, porque minha rotina me sustenta.", "Rotinas que sustentam poupam energia e evitam o desgaste.", "Manter-se ativo costuma exigir muita força de vontade."],
    ["Fico mais impaciente com as pessoas por causa do cansaço.", "O cansaço diminui a tolerância. Não significa que você seja difícil: é um sinal para descansar.", "Mesmo cansado, você costuma manter a paciência."],
    ["Tenho pelo menos uma atividade que me recarrega, como caminhar, ouvir música ou ficar em silêncio.", "Saber o que te recarrega é uma ferramenta importante.", "Não está claro o que realmente recarrega as suas energias."],
    ["Sinto que o que antes eu fazia com facilidade agora me custa muito.", "Quando o que era fácil fica pesado, é um sinal de desgaste. Vale rever a carga e o descanso.", "O que você fazia com facilidade segue parecendo leve."],
    ["Tenho dormido o suficiente na maior parte da semana.", "Dormir bem é a base da energia e da regulação emocional.", "O sono tem sido insuficiente na maior parte da semana."],
    ["Me sinto distante das pessoas e das tarefas, como se estivesse no automático.", "O distanciamento é um dos sinais clássicos de esgotamento. Vale conversar sobre isso.", "Você se sente presente nas pessoas e nas tarefas."],
    ["Depois de um fim de semana de descanso, volto com disposição.", "Recuperar-se nos intervalos é o que sustenta o ritmo.", "Mesmo depois do descanso, a segunda-feira começa cansada."]
  ],
  vinculos: [
    ["Ultimamente tenho preferido ficar na minha a procurar companhia.", "Às vezes é descanso, às vezes é proteção, e às vezes vira solidão. Vale observar como você se sente depois.", "Você ainda busca companhia com frequência."],
    ["Tenho alguém de confiança com quem posso conversar sobre o que sinto.", "Ter com quem falar de verdade é um dos maiores protetores da saúde emocional.", "Falta alguém com quem você possa se abrir."],
    ["Tenho evitado responder mensagens e convites.", "Quando a energia está baixa, responder pode parecer pesado. Um contato simples já reabre a porta.", "Você costuma responder às pessoas."],
    ["Mantenho contato com as pessoas que importam para mim.", "Cuidar dos vínculos é cuidar de você.", "O contato com quem importa tem ficado distante."],
    ["Passo dias inteiros sem conversar de verdade com ninguém.", "A falta de conversas reais pesa mais do que parece. Pequenos contatos diários já ajudam.", "Você costuma ter conversas de verdade durante a semana."],
    ["Sinto que as pessoas por perto me entendem.", "Sentir-se compreendido traz segurança e alívio.", "Mesmo perto das pessoas, você se sente pouco compreendido."],
    ["Mesmo cercado de pessoas, às vezes me sinto sozinho.", "Solidão não é estar sozinho: é sentir falta de conexão de verdade. Muita gente passa por isso.", "Quando está com pessoas, você se sente acompanhado."],
    ["Quando preciso de ajuda, sei a quem pedir.", "Saber a quem recorrer é uma rede de proteção importante.", "Na hora de precisar de ajuda, não está claro a quem recorrer."],
    ["Evito falar do que sinto para não incomodar.", "Guardar tudo para si costuma pesar. Quem gosta de você, em geral, quer saber.", "Você consegue falar do que sente."],
    ["Me sinto à vontade para ser eu mesmo com as pessoas.", "Ser você mesmo diante dos outros é a base de relações saudáveis.", "Com as pessoas, você costuma sentir que precisa se esconder."],
    ["Quando recebo um convite, penso mais nos motivos para recusar do que para aceitar.", "Recusar costuma ser uma forma de se proteger do cansaço ou do desconforto. Vale observar se está virando regra.", "Você costuma pensar nos motivos para aceitar convites."],
    ["Tenho pessoas com quem posso rir de coisas simples.", "Leveza compartilhada fortalece os laços e protege o humor.", "Falta alguém com quem rir de coisas simples."],
    ["Sinto que ninguém sentiria muito a minha falta se eu sumisse por uns dias.", "Essa sensação dói e merece atenção. Um contato pequeno pode mostrar que você importa mais do que imagina.", "Você sente que as pessoas notariam e se importariam com a sua ausência."],
    ["Dou e recebo carinho, atenção ou apoio com certa frequência.", "Trocar cuidado é um dos pilares do bem-estar.", "A troca de carinho e apoio tem sido rara."],
    ["Evito pedir ajuda porque sinto que seria um peso para os outros.", "Muita gente pensa assim. Quem gosta de você, em geral, prefere ser chamado a ficar sem saber.", "Você consegue pedir ajuda sem sentir que está pesando."],
    ["Tenho um grupo, uma comunidade ou uma atividade em que me sinto parte.", "Pertencer a algo maior do que você protege contra a solidão.", "Você não sente que faz parte de nenhum grupo ou comunidade."],
    ["As conversas que tenho são, em geral, superficiais.", "Conversas só de superfície deixam um vazio. Pequenos passos de abertura aprofundam a relação.", "Você costuma ter conversas em que fala de verdade sobre o que importa."],
    ["Consigo me reaproximar de alguém depois de um desentendimento.", "Reparar uma relação depois de um conflito mostra maturidade e fortalece o vínculo.", "Depois de um desentendimento, costuma ser difícil se reaproximar."],
    ["Sinto saudade de pessoas que deixei de ver e não sei como retomar o contato.", "Retomar um contato pode ser mais simples do que parece: uma mensagem sincera já abre a porta.", "Você mantém ou retoma contato com facilidade."],
    ["Tenho alguém que me ligaria ou apareceria se eu estivesse mal.", "Saber que alguém estaria ali é uma rede de proteção importante.", "Não está claro quem estaria ao seu lado numa hora difícil."]
  ],
  autocritica: [
    ["Quando erro, me critico com muita dureza.", "A autocrítica dura costuma vir da tentativa de não errar de novo. Mas acaba cansando e travando.", "Quando erra, você costuma ser razoável consigo mesmo."],
    ["Quando algo dá errado, penso no que posso ajustar em vez de me culpar.", "Olhar para o que dá para ajustar é uma forma saudável de aprender com o erro.", "Quando algo dá errado, a culpa costuma ser a primeira reação."],
    ["Sinto que nunca faço o suficiente.", "Essa sensação de insuficiência é comum e costuma vir de padrões muito altos.", "Você costuma sentir que o que faz já é suficiente."],
    ["Consigo reconhecer meu esforço mesmo quando o resultado não sai como eu queria.", "Valorizar o esforço mantém a motivação viva.", "Se o resultado não vem como esperado, seu esforço quase não conta."],
    ["Fico remoendo um erro por muito tempo.", "Remoer o erro é a mente tentando evitar que ele se repita, mas costuma só machucar.", "Depois de um erro, você segue adiante sem remoer."],
    ["Falo comigo como falaria com um amigo querido.", "Tratar a si mesmo com gentileza é o que a psicologia chama de autocompaixão.", "Você fala consigo de um jeito mais duro do que falaria com um amigo."],
    ["Me comparo com os outros e saio perdendo.", "A comparação costuma colocar o melhor dos outros contra o seu pior. Ela dói e distorce.", "Você consegue olhar para a sua trajetória sem tanta comparação."],
    ["Consigo aceitar um elogio sem desconfiar dele.", "Aceitar elogios é sinal de que você reconhece o próprio valor.", "Elogios costumam ser recebidos com desconfiança."],
    ["Pensamentos de que não sou bom o bastante aparecem com frequência.", "Esses pensamentos parecem verdade, mas são pensamentos. Notá-los já tira um pouco da força deles.", "Esses pensamentos aparecem pouco para você."],
    ["Mesmo quando erro, continuo me sentindo uma pessoa de valor.", "Separar o erro do valor pessoal é um dos pilares de uma autoestima saudável.", "Um erro costuma abalar o quanto você se valoriza."],
    ["Evito tentar coisas novas por medo de não ser bom nelas.", "O medo de não ser bom limita o que você pode viver. Começar sendo iniciante é permitido.", "Você topa tentar coisas novas, mesmo sem ser bom nelas de início."],
    ["Consigo rir de mim mesmo sem me diminuir.", "Rir de si sem se rebaixar mostra segurança e leveza.", "Rir de si mesmo costuma vir acompanhado de se diminuir."],
    ["Quando alguém me elogia, penso logo em tudo o que ainda falta.", "Desviar do elogio é um jeito de se proteger. Aceitar um agradecimento simples é um exercício.", "Você consegue receber um elogio sem logo apontar o que falta."],
    ["Sei dizer, sem exagero, o que eu faço bem.", "Reconhecer os próprios pontos fortes sem se achar superior é a base de uma autoestima saudável.", "Costuma ser difícil dizer o que você faz bem."],
    ["Sinto vergonha de erros que cometi há muito tempo.", "A vergonha guarda o erro por mais tempo do que ele merece. Compartilhar com alguém de confiança alivia.", "Erros antigos já não pesam muito para você."],
    ["Quando alguém que eu amo erra, eu o trato com mais gentileza do que me trato.", "Esse é um sinal: você já sabe ser gentil, falta aplicar isso a si mesmo.", "Você costuma ser tão duro com os outros quanto é consigo."],
    ["Sinto que preciso provar o meu valor o tempo todo.", "Precisar provar o valor cansa e nunca basta. O seu valor não depende de desempenho.", "Você não sente a necessidade de provar o seu valor o tempo todo."],
    ["Aceito que posso ser bom em algumas coisas e não em outras.", "Aceitar limites e talentos juntos é maturidade.", "Não ser bom em algo costuma parecer um defeito grave."],
    ["Quando algo sai errado, pensamentos como “eu estraguei tudo” aparecem.", "Pensar em termos de tudo ou nada aumenta o peso do erro. Descrever o que aconteceu, sem generalizar, ajuda.", "Quando algo sai errado, você costuma ver o erro do tamanho que ele tem."],
    ["Tenho paciência comigo mesmo quando estou aprendendo algo.", "A paciência com o próprio processo ajuda a aprender melhor.", "Quando está aprendendo, a cobrança por resultados rápidos costuma ser grande."]
  ],
  direcao: [
    ["Sinto que estou sem uma direção clara neste momento da vida.", "Sentir-se sem rumo é comum em fases de mudança e não é um defeito seu.", "Você tem uma noção de para onde quer ir."],
    ["Sei qual é o próximo passo que faz sentido para mim agora.", "Ver o próximo passo é suficiente: o caminho inteiro não precisa estar claro.", "O próximo passo não está claro para você agora."],
    ["Muitas vezes não vejo sentido no que estou fazendo.", "Perder o sentido costuma ser sinal de que algo importa e está sendo deixado de lado.", "Você costuma enxergar sentido no que faz."],
    ["Consigo ligar o que faço hoje a algo que importa para mim.", "Conectar o dia a dia a um valor dá força nos dias difíceis.", "O que você faz hoje parece solto, sem ligação com o que importa."],
    ["Faço as coisas mais por obrigação do que por vontade.", "Viver só no tenho que desgasta. Incluir pequenos quero faz diferença.", "Muito do que você faz vem de vontade própria."],
    ["Tenho objetivos que me animam.", "Objetivos que animam dão energia e direção.", "Falta algo à frente que realmente anime você."],
    ["Sinto que estou só levando a vida, sem escolher o caminho.", "Viver no automático é comum. Fazer uma escolha pequena e consciente já muda o rumo.", "Você sente que escolhe para onde vai."],
    ["Sei o que é importante para mim, mesmo quando não está fácil.", "Conhecer seus valores é uma bússola para as decisões.", "Nem sempre está claro o que é importante para você."],
    ["Tenho a sensação de que o tempo passa e eu não sigo para lugar nenhum.", "Essa sensação de estagnação pesa. Um pequeno passo concreto costuma quebrá-la.", "Você sente que está avançando, mesmo devagar."],
    ["Acredito que meus esforços de hoje constroem algo para o futuro.", "Ver o esforço de hoje como investimento dá sentido ao cansaço.", "O seu esforço de hoje parece não levar a lugar nenhum."],
    ["Tenho dificuldade de decidir porque nenhuma opção parece a certa.", "Sem clareza do que importa, toda escolha parece arriscada. Voltar aos valores ajuda a decidir.", "Você costuma conseguir decidir quando precisa escolher."],
    ["Tenho pessoas ou referências que me inspiram a seguir um caminho.", "Inspiração é um bom mapa: mostra possibilidades antes de você chegar lá.", "Falta alguém ou algo que inspire o seu caminho."],
    ["Já não sei bem o que quero para o meu futuro.", "É comum em fases de mudança. Experimentar pequenos passos ajuda a descobrir.", "Você tem uma ideia do que quer para o seu futuro."],
    ["Consigo dizer não a oportunidades que não combinam com o que eu quero.", "Saber recusar o que não combina é um sinal de clareza.", "Costuma ser difícil recusar o que não combina com o que você quer."],
    ["Sinto que sigo o caminho que outras pessoas esperam de mim.", "Viver as expectativas dos outros pode esvaziar o sentido. Perguntar “o que eu quero?” é um bom começo.", "O caminho que você segue é, em boa parte, escolha sua."],
    ["Tenho metas de curto prazo que me mantêm em movimento.", "Metas pequenas e próximas dão direção e sensação de avanço.", "Falta algo próximo em que se apoiar para seguir."],
    ["Tenho a sensação de que a vida é uma sequência de obrigações.", "Quando só existem obrigações, a vida perde a cor. Incluir pequenos desejos muda o clima.", "Além das obrigações, existe espaço para o que você deseja."],
    ["Faço, de vez em quando, coisas que me conectam ao que é importante para mim.", "Ações pequenas alinhadas aos valores sustentam o sentido no dia a dia.", "Há pouco no seu dia a dia que se conecte ao que é importante para você."],
    ["Comparo o meu caminho com o dos outros e sinto que estou atrasado.", "Cada trajetória tem seu ritmo. A comparação costuma esquecer o que você viveu e aprendeu.", "Você consegue olhar o seu caminho sem sentir que está atrasado."],
    ["Quando tenho dúvida sobre o caminho, consigo conversar com alguém e organizar as ideias.", "Falar sobre as dúvidas com alguém de confiança ajuda a enxergar opções.", "Quando há dúvidas sobre o caminho, costuma ser difícil organizar as ideias, mesmo conversando."]
  ],
};

// Nos eixos de posição ímpar a ordem do par é invertida, para as rodadas não ficarem
// todas "pesadas" ou todas "leves" de uma vez.
const BANCO = Object.fromEntries(Object.entries(TEXTOS).map(([eixo, itens], i) => {
  const lista = [];
  for (let n = 0; n < itens.length; n += 2) {
    const par = [["a", ...itens[n]], ["b", ...itens[n + 1]]];
    lista.push(...(i % 2 === 0 ? par : par.reverse()));
  }
  return [eixo, lista];
}));

export const AFIRMACOES = Array.from({ length: 20 }, (_, rodada) => rodada).flatMap(rodada =>
  ORDEM_EIXOS.map(eixo => {
    const [lado, texto, concordo, discordo] = BANCO[eixo][rodada];
    return { id: `${eixo}-${rodada + 1}`, eixo, lado, texto, concordo, discordo };
  })
);
