// Cartões reutilizados em várias telas: estudioso, livro e filme.
import { ui } from "../estado.js";
import { escapeHTML, iniciais } from "../utils.js";

export const tituloTema = id => ui.temas.find(t => t.id === id)?.titulo || id;

export const pilulasTemas = ids => `<div class="topic-pills">${[...new Set(ids)].map(id =>
  `<button class="topic-pill" type="button" data-ir="#/tema/${escapeHTML(id)}">${escapeHTML(tituloTema(id))}</button>`).join("")}</div>`;

// Cor da capa gerada a partir do título (sempre a mesma para o mesmo título).
function matiz(texto) {
  let h = 0;
  for (const c of String(texto)) h = (h * 31 + c.charCodeAt(0)) % 360;
  return h;
}

// Capa gerada + <img> que aparece por cima quando a capa real é encontrada (js/capas.js).
export function htmlCapa(tipo, item) {
  const dados = JSON.stringify({ tipo, titulo: item.titulo, autor: item.autor || "", ano: item.ano || "" });
  const rotulo = tipo === "filme" ? (item.tipo || "Filme") : "Livro";
  const sub = tipo === "filme" ? String(item.ano || "") : (item.autor || "");
  return `
    <div class="capa-gerada" data-capa="${escapeHTML(dados)}" style="--h:${matiz(item.titulo)}">
      <img class="capa-img" alt="Capa de ${escapeHTML(item.titulo)}">
      <span>${escapeHTML(rotulo)}</span><strong>${escapeHTML(item.titulo)}</strong><em>${escapeHTML(sub)}</em>
    </div>`;
}

export function htmlEstudioso(e, { temas = false } = {}) {
  return `
    <article class="scholar-card dir-card" data-foto-nome="${escapeHTML(e.nome)}" data-busca="${escapeHTML((e.nome + " " + (e.area || "")).toLowerCase())}">
      <div class="scholar-media"><div class="scholar-fallback" aria-hidden="true">${escapeHTML(iniciais(e.nome))}</div><img class="scholar-img" alt="${escapeHTML(e.nome)}"></div>
      <div class="scholar-body">
        <h3 class="scholar-name">${escapeHTML(e.nome)}</h3>
        <p class="scholar-area">${escapeHTML(e.area || "")}</p>
        <p class="scholar-bio">${escapeHTML(e.contribuicao || "")}</p>
        <a class="foto-credito" target="_blank" rel="noopener" hidden>Foto</a>
        ${temas && e.temas ? pilulasTemas(e.temas) : ""}
      </div>
    </article>`;
}

export function htmlLivro(l, { temas = false } = {}) {
  return `
    <article class="dir-item" data-busca="${escapeHTML((l.titulo + " " + (l.autor || "")).toLowerCase())}">
      ${htmlCapa("livro", l)}
      <div class="dir-item-corpo">
        <h3>${escapeHTML(l.titulo)}</h3>
        <p class="book-author">${escapeHTML(l.autor || "")}</p>
        <p class="book-focus">${escapeHTML(l.foco || "")}</p>
        ${temas && l.temas ? pilulasTemas(l.temas) : ""}
      </div>
    </article>`;
}

export function htmlFilme(f, { temas = false } = {}) {
  return `
    <article class="dir-item" data-busca="${escapeHTML(f.titulo.toLowerCase())}">
      ${htmlCapa("filme", f)}
      <div class="dir-item-corpo">
        <h3>${escapeHTML(f.titulo)} <span>(${escapeHTML(f.ano)})</span></h3>
        <p class="film-tipo">${escapeHTML(f.tipo || "")}</p>
        <p class="film-nota">${escapeHTML(f.nota || "")}</p>
        ${temas && f.temas ? pilulasTemas(f.temas) : ""}
      </div>
    </article>`;
}
