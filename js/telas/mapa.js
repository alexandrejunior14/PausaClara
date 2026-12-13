// Mapa neural: cérebro 3D (canvas) com um ponto por tema.

import { ui, ultimoResultado } from "../estado.js";
import { escapeHTML } from "../utils.js";
import { agruparEstudiosos, agruparLivros } from "../agregar.js";
import { navegar } from "../rotas.js";
import { iniciarCerebro } from "../cerebro3d.js";

let pararCerebro = () => {};

function htmlPreview(tema) {
  if (!tema) return "";
  return `
    <p class="brain-preview-cat">${escapeHTML(tema.categoria || "")}</p>
    <h2 class="brain-preview-title">${escapeHTML(tema.titulo || "")}</h2>
    <p class="brain-preview-summary">${escapeHTML(tema.resumo || "")}</p>
    <button class="btn-primary brain-preview-btn" type="button" data-ir="#/tema/${escapeHTML(tema.id)}">Abrir estudo →</button>`;
}

export function htmlMapa() {
  const sugeridos = ultimoResultado()?.temas || [];
  const preview = ui.temas.find(t => t.id === ui.temaHover) || ui.temas[0];
  const nomesSugeridos = sugeridos.map(id => ui.temas.find(t => t.id === id)?.titulo).filter(Boolean);

  return `
    <div class="mapa-cabeca">
      <p class="hero-kicker">MAPA NEURAL</p>
      <h1 class="section-title">Explore os temas do seu momento</h1>
      <p class="section-lead">Passe o mouse (ou toque) em um ponto do cérebro para ver o resumo e abra o estudo completo.</p>
      <ul class="mapa-stats">
        <li><strong>${ui.temas.length}</strong> temas</li>
        <li><strong>${agruparEstudiosos(ui.temas).length}</strong> estudiosos</li>
        <li><strong>${agruparLivros(ui.temas).length}</strong> livros</li>
      </ul>
    </div>
    ${nomesSugeridos.length ? `
      <p class="mapa-sugestao">
        <span class="legenda-ponto" aria-hidden="true"></span>
        Com contorno dourado: temas ligados ao seu último perfil (${nomesSugeridos.map(escapeHTML).join(", ")}).
      </p>` : ""}
    <div class="brain-stage">
      <div class="cerebro-wrap">
        <canvas class="cerebro3d" role="img" aria-label="Cérebro 3D interativo com ${ui.temas.length} temas. Para navegar pelo teclado, use a lista Todos os temas, logo abaixo."></canvas>
        <p class="cerebro-dica">Arraste para girar · passe o mouse (ou toque) em um ponto brilhante</p>
      </div>
      <div class="brain-preview-box" id="brain-preview" aria-live="polite">${htmlPreview(preview)}</div>
    </div>

    <h2 class="mapa-subtitulo">Todos os temas</h2>
    <div class="temas-grid">
      ${ui.temas.map(t => `
        <button class="tema-card ${sugeridos.includes(t.id) ? "is-sugerido" : ""}" type="button" data-ir="#/tema/${escapeHTML(t.id)}">
          <span class="tema-cat">${escapeHTML(t.categoria || "")}</span>
          <strong>${escapeHTML(t.titulo)}</strong>
          ${sugeridos.includes(t.id) ? '<em class="tema-selo tema-selo-ouro">Sugerido para você</em>' : ""}
        </button>`).join("")}
    </div>
  `;
}

// ---------- Eventos do cérebro ----------
// Ao passar o mouse, atualizamos só o quadro de prévia (sem redesenhar tudo),
// assim o foco do teclado não se perde.
function mostrarPrevia(raiz, id) {
  if (ui.temaHover === id) return;
  ui.temaHover = id;
  const caixa = raiz.querySelector("#brain-preview");
  if (caixa) caixa.innerHTML = htmlPreview(ui.temas.find(t => t.id === id));
}

export function bindMapa(raiz) {
  pararCerebro();
  const canvas = raiz.querySelector(".cerebro3d");
  if (canvas) {
    pararCerebro = iniciarCerebro(canvas, {
      temas: ui.temas.map(t => ({ id: t.id, titulo: t.titulo })),
      sugeridos: ultimoResultado()?.temas || [],
      aoPassar: id => mostrarPrevia(raiz, id),
      aoEscolher: id => navegar(`#/tema/${id}`)
    });
  }
}
