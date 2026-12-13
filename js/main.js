// Ponto de entrada: liga rotas, tema, botões globais e desenha a tela certa.

import { app, ui, estado, rodadaConcluida, temaEscuroSalvo, guardarTema } from "./estado.js";
import { rotaAtual, navegar } from "./rotas.js";
import { TEMAS_PADRAO } from "../data/temas.js";
import { carregarTemasRemotos } from "./firebase.js";
import { htmlCapa, htmlRetomar } from "./telas/capa.js";
import { htmlRodape } from "./telas/rodape.js";
import { htmlPagina } from "./telas/paginas.js";
import { htmlDiretorio, bindDiretorio } from "./telas/diretorio.js";
import { htmlPerguntas, htmlTelaResultado, htmlNavResultado, bindPerguntas, bindTelaResultado, afirmacoesAtivas, voltar, recomecar } from "./telas/perguntas.js";
import { htmlMapa, bindMapa } from "./telas/mapa.js";
import { htmlEstudo, bindEstudo } from "./telas/estudo.js";

const $ = id => document.getElementById(id);
const els = {
  capa: $("capa"),
  rodape: $("rodape"),
  conteudo: $("node-content"),
  rodapeCard: $("card-footer"),
  voltar: $("back-button"),
  recomecar: $("restart-button"),
  temaBtn: $("theme-toggle"),
  topInicio: $("top-home-button"),
  progresso: $("progress-header"),
  progressoTexto: $("progress-step-text"),
  progressoPct: $("progress-percent-text"),
  progressoBarra: $("progress-fill"),
  ladoTitulo: $("context-card-title"),
  ladoTexto: $("context-card-body")
};

const TEXTOS_PERGUNTAS = ["Sobre as tendências", "No final, você vê para qual lado cada área está puxando nas suas respostas e pode abrir o tema relacionado."];
const TEXTOS_LATERAIS = {
  intro: ["Como funciona", "Responda a afirmações simples sobre o seu dia para ver tendências ou abra o Mapa neural para ler temas, livros e frases."],
  perguntas: TEXTOS_PERGUNTAS,
  resultado: TEXTOS_PERGUNTAS,
  mapa: ["Sobre o Mapa neural", "Temas do dia a dia com explicação simples, estudiosos, livros e frases curtas."]
};

// Barra de progresso e rodapé do cartão: só durante uma rodada ou no resultado.
function rodadaVisivel(tela) {
  return Boolean(estado.total) && (tela === "resultado" || (tela === "perguntas" && !rodadaConcluida()));
}

function atualizarProgresso(tela) {
  const mostrar = rodadaVisivel(tela);
  els.progresso.style.display = mostrar ? "" : "none";
  els.rodapeCard.style.display = mostrar ? "" : "none";
  if (!mostrar) return;

  const lista = afirmacoesAtivas();
  const total = lista.length;
  const terminou = estado.indice >= total;
  const respondidas = lista.filter(a => Number.isFinite(estado.respostas[a.id])).length;
  const pct = terminou ? 100 : Math.round((respondidas / total) * 100);

  els.progressoTexto.textContent = terminou ? `Concluído (${total} de ${total})` : `Afirmação ${estado.indice + 1} de ${total}`;
  els.progressoPct.textContent = `${pct}% concluído`;
  els.progressoBarra.style.width = `${pct}%`;
  els.voltar.disabled = estado.indice <= 0;
}

