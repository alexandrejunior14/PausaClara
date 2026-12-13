// Tela de resultado: eixos, o que pesa/ajuda, temas, estudiosos, livros, filmes e primeiros passos.

import { ui, estado, lerHistorico } from "../estado.js";
import { escapeHTML } from "../utils.js";
import { carregarFotos } from "../fotos.js";
import { carregarCapas } from "../capas.js";
import { htmlEstudioso, htmlLivro, htmlFilme } from "./componentes.js";
import { textoDoValor } from "../../data/afirmacoes.js";


function formatarData(iso) {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? "" : d.toLocaleDateString("pt-BR", { day: "2-digit", month: "short", year: "numeric" });
}

// ---------- Gráfico de eixos (limpo): nome, valor, trilho e os dois lados ----------
function htmlEixo(e, i) {
  const neutro = e.lado === null;
  const valor = neutro ? "Equilibrado" : `${e.forca}% ${e.rotuloDominante}`;
  return `
    <div class="eixo-res ${neutro ? "is-neutro" : ""}" style="--cor: var(--c${i % 10});">
      <div class="eixo-res-topo">
        <span class="eixo-res-nome">${escapeHTML(e.nome)}</span>
        <span class="eixo-res-valor">${escapeHTML(valor)}</span>
      </div>
      <div class="eixo-res-trilho" role="img" aria-label="${escapeHTML(`${e.nome}: ${valor}`)}">
        <i class="eixo-res-meio"></i>
        <i class="eixo-res-fill" style="left:${Math.min(e.posB, 50)}%; width:${Math.abs(e.posB - 50)}%;"></i>
        <i class="eixo-res-marcador" style="left:${e.posB}%;"></i>
      </div>
      <div class="eixo-res-polos">
        <span class="${e.lado === "a" ? "is-ativo" : ""}">${escapeHTML(e.ladoA)}</span>
        <span class="${e.lado === "b" ? "is-ativo" : ""}">${escapeHTML(e.ladoB)}</span>
      </div>
    </div>`;
}

const chip = (e, tipo) => `<span class="chip chip-${tipo}"><b>${escapeHTML(e.nome)}</b> ${escapeHTML(e.rotuloDominante)} ${e.forca}%</span>`;

// ---------- Recomendações a partir dos temas sugeridos ----------
function recomendar(perfil) {
  const temas = perfil.temasSugeridos.map(id => ui.temas.find(t => t.id === id)).filter(Boolean);
  const vistos = new Set();
  const estudiosos = [];
  temas.forEach(t => (t.estudiosos || []).slice(0, 2).forEach(e => {
    if (!vistos.has(e.nome)) { vistos.add(e.nome); estudiosos.push({ ...e, temas: [t.id] }); }
  }));
  return {
    temas,
    estudiosos: estudiosos.slice(0, 6),
    livros: temas.flatMap(t => (t.livros || []).slice(0, 2).map(l => ({ ...l, temas: [t.id] }))).slice(0, 6),
    filmes: temas.flatMap(t => (t.filmes || []).map(f => ({ ...f, temas: [t.id] }))).slice(0, 4)
  };
}

const secao = (id, titulo, lead, corpo) => `
  <section class="res-secao" id="${id}">
    <h2>${titulo}</h2>
    ${lead ? `<p class="res-lead">${lead}</p>` : ""}
    ${corpo}
  </section>`;

function htmlHistorico() {
  const anteriores = lerHistorico().filter(r => r.id !== estado.rodadaId).slice(-4).reverse();
  if (!anteriores.length) return "";
  return `
    <details class="summary-details">
      <summary class="summary-toggle">Rodadas anteriores (${anteriores.length})</summary>
      <div class="summary-list">
        ${anteriores.map(r => `
          <div class="summary-item">
            <p class="summary-q">${escapeHTML(formatarData(r.data))} · ${r.total} afirmações</p>
            <p class="summary-a">${escapeHTML(r.titulo)}</p>
          </div>`).join("")}
      </div>
    </details>`;
}

const frase = e => `${e.nome} (${e.lado === null ? "equilibrado" : `${e.rotuloDominante.toLowerCase()}, ${e.forca}%`})`;

// Explica por que este perfil foi escolhido, usando os níveis reais de TODOS os eixos.
function htmlPorQue(perfil) {
  const arq = perfil.arquetipo;
  const fortes = perfil.eixos.filter(e => e.lado && e.forca >= 75);
  const linhas = [
    arq.combina.length ? `<li><b>Combina em:</b> ${arq.combina.map(frase).map(escapeHTML).join("; ")}.</li>` : "",
    arq.difere.length ? `<li><b>Difere em:</b> ${arq.difere.map(frase).map(escapeHTML).join("; ")}. Este eixo não segue o que o perfil descreve.</li>` : "",
    fortes.length ? `<li><b>Eixos muito fortes, que valem atenção à parte:</b> ${fortes.map(frase).map(escapeHTML).join("; ")}.</li>` : ""
  ].join("");
  const resto = linhas || "<li>Nenhum eixo ficou muito fora do que este perfil descreve, e nenhum ficou muito forte de um dos lados.</li>";
  return `<div class="por-que"><p>Por que este perfil? Ele foi escolhido comparando os ${perfil.eixos.length} eixos juntos, e não só o mais forte.</p><ul>${resto}</ul></div>`;
}

