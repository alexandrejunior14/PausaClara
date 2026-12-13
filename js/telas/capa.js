// Página inicial (capa), inspirada na estrutura do 12 Axes.
import { EIXOS } from "../../data/eixos.js";
import { FAQ } from "../../data/faq.js";
import { ui, estado, rodadaConcluida, ultimoResultado } from "../estado.js";
import { escapeHTML } from "../utils.js";

// Exemplo ilustrativo (dados fictícios) mostrado no cartão do topo.
const EXEMPLO = { foco: 22, energia: 28, carga: 32, preocupacao: 40, vinculos: 66, direcao: 72 };

function htmlExemplo() {
  const linhas = EIXOS.filter(e => e.id in EXEMPLO).map(e => {
    const posB = EXEMPLO[e.id] ?? 50;
    const forca = posB >= 50 ? posB : 100 - posB;
    return `
      <div class="ex-linha">
        <span class="ex-nome">${escapeHTML(e.nome)}</span>
        <span class="ex-barra"><i style="margin-left:${Math.min(posB, 50)}%; width:${Math.abs(posB - 50)}%"></i></span>
        <span class="ex-pct">${forca}%</span>
      </div>`;
  }).join("");

  return `
    <div class="exemplo" aria-hidden="true">
      <p class="exemplo-rotulo"><span></span>EXEMPLO DE RESULTADO (DADOS FICTÍCIOS)</p>
      <div class="exemplo-pilha">
        <div class="ex-carta ex-fundo-1"></div>
        <div class="ex-carta ex-fundo-2"></div>
        <div class="ex-carta ex-principal">
          <div class="ex-topo"><b>pausa<span>clara</span></b><i></i><em>MEU RESULTADO</em></div>
          <p class="ex-kicker">MOMENTO ATUAL</p>
          <p class="ex-titulo">Pesando: foco, energia e carga</p>
          <div class="ex-painel">
            <p class="ex-painel-titulo">SEUS EIXOS</p>
            ${linhas}
          </div>
          <div class="ex-painel ex-temas">
            <p class="ex-painel-titulo">TEMAS PARA ESTUDAR</p>
            <span>Foco e Atenção</span><span>Burnout</span><span>Sobrecarga</span>
          </div>
          <p class="ex-rodape">EXEMPLO ILUSTRATIVO</p>
        </div>
      </div>
    </div>`;
}