function render() {
  const rota = rotaAtual();
  let tela = rota.tela;

  // #/resultado só existe com uma rodada concluída; senão volta para as perguntas.
  if (tela === "resultado" && !rodadaConcluida()) {
    history.replaceState(null, "", "#/perguntas");
    tela = "perguntas";
  }

  const temaValido = rota.temaId && ui.temas.some(t => t.id === rota.temaId);
  if (temaValido) {
    ui.temaSelecionado = rota.temaId;
    ui.temaHover = rota.temaId;
  }

  // Mapa, páginas e diretórios usam a largura toda (sem a coluna lateral).
  const semLateral = tela === "pagina" || tela === "diretorio" || (tela === "mapa" && !temaValido);
  document.body.classList.toggle("na-capa", tela === "intro");
  document.body.classList.toggle("sem-lateral", semLateral);
  document.body.classList.toggle("tela-resultado", tela === "resultado");
  $("side-nav").innerHTML = tela === "resultado" ? htmlNavResultado() : "";
  els.topInicio.style.display = tela === "intro" ? "none" : "";
  [els.ladoTitulo.textContent, els.ladoTexto.textContent] = TEXTOS_LATERAIS[tela] || TEXTOS_LATERAIS.mapa;
  atualizarProgresso(tela);

  if (tela === "intro") {
    $("capa-retomar").innerHTML = htmlRetomar();
    if (ui.pendenteRolar) {
      const id = ui.pendenteRolar;
      ui.pendenteRolar = null;
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: "start" }));
    }
  } else if (tela === "mapa") {
    if (temaValido) {
      els.conteudo.innerHTML = htmlEstudo(ui.temas.find(t => t.id === rota.temaId));
      bindEstudo(els.conteudo);
    } else {
      els.conteudo.innerHTML = htmlMapa();
      bindMapa(els.conteudo);
    }
  } else if (tela === "pagina") {
    els.conteudo.innerHTML = htmlPagina(rota.id);
  } else if (tela === "diretorio") {
    els.conteudo.innerHTML = htmlDiretorio(rota.tipo);
    bindDiretorio(els.conteudo, rota.tipo);
  } else if (tela === "resultado") {
    els.conteudo.innerHTML = htmlTelaResultado();
    bindTelaResultado(els.conteudo);
  } else {
    els.conteudo.innerHTML = htmlPerguntas();
    bindPerguntas(els.conteudo);
  }
}

async function recarregarTemas() {
  const temas = await carregarTemasRemotos(TEMAS_PADRAO);
  if (temas) {
    ui.temas = temas;
    if (!temas.some(t => t.id === ui.temaSelecionado)) ui.temaSelecionado = temas[0].id;
    if (!temas.some(t => t.id === ui.temaHover)) ui.temaHover = ui.temaSelecionado;
  }
  if (["mapa", "diretorio"].includes(rotaAtual().tela)) render();
}

function aplicarTema(escuro) {
  document.body.classList.toggle("dark-mode", escuro);
  els.temaBtn.textContent = escuro ? "Modo claro" : "Modo escuro";
  els.temaBtn.setAttribute("aria-pressed", String(escuro));
  guardarTema(escuro);
}

// Rola até uma seção da capa; se estiver em outra tela, vai para a capa primeiro.
function irParaSecao(id) {
  if (rotaAtual().tela !== "intro") {
    ui.pendenteRolar = id;
    navegar("#/inicio");
    return;
  }
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

// ---------- Ligações globais ----------
app.render = render;

// data-ir="#/rota" navega (botões, rodapé, nós do mapa); data-secao="id" rola na capa.
document.addEventListener("click", e => {
  if (e.target.closest('[data-acao="recomecar"]')) {
    e.preventDefault();
    recomecar();
    return;
  }
  const rolar = e.target.closest("[data-rolar]");
  if (rolar) {
    e.preventDefault();
    document.getElementById(rolar.dataset.rolar)?.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }
  const secao = e.target.closest("[data-secao]");
  if (secao) {
    e.preventDefault();
    irParaSecao(secao.dataset.secao);
    return;
  }
  const alvo = e.target.closest("[data-ir]");
  if (!alvo) return;
  e.preventDefault();
  navegar(alvo.dataset.ir);
});

window.addEventListener("hashchange", () => {
  const vaiRolar = Boolean(ui.pendenteRolar);
  render();
  if (!vaiRolar) window.scrollTo({ top: 0, behavior: "smooth" });
});

els.voltar.addEventListener("click", voltar);
els.recomecar.addEventListener("click", recomecar);
els.temaBtn.addEventListener("click", () => aplicarTema(!document.body.classList.contains("dark-mode")));

aplicarTema(temaEscuroSalvo());
els.capa.innerHTML = `<div id="capa-retomar"></div>${htmlCapa()}`;
els.rodape.innerHTML = htmlRodape();
render();
recarregarTemas(); // busca os temas no Firestore em segundo plano