// Panorama: visão geral e as 4 áreas, com a média dos eixos de cada uma.
function htmlPanorama(perfil) {
  const barra = (nome, posB, situacao, detalhe = "") => `
    <div class="pano-item">
      <div class="pano-topo"><span class="pano-nome">${escapeHTML(nome)}</span><span class="pano-situ">${escapeHTML(situacao)}</span></div>
      <div class="pano-trilho"><i style="width:${100 - posB}%"></i></div>
      ${detalhe ? `<p class="pano-det">${escapeHTML(detalhe)}</p>` : ""}
    </div>`;
  return `
    <p class="pano-geral">Visão geral: <strong>${escapeHTML(perfil.geral.situacao)}</strong>, considerando todos os ${perfil.eixos.length} eixos.</p>
    <div class="pano-grade">
      ${perfil.dominios.map(d => barra(d.nome, d.posB, d.situacao, d.eixos.join(" · "))).join("")}
    </div>
    <p class="res-lead">A barra mostra o quanto cada área pesa agora (mais cheia = mais peso).</p>`;
}

function itensNav(perfil) {
  const rec = recomendar(perfil);
  return [
    ["res-panorama", "Panorama geral"], ["res-eixos", "Seus eixos"], ["res-proximos", "Perfis próximos"],
    ["res-temas", "Temas"], ["res-estudiosos", "Estudiosos"], ["res-livros", "Livros"],
    ...(rec.filmes.length ? [["res-filmes", "Filmes"]] : []), ["res-passos", "Primeiros passos"]
  ];
}

// Menu lateral fixo (computador): "Nesta página".
export function htmlNavLateral(perfil) {
  return `
    <div class="aside-card nav-card">
      <div>
        <p class="nav-titulo">NESTA PÁGINA</p>
        <ul class="nav-lista">
          ${itensNav(perfil).map(([id, texto]) => `<li><button class="nav-item" type="button" data-rolar="${id}">${texto}</button></li>`).join("")}
        </ul>
      </div>
    </div>`;
}