export function htmlCapa() {
  return `
    <section class="capa-hero capa-bloco" id="inicio-capa">
      <div class="capa-hero-texto">
        <h1 class="capa-titulo">Você sabe mesmo o que está <span class="acento">pesando</span> no seu dia?</h1>
        <p class="capa-lead">
          Em poucos minutos, veja para qual lado o seu momento está puxando em 10 áreas da vida e
          explore estudos sobre ansiedade, foco, solidão, propósito e mais. Não é diagnóstico:
          é um espelho para você se entender melhor.
        </p>
        <div class="hero-actions">
          <button class="btn-grande" type="button" data-ir="#/perguntas">Descobrir meu perfil →</button>
          <button class="btn-grande btn-contorno" type="button" data-secao="eixos">Ver os 10 eixos</button>
        </div>
        <ul class="capa-tags">
          <li>Gratuito</li><li>Anônimo</li><li>Sem cadastro</li><li>Resultado imediato</li>
        </ul>
      </div>
      ${htmlExemplo()}
    </section>

    <section class="capa-escura" id="como-funciona">
      <div class="capa-bloco">
        <h2 class="capa-h2">Como funciona o Pausa Clara</h2>
        <p class="capa-sublead">
          Você responde a afirmações simples sobre o seu dia, o Pausa Clara calcula onde você
          está em cada eixo e indica temas para estudar.
        </p>
        <div class="passos">
          <article>
            <span>01</span>
            <h3>Responda às afirmações</h3>
            <p>Concorde ou discorde de frases sobre ânimo, preocupação, energia, foco, vínculos e mais. Escolha entre 60, 120 ou 200 afirmações e responda por botões ou por uma barra de −100% a +100%.</p>
          </article>
          <article>
            <span>02</span>
            <h3>Veja seus 10 eixos</h3>
            <p>Cada resposta posiciona você entre dois lados de cada eixo, como “Disperso” ou “Focado”.</p>
          </article>
          <article>
            <span>03</span>
            <h3>Explore o Mapa neural</h3>
            <p>Receba temas ligados ao seu perfil e leia estudos com estudiosos, livros, filmes e frases.</p>
          </article>
        </div>
      </div>
    </section>

    <section class="capa-bloco capa-secao" id="eixos">
      <h2 class="capa-h2">O que significa cada eixo?</h2>
      <p class="capa-sublead capa-sublead-claro">Dez dimensões do seu dia a dia, cada uma entre dois lados. Nenhum lado é “certo”: eles descrevem para onde o seu momento está puxando.</p>
      <div class="eixos-grid">
        ${EIXOS.map((e, i) => {
          const tema = ui.temas.find(t => t.id === e.topicId);
          return `
          <article class="eixo-card">
            <h3><span class="eixo-num">0${i + 1}</span> ${escapeHTML(e.nome)}</h3>
            <p class="eixo-polos">${escapeHTML(e.ladoA)} <i>↔</i> ${escapeHTML(e.ladoB)}</p>
            <p class="eixo-desc">${escapeHTML(e.descricao || "")}</p>
            ${tema ? `<button class="text-button" type="button" data-ir="#/tema/${escapeHTML(tema.id)}">Ler sobre ${escapeHTML(tema.titulo)} →</button>` : ""}
          </article>`;
        }).join("")}
      </div>
    </section>

    <section class="capa-bloco capa-secao" id="temas">
      <h2 class="capa-h2">Mapa neural: estudo de ${ui.temas.length} temas</h2>
      <p class="capa-sublead capa-sublead-claro">Textos, estudiosos, livros, filmes e frases sobre temas do cotidiano. Abra o que fizer sentido para você.</p>
      <div class="temas-grid">
        ${ui.temas.map(t => `
          <button class="tema-card" type="button" data-ir="#/tema/${escapeHTML(t.id)}">
            <span class="tema-cat">${escapeHTML(t.categoria || "")}</span>
            <strong>${escapeHTML(t.titulo)}</strong>
          </button>`).join("")}
      </div>
      <div class="hero-actions">
        <button class="btn-grande btn-contorno" type="button" data-ir="#/mapa">Abrir o Mapa neural</button>
      </div>
    </section>

    <section class="capa-bloco capa-faq" id="faq">
      <div class="faq-intro">
        <h2 class="capa-h2">Perguntas frequentes</h2>
        <p class="capa-sublead capa-sublead-claro">Tudo o que as pessoas costumam perguntar antes de começar.</p>
      </div>
      <div class="faq-lista">
        ${FAQ.map(f => `
          <details class="faq-item">
            <summary>${escapeHTML(f.p)}</summary>
            <p>${escapeHTML(f.r)}</p>
          </details>`).join("")}
      </div>
    </section>
  `;
}

// Faixa do topo da capa: continuar uma rodada em andamento ou rever o resultado salvo.
function faixa(titulo, texto, pct, botoes) {
  return `
    <section class="retomar" aria-label="Sua rodada">
      <div class="retomar-texto">
        <h2>${escapeHTML(titulo)}</h2>
        <p>${escapeHTML(texto)}</p>
        <div class="retomar-barra"><i style="width:${pct}%"></i></div>
      </div>
      <div class="retomar-botoes">${botoes}</div>
    </section>`;
}

export function htmlRetomar() {
  if (rodadaConcluida()) {
    const ultimo = ultimoResultado();
    return faixa("Seu resultado está salvo",
      `${ultimo ? ultimo.titulo + ". " : ""}Suas respostas estão guardadas neste navegador.`, 100,
      '<button class="btn-claro" type="button" data-ir="#/resultado">Ver resultado →</button><button class="btn-contorno-claro" type="button" data-acao="recomecar">Nova rodada</button>');
  }
  const respondidas = Object.keys(estado.respostas).length;
  if (estado.total && respondidas > 0) {
    return faixa("Continue de onde parou",
      `Você já respondeu ${respondidas} de ${estado.total} afirmações. Suas respostas estão guardadas neste navegador.`,
      Math.round((respondidas / estado.total) * 100),
      '<button class="btn-claro" type="button" data-ir="#/perguntas">Continuar →</button><button class="btn-contorno-claro" type="button" data-acao="recomecar">Começar de novo</button>');
  }
  return "";
}
