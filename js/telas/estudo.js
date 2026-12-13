// Tela de estudo de um tema, no formato de artigo: visão geral, seções longas,
// glossário, estudiosos, livros, filmes, citações, referências e temas relacionados.

import { ui } from "../estado.js";
import { escapeHTML, iniciais } from "../utils.js";
import { carregarFotos } from "../fotos.js";
import { carregarCapas } from "../capas.js";
import { htmlLivro, htmlFilme } from "./componentes.js";

const lista = v => (Array.isArray(v) ? v : []);

function minutosDeLeitura(secoes) {
  const palavras = secoes.flatMap(s => lista(s.paragrafos)).join(" ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(palavras / 200));
}

function htmlSecao(s) {
  return `
    <section class="artigo-secao" id="sec-${escapeHTML(s.id)}">
      <h2 class="artigo-titulo">${escapeHTML(s.titulo)}</h2>
      ${lista(s.paragrafos).map(p => `<p class="artigo-p">${escapeHTML(p)}</p>`).join("")}
      ${s.destaque ? `<aside class="destaque-box"><p>${escapeHTML(s.destaque)}</p></aside>` : ""}
    </section>`;
}

export function htmlEstudo(tema) {
  const visao = lista(tema.secoesEstudo);
  const artigo = lista(tema.aprofundamento);
  const glossario = lista(tema.glossario);
  const estudiosos = lista(tema.estudiosos);
  const livros = lista(tema.livros);
  const filmes = lista(tema.filmes);
  const citacoes = lista(tema.citacoes);
  const frases = lista(tema.frases);
  const referencias = lista(tema.referencias);
  const relacionados = lista(tema.relacionados).map(id => ui.temas.find(t => t.id === id)).filter(Boolean);
  const temArtigo = artigo.length > 0;

  const indice = [
    ...(visao.length ? [{ id: "visao-geral", titulo: "Visão geral" }] : []),
    ...artigo.map(s => ({ id: `sec-${s.id}`, titulo: s.titulo })),
    ...(glossario.length ? [{ id: "glossario", titulo: "Glossário" }] : []),
    { id: "estudiosos", titulo: "Estudiosos" },
    { id: "livros", titulo: "Livros" },
    ...(filmes.length ? [{ id: "filmes", titulo: "Filmes e documentários" }] : []),
    ...(citacoes.length || frases.length ? [{ id: "frases", titulo: "Frases" }] : []),
    ...(referencias.length ? [{ id: "referencias", titulo: "Referências" }] : [])
  ];

  return `
    <div class="study-topbar">
      <button class="back-button" type="button" data-ir="#/mapa"><span aria-hidden="true">←</span> Voltar ao mapa neural</button>
    </div>

    <div class="topic-pills">
      ${ui.temas.map(t => `
        <button class="topic-pill ${t.id === tema.id ? "is-selected" : ""}" type="button" data-ir="#/tema/${escapeHTML(t.id)}">${escapeHTML(t.titulo)}</button>`).join("")}
    </div>

    <p class="hero-kicker">${escapeHTML(tema.categoria || "")}</p>
    <h1 class="section-title">${escapeHTML(tema.titulo)}</h1>
    <p class="section-lead">${escapeHTML(tema.resumo)}</p>
    <p class="estudo-meta">${temArtigo
      ? `Cerca de ${minutosDeLeitura(artigo)} min de leitura · ${artigo.length} seções`
      : "Este tema ainda está em preparação."}</p>

    ${temArtigo ? `
      <nav class="toc" aria-label="Neste estudo">
        <p class="study-block-label">Neste estudo</p>
        <ol>${indice.map(i => `<li><button class="toc-link" type="button" data-rolar="${escapeHTML(i.id)}">${escapeHTML(i.titulo)}</button></li>`).join("")}</ol>
      </nav>` : ""}

    ${visao.length ? `
      <div class="study-sections" id="visao-geral">
        ${visao.map((s, i) => `
          <article class="study-block">
            <p class="study-block-label">0${i + 1} · ${escapeHTML(s.subtitulo || "Estudo")}</p>
            <p class="study-block-copy">${escapeHTML(s.texto || "")}</p>
          </article>`).join("")}
      </div>` : ""}

    ${artigo.map(htmlSecao).join("")}

    ${glossario.length ? `
      <div class="study-subsection" id="glossario">
        <p class="study-block-label">Glossário</p>
        <dl class="glossario">
          ${glossario.map(g => `<div><dt>${escapeHTML(g.termo)}</dt><dd>${escapeHTML(g.definicao)}</dd></div>`).join("")}
        </dl>
      </div>` : ""}

    <div class="study-subsection" id="estudiosos">
      <p class="study-block-label">Principais estudiosos</p>
      <div class="scholar-grid">
        ${estudiosos.map(a => `
          <article class="scholar-card" data-foto-nome="${escapeHTML(a.nome)}">
            <div class="scholar-media">
              <div class="scholar-fallback" aria-hidden="true">${escapeHTML(iniciais(a.nome))}</div>
              <img class="scholar-img" alt="${escapeHTML(a.nome)}">
            </div>
            <div class="scholar-body">
              <h3 class="scholar-name">${escapeHTML(a.nome)}</h3>
              <p class="scholar-area">${escapeHTML(a.area || "")}</p>
              <p class="scholar-bio">${escapeHTML(a.contribuicao || "")}</p>
              <a class="foto-credito" target="_blank" rel="noopener" hidden>Foto: Wikipédia</a>
            </div>
          </article>`).join("")}
      </div>
    </div>

    <div class="study-subsection" id="livros">
      <p class="study-block-label">Principais livros</p>
      <div class="dir-lista">${livros.map(l => htmlLivro(l)).join("")}</div>
    </div>

    ${filmes.length ? `
      <div class="study-subsection" id="filmes">
        <p class="study-block-label">Filmes e documentários</p>
        <div class="dir-lista">${filmes.map(f => htmlFilme(f)).join("")}</div>
      </div>` : ""}

    ${citacoes.length || frases.length ? `
      <div class="study-subsection" id="frases">
        <p class="study-block-label">Frases</p>
        <div class="quote-stack">
          ${citacoes.map(c => `
            <blockquote class="quote-item">“${escapeHTML(c.texto)}”
              <cite class="quote-autor">— ${escapeHTML(c.autor)}${c.obra ? `, ${escapeHTML(c.obra)}` : ""}${c.nota ? ` (${escapeHTML(c.nota)})` : ""}</cite>
            </blockquote>`).join("")}
          ${frases.map(f => `<blockquote class="quote-item">“${escapeHTML(f)}”</blockquote>`).join("")}
        </div>
      </div>` : ""}

    ${referencias.length ? `
      <div class="study-subsection" id="referencias">
        <p class="study-block-label">Referências</p>
        <ol class="ref-list">${referencias.map(r => `<li>${escapeHTML(r)}</li>`).join("")}</ol>
        <p class="ref-aviso">Confira as fontes originais antes de citá-las em trabalhos acadêmicos.</p>
      </div>` : ""}

    ${relacionados.length ? `
      <div class="study-subsection">
        <p class="study-block-label">Temas relacionados</p>
        <div class="topic-pills">
          ${relacionados.map(t => `<button class="topic-pill" type="button" data-ir="#/tema/${escapeHTML(t.id)}">${escapeHTML(t.titulo)} →</button>`).join("")}
        </div>
      </div>` : ""}

  `;
}

export function bindEstudo(raiz) {
  carregarFotos(raiz);
  carregarCapas(raiz);
}