export function htmlResultado(perfil, afirmacoes) {
  const rec = recomendar(perfil);
  const nenhumPeso = perfil.pesando.length === 0;

  const nav = itensNav(perfil);
  const arq = perfil.arquetipo;

  return `
    <div class="res-topo">
      <h1 class="section-title">Seu perfil <span class="acento">neste momento</span></h1>
      <button class="btn-secondary" type="button" data-acao="nova-rodada">Refazer</button>
    </div>

    <div class="perfil-banner">
      <div class="perfil-topo">
        <div>
          <span class="perfil-pill">${escapeHTML(arq.grupo)}</span>
          <h2 class="perfil-nome">${escapeHTML(arq.nome)}</h2>
        </div>
        <div class="match-anel" style="--p:${arq.match}" role="img" aria-label="${arq.match}% de compatibilidade">
          <b>${arq.match}%</b><span>COMBINA</span>
        </div>
      </div>
      <hr class="perfil-linha">
      <blockquote class="perfil-citacao"><i aria-hidden="true">“</i><p>${escapeHTML(arq.citacao)}</p></blockquote>
      <details class="perfil-sobre">
        <summary>Sobre ${escapeHTML(arq.nome)}</summary>
        <p>${escapeHTML(arq.descricao)}</p>
        ${htmlPorQue(perfil)}
        <p class="perfil-aviso">Isto não é diagnóstico nem substitui um profissional de saúde. Mostra o seu momento, que pode mudar de uma semana para outra.</p>
      </details>
    </div>

    ${perfil.intenso ? `<p class="nota-apoio">Se algo disso estiver pesando muito, o CVV atende pelo <a href="tel:188">188</a>, 24 horas, de graça.</p>` : ""}

    <nav class="res-nav" aria-label="Nesta página">
      ${nav.map(([id, texto]) => `<button type="button" data-rolar="${id}">${texto}</button>`).join("")}
    </nav>

    ${secao("res-panorama", "Panorama geral", "Uma visão de todas as áreas juntas, antes de olhar cada eixo.", htmlPanorama(perfil))}

    <section class="eixos-card" id="res-eixos">
      <h2>Seus ${perfil.eixos.length} eixos</h2>
      <div class="eixos-res-grid">${perfil.eixos.map(htmlEixo).join("")}</div>
    </section>

    ${secao("res-proximos", "Perfis próximos", "Outros retratos que também combinam com as suas respostas.",
      `<ul class="proximos-lista">${perfil.proximos.map(p => `
        <li><div class="proximo-match">${p.match}%</div><div><strong>${escapeHTML(p.nome)}</strong><p>${escapeHTML(p.citacao)}</p></div></li>`).join("")}</ul>`)}

    ${secao("res-temas", "Temas para estudar", nenhumPeso ? "Como nada pesa muito, estes são os temas dos seus eixos mais baixos." : "Ligados às áreas que estão pesando mais.",
      `<div class="temas-grid">${rec.temas.map(t => `
        <button class="tema-card" type="button" data-ir="#/tema/${escapeHTML(t.id)}">
          <span class="tema-cat">${escapeHTML(t.categoria || "")}</span>
          <strong>${escapeHTML(t.titulo)}</strong>
          <span class="tema-resumo">${escapeHTML(t.resumo || "")}</span>
        </button>`).join("")}</div>`)}

    ${secao("res-estudiosos", "Estudiosos para conhecer", "Pessoas que estudam esses temas.",
      `<div class="scholar-grid dir-grid">${rec.estudiosos.map(e => htmlEstudioso(e)).join("")}</div>`)}

    ${secao("res-livros", "Livros para ler", "Para ir mais fundo nesses temas.",
      `<div class="dir-lista">${rec.livros.map(l => htmlLivro(l)).join("")}</div>`)}

    ${rec.filmes.length ? secao("res-filmes", "Filmes e documentários", "Para conversar sobre os temas.",
      `<div class="dir-lista">${rec.filmes.map(f => htmlFilme(f)).join("")}</div>`) : ""}

    ${secao("res-passos", "Primeiros passos", "Ideias pequenas para esta semana. Não substituem acompanhamento profissional.",
      perfil.pesando.length
        ? `<div class="passos-res">${perfil.pesando.map(e => `
            <div class="passo-card"><h3>${escapeHTML(e.nome)}</h3><ul>${(e.dicas || []).map(d => `<li>${escapeHTML(d)}</li>`).join("")}</ul></div>`).join("")}</div>`
        : `<p class="leitura-vazia">Seus eixos estão equilibrados. Continue com o que está funcionando para você.</p>`)}

    <details class="summary-details">
      <summary class="summary-toggle">Ver respostas marcadas (${afirmacoes.length})</summary>
      <div class="summary-list">
        ${afirmacoes.map((a, i) => `<div class="summary-item"><p class="summary-q">${i + 1}. ${escapeHTML(a.texto)}</p><p class="summary-a">${escapeHTML(Number.isFinite(estado.respostas[a.id]) ? textoDoValor(estado.respostas[a.id]) : "Não respondida")}</p></div>`).join("")}
      </div>
    </details>

    ${htmlHistorico()}

    <div class="action-buttons-right">
      <button class="btn-secondary" type="button" data-acao="copiar">Copiar resumo</button>
      <button class="btn-secondary" type="button" data-acao="revisar">Revisar respostas</button>
      <button class="btn-secondary" type="button" data-ir="#/mapa">Ver Mapa neural</button>
      <button class="btn-primary" type="button" data-acao="nova-rodada">Fazer outra rodada</button>
    </div>
  `;
}

function textoResumo(perfil) {
  return [
    "Pausa Clara · meu resultado",
    perfil.titulo,
    "",
    ...perfil.eixos.map(e => `${e.nome}: ${e.lado === null ? "Equilibrado" : `${e.rotuloDominante} ${e.forca}%`}`),
    "",
    "Educativo e reflexivo; não é diagnóstico."
  ].join("\n");
}

let observador = null;

// Destaca no menu a seção que está na tela.
function acompanharRolagem(raiz) {
  observador?.disconnect();
  const secoes = [...raiz.querySelectorAll("section[id^='res-']")];
  const ativar = id => document.querySelectorAll("[data-rolar]").forEach(b => b.classList.toggle("is-ativo", b.dataset.rolar === id));
  observador = new IntersectionObserver(entradas => {
    const visivel = entradas.filter(e => e.isIntersecting).sort((x, y) => x.boundingClientRect.top - y.boundingClientRect.top)[0];
    if (visivel) ativar(visivel.target.id);
  }, { rootMargin: "-20% 0px -65% 0px" });
  secoes.forEach(sec => observador.observe(sec));
  ativar(secoes[0]?.id);
}

export function bindResultado(raiz, { revisar, novaRodada, perfil }) {
  acompanharRolagem(raiz);
  raiz.querySelectorAll('[data-acao="nova-rodada"]').forEach(b => b.addEventListener("click", novaRodada));
  raiz.querySelector('[data-acao="revisar"]')?.addEventListener("click", revisar);

  const copiar = raiz.querySelector('[data-acao="copiar"]');
  copiar?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(textoResumo(perfil));
      copiar.textContent = "Copiado!";
    } catch {
      copiar.textContent = "Não foi possível copiar";
    }
    setTimeout(() => { copiar.textContent = "Copiar resumo"; }, 2000);
  });

  carregarFotos(raiz);
  carregarCapas(raiz);
}
