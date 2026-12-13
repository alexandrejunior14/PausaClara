// Páginas institucionais: Sobre, Metodologia, Termos de uso, Privacidade e Créditos.
import { EIXOS } from "../../data/eixos.js";
import { MODOS } from "../../data/afirmacoes.js";
import { PROJETO } from "../../data/projeto.js";
import { escapeHTML } from "../utils.js";

const secao = (titulo, ...paragrafos) => `
  <section class="pagina-secao">
    <h2>${titulo}</h2>
    ${paragrafos.map(p => (p.startsWith("<") ? p : `<p>${p}</p>`)).join("")}
  </section>`;

const pagina = (kicker, titulo, lead, corpo) => `
  <article class="pagina">
    <p class="hero-kicker">${kicker}</p>
    <h1 class="section-title">${titulo}</h1>
    <p class="section-lead">${lead}</p>
    ${corpo}
  </article>`;

const PAGINAS = {
  sobre: () => pagina("PROJETO", "Sobre o Pausa Clara",
    "Um espaço educativo para observar o seu momento e estudar temas do cotidiano com calma.",
    [
      secao("O que é",
        `O Pausa Clara é um projeto integrador do ${escapeHTML(PROJETO.instituicao)} que reúne duas ferramentas: as <strong>Perguntas guiadas</strong> e o <strong>Mapa neural</strong>.`),
      secao("Perguntas guiadas",
        "Você responde a afirmações em uma escala de “discordo totalmente” a “concordo totalmente”. As respostas posicionam o seu momento em 10 eixos de tendência, um para cada tema do Mapa neural, como ânimo, preocupação, foco e vínculos. O resultado é um espelho do que você marcou, em linguagem simples."),
      secao("Mapa neural",
        "Um conjunto de temas de estudo, como ansiedade, foco, solidão e propósito, com textos, estudiosos, livros, filmes e frases. Serve para entender melhor o que aparece no seu perfil."),
      secao("O que o Pausa Clara não é",
        "Não é diagnóstico, terapia nem instrumento psicológico validado, e não substitui a avaliação de um profissional de saúde. Se você está sofrendo, o CVV atende pelo 188, 24 horas, de graça. Em risco imediato, ligue 192 (SAMU)."),
      secao("Inspiração",
        "A forma de apresentar resultados em eixos foi inspirada no 12 Axes, um teste de ideologia política. O Pausa Clara não tem relação com ele e trata de outro assunto.")
    ].join("")),

  metodologia: () => pagina("PROJETO", "Metodologia",
    "Como as afirmações viram um perfil, e quais são os limites desse perfil.",
    [
      secao("Escala de respostas",
        "Cada afirmação é respondida de -100% (discordo totalmente) a +100% (concordo totalmente), por uma barra ou por sete botões: discordo totalmente, discordo, discordo parcialmente, neutro, concordo parcialmente, concordo e concordo totalmente. Há " + ["um", "dois", "três", "quatro"][MODOS.length - 1] + " tamanhos de rodada: " +
        MODOS.map(m => `${m.selo.toLowerCase()} (${m.total})`).join(", ") + ". Todos cobrem os 10 eixos de forma equilibrada: quanto mais afirmações, mais precisa fica a leitura."),
      secao("Cálculo dos eixos",
        "Cada afirmação pertence a um eixo e puxa para um dos dois lados dele. Concordar empurra o eixo para o lado da afirmação; discordar empurra para o lado oposto, na proporção da resposta. Cada eixo tem afirmações dos dois lados para que marcar tudo igual não distorça o resultado. A posição final de cada eixo vai de 0 a 100, e o meio (50) significa equilíbrio."),
      secao("Panorama e perfil",
        "Os 10 eixos se agrupam em 4 áreas (mente, energia e rotina, ânimo e rumo, relações e telas), e a visão geral é a média de todos os eixos. O perfil mostrado é o que mais combina com os 10 eixos juntos, comparados com 36 perfis de referência, e não aquele que sai de um único eixo extremo. O resultado explica em quais eixos o perfil combina, em quais ele difere e quais eixos são muito fortes e merecem atenção à parte."),
      secao("Níveis",
        "A porcentagem mostrada é a força do lado dominante: 50% é o meio e 100% é o extremo. Perto do meio o eixo aparece como “equilibrado”; depois disso a tendência é leve, moderada ou forte, conforme a distância do meio."),
      secao("Os 10 eixos",
        `<ul class="pagina-lista">${EIXOS.map(e => `<li><strong>${escapeHTML(e.nome)}</strong> (${escapeHTML(e.ladoA)} ↔ ${escapeHTML(e.ladoB)}): ${escapeHTML(e.descricao || "")}</li>`).join("")}</ul>`),
      secao("Limites",
        "As afirmações foram escritas para este projeto a partir de conceitos da psicologia e não formam um instrumento validado cientificamente. O resultado reflete o seu momento, não a sua personalidade, e pode mudar de uma semana para outra. Quando vários eixos aparecem muito no lado mais pesado, o site mostra um lembrete do CVV (188). Esse limite é uma escolha simples do projeto.")
    ].join("")),

  termos: () => pagina("PROJETO", "Termos de uso",
    "Regras simples para usar o Pausa Clara. Texto-modelo de um projeto acadêmico.",
    [
      secao("1. Aceitação", "Ao usar o site você concorda com estes termos. Se não concordar, não use o site."),
      secao("2. Finalidade", "O conteúdo é educativo e reflexivo. Os resultados não são diagnóstico, laudo, aconselhamento médico ou psicológico."),
      secao("3. Sua responsabilidade", "Decisões sobre saúde devem ser tomadas com profissionais qualificados. Em situação de crise, procure ajuda imediata: CVV 188 ou SAMU 192."),
      secao("4. Conteúdo e fontes", "Os textos foram elaborados pela equipe do projeto com base nas obras citadas, mas podem conter imprecisões. Confira as fontes originais antes de usá-las em trabalhos acadêmicos."),
      secao("5. Disponibilidade", "O site é um protótipo oferecido como está, sem garantia de funcionamento contínuo, e pode mudar ou sair do ar sem aviso."),
      secao("6. Links e imagens de terceiros", "Fotos e referências pertencem aos seus respectivos autores e detentores de direitos. Veja a página de Créditos."),
      secao("7. Alterações", "Estes termos podem ser atualizados. O uso continuado indica concordância com a versão em vigor.")
    ].join("")),

  privacidade: () => pagina("PROJETO", "Privacidade",
    "O que o Pausa Clara guarda, onde guarda e como você apaga. Texto-modelo de um projeto acadêmico.",
    [
      secao("O que fica no seu navegador",
        "Suas respostas, o histórico das últimas rodadas, e a preferência de tema claro ou escuro ficam salvos apenas neste navegador (armazenamento local). Elas não são enviadas a nenhum servidor do projeto."),
      secao("O que não coletamos",
        "Não há cadastro, login, anúncios nem ferramentas de análise de comportamento, e o site não usa cookies de rastreamento."),
      secao("Serviços de terceiros",
        "Para funcionar, o site se conecta ao Firebase (Google), que fornece os textos dos temas e os scripts necessários. Nessa conexão, o serviço recebe dados técnicos comuns de navegação, como o endereço IP, conforme a política dele. As fotos, capas e pôsteres ficam armazenados no próprio projeto, sem consultas a outros sites."),
      secao("Como apagar seus dados",
        "O botão “Recomeçar rodada” apaga as respostas da rodada atual. Para remover tudo, incluindo histórico e preferências, limpe os dados do site nas configurações do seu navegador."),
      secao("Seus direitos",
        "Como o projeto não mantém dados pessoais em servidor próprio, não há registro seu para consultar ou corrigir. A Lei Geral de Proteção de Dados (Lei 13.709/2018) continua valendo para qualquer dado pessoal tratado por serviços de terceiros.")
    ].join("")),

  creditos: () => pagina("PROJETO", "Créditos",
    "De onde vêm as imagens, os textos e as ferramentas do projeto.",
    [
      secao("Fotos dos estudiosos",
        "As fotos ficam armazenadas no projeto. Cada foto exibida traz o link “Foto: …” para a página de origem, onde ficam o autor e a licença. Quando não há foto, o site mostra as iniciais."),
      secao("Capas de livros e filmes",
        "As capas de livros e os pôsteres de filmes ficam armazenados no projeto e vieram, em geral, do Open Library, da Wikipédia e de sites de editoras. Pertencem aos seus detentores de direitos e aparecem apenas para identificar a obra, com finalidade educativa. Quando não há capa, o site gera uma ilustração com título e autor."),
      secao("Textos",
        "Elaborados pela equipe do projeto a partir das obras e referências listadas em cada estudo. Citações são traduções livres e devem ser conferidas nas fontes."),
      secao("Inspiração visual",
        "Estrutura de resultados em eixos inspirada no 12 Axes."),
      secao("Tecnologias",
        "HTML, CSS e JavaScript puro, com Firebase Firestore para os textos dos temas.")
    ].join(""))
};

export const htmlPagina = id => (PAGINAS[id] || PAGINAS.sobre)();
