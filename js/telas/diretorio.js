// Páginas "Explorar": Estudiosos, Livros, Filmes e Frases de todos os temas.
import { ui } from "../estado.js";
import { agruparEstudiosos, agruparLivros, agruparFilmes, listarFrases } from "../agregar.js";
import { escapeHTML } from "../utils.js";
import { carregarFotos } from "../fotos.js";
import { carregarCapas } from "../capas.js";
import { htmlEstudioso, htmlLivro, htmlFilme } from "./componentes.js";

const CABECALHOS = {
  estudiosos: ["Estudiosos", "Pessoas que estudam os temas do Pausa Clara, com a foto e os temas em que aparecem."],
  livros: ["Livros", "Leituras indicadas em todos os temas, com os temas em que aparecem."],
  filmes: ["Filmes e documentários", "Obras para conversar sobre os temas. São indicações culturais, não material clínico."],
  frases: ["Frases", "Citações com autor e frases curtas de cada tema."]
};

function blocoFrases() {
  const frases = listarFrases(ui.temas);
  return ui.temas.map(t => {
    const doTema = frases.filter(f => f.tema === t.id);
    if (!doTema.length) return "";
    return `
      <section class="frases-tema" data-busca="${escapeHTML(doTema.map(f => f.texto + " " + f.autor).join(" ").toLowerCase())}">
        <h2><button class="text-button" type="button" data-ir="#/tema/${escapeHTML(t.id)}">${escapeHTML(t.titulo)} →</button></h2>
        <div class="quote-stack">
          ${doTema.map(f => `<blockquote class="quote-item">“${escapeHTML(f.texto)}”${f.autor ? `<cite class="quote-autor">— ${escapeHTML(f.autor)}${f.obra ? `, ${escapeHTML(f.obra)}` : ""}${f.nota ? ` (${escapeHTML(f.nota)})` : ""}</cite>` : ""}</blockquote>`).join("")}
        </div>
      </section>`;
  }).join("");
}

export function htmlDiretorio(tipo) {
  const [titulo, lead] = CABECALHOS[tipo];
  let itens = "";
  let total = 0;
  let vazio = "";

  if (tipo === "estudiosos") { const l = agruparEstudiosos(ui.temas); total = l.length; itens = `<div class="scholar-grid dir-grid">${l.map(e => htmlEstudioso(e, { temas: true })).join("")}</div>`; }
  if (tipo === "livros") { const l = agruparLivros(ui.temas); total = l.length; itens = `<div class="dir-lista">${l.map(x => htmlLivro(x, { temas: true })).join("")}</div>`; }
  if (tipo === "filmes") {
    const l = agruparFilmes(ui.temas); total = l.length;
    itens = `<div class="dir-lista">${l.map(x => htmlFilme(x, { temas: true })).join("")}</div>`;
    vazio = l.length < 10 ? '<p class="dir-aviso">Mais filmes e documentários serão adicionados com o tempo.</p>' : "";
  }
  if (tipo === "frases") { total = listarFrases(ui.temas).length; itens = blocoFrases(); }

  return `
    <div class="dir-cabeca">
      <p class="hero-kicker">EXPLORAR</p>
      <h1 class="section-title">${escapeHTML(titulo)}</h1>
      <p class="section-lead">${escapeHTML(lead)}</p>
      <div class="dir-busca">
        <input type="search" id="dir-filtro" placeholder="Filtrar por nome ou assunto" aria-label="Filtrar ${escapeHTML(titulo)}">
        <span id="dir-contagem">${total} itens</span>
      </div>
    </div>
    ${vazio}
    <div id="dir-itens">${itens}</div>
    <p class="dir-aviso" id="dir-nada" hidden>Nada encontrado para esse filtro.</p>`;
}

export function bindDiretorio(raiz, tipo) {
  const campo = raiz.querySelector("#dir-filtro");
  const alvos = [...raiz.querySelectorAll("[data-busca]")];
  const contagem = raiz.querySelector("#dir-contagem");
  const nada = raiz.querySelector("#dir-nada");

  campo?.addEventListener("input", () => {
    const termo = campo.value.trim().toLowerCase();
    let visiveis = 0;
    alvos.forEach(el => {
      const mostra = !termo || el.dataset.busca.includes(termo);
      el.hidden = !mostra;
      if (mostra) visiveis += 1;
    });
    contagem.textContent = `${visiveis} itens`;
    nada.hidden = visiveis > 0;
  });

  if (tipo === "estudiosos") carregarFotos(raiz);
  if (tipo === "livros" || tipo === "filmes") carregarCapas(raiz);
}
