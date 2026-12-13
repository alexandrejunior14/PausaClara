// Tela de perguntas: escolha do tamanho da rodada, afirmações Likert e resultado.

import { estado, salvarEstado, salvarNoHistorico, resetarEstado, rodadaConcluida, ultimoResultado, app, ui } from "../estado.js";
import { MODOS, AFIRMACOES, NIVEIS, VALORES_BOTOES, indiceDoValor, textoDoValor } from "../../data/afirmacoes.js";
import { EIXOS } from "../../data/eixos.js";
import { calcularPerfil } from "../pontuacao.js";
import { escapeHTML } from "../utils.js";
import { navegar } from "../rotas.js";
import { htmlResultado, bindResultado, htmlNavLateral } from "./resultado.js";

export function afirmacoesAtivas() {
  const total = estado.total || MODOS[0].total;
  return AFIRMACOES.slice(0, total);
}

export function perfilAtual() {
  return calcularPerfil({
    respostas: estado.respostas,
    afirmacoes: afirmacoesAtivas(),
    eixos: EIXOS,
    temas: ui.temas
  });
}

function iniciarRodada(total) {
  estado.total = total;
  estado.indice = 0;
  estado.respostas = {};
  estado.rodadaId = String(Date.now());
  salvarEstado();
  app.render();
}

function avancar() {
  const lista = afirmacoesAtivas();
  estado.indice = Math.min(estado.indice + 1, lista.length);
  salvarEstado();
  if (estado.indice >= lista.length) {
    salvarNoHistorico(perfilAtual());
    navegar("#/resultado"); // o resultado tem rota própria
  } else {
    app.render();
  }
}

export function voltar() {
  if (estado.indice > 0) {
    estado.indice -= 1;
    salvarEstado();
    navegar("#/perguntas");
  }
}

export function recomecar() {
  resetarEstado();
  navegar("#/perguntas");
}

// ---------- Seletor de modo ----------
function htmlUltimo() {
  if (rodadaConcluida()) {
    return `
      <div class="ultimo-perfil">
        <p>Você tem o resultado da última rodada salvo.</p>
        <button class="btn-secondary" type="button" data-ir="#/resultado">Ver resultado salvo</button>
      </div>`;
  }
  const ultimo = ultimoResultado();
  return ultimo ? `<p class="ultimo-perfil-texto">Último perfil salvo: ${escapeHTML(ultimo.titulo)}</p>` : "";
}

function htmlSeletor() {
  return `
    <h1 class="section-title">Quantas afirmações você quer responder?</h1>
    <p class="section-lead">Escolha o tamanho da rodada. Todas cobrem os mesmos 10 eixos: quanto mais afirmações, mais precisa fica a leitura.</p>
    ${htmlUltimo()}
    <div class="length-grid">
      ${MODOS.map(m => `
        <div class="length-card">
          <div>
            <span class="length-badge">${escapeHTML(m.selo)}</span>
            <p class="length-count">${m.total} <span>afirmações</span></p>
            <p class="length-desc">${escapeHTML(m.desc)}</p>
            <p class="length-tempo">${escapeHTML(m.tempo)}</p>
          </div>
          <button class="length-start-btn" type="button" data-iniciar="${m.total}">Começar (${m.total}) →</button>
        </div>`).join("")}
    </div>
  `;
}

// ---------- Afirmação ----------
// Duas formas de responder: BARRA (de -100% a +100%, com faixas) ou BOTÕES (7 níveis).
function htmlEscala(marcada) {
  const respondida = Number.isFinite(marcada);
  const v = respondida ? marcada : 0;
  const botoes = estado.modoResposta === "botoes";

  const corpo = botoes
    ? `<div class="likert-grid sete" role="radiogroup" aria-label="Quanto você concorda">
        ${VALORES_BOTOES.map((valor, i) => `
          <button class="likert-btn ${respondida && indiceDoValor(marcada) === i ? "is-selected" : ""}" type="button"
                  role="radio" aria-checked="${respondida && indiceDoValor(marcada) === i}" data-valor="${valor}">
            <span class="likert-dot" aria-hidden="true"></span>
            <span>${escapeHTML(NIVEIS[i])}</span>
          </button>`).join("")}
      </div>`
    : `<div class="barra-bloco">
        <div class="barra-linha">
          <span class="barra-ponta">Discordo</span>
          <div class="barra" data-barra role="slider" tabindex="0" aria-label="Quanto você concorda com a afirmação"
               aria-valuemin="-100" aria-valuemax="100" aria-valuenow="${v}" aria-valuetext="${respondida ? escapeHTML(textoDoValor(v)) : "sem resposta"}">
            <div class="barra-faixas"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
            <span class="barra-marca ${respondida ? "" : "sem-resposta"}" style="left:${(v + 100) / 2}%"></span>
          </div>
          <span class="barra-ponta">Concordo</span>
        </div>
        <p class="barra-leitura" data-leitura>${respondida ? escapeHTML(textoDoValor(v)) : "Toque ou arraste na barra para responder"}</p>
      </div>`;

  return `
    ${corpo}
    <div class="modo-resposta" role="group" aria-label="Forma de responder">
      <span>Responder por</span>
      <button type="button" data-modo="botoes" class="${botoes ? "is-ativo" : ""}">Botões</button>
      <button type="button" data-modo="barra" class="${botoes ? "" : "is-ativo"}">Barra</button>
    </div>`;
}

// Janela "Entenda": o que significa concordar e o que significa discordar desta afirmação.
function htmlEntenda(a) {
  return `
    <dialog class="dlg-entenda" id="dlg-entenda" aria-labelledby="dlg-titulo">
      <div class="dlg-cabeca">
        <h2 id="dlg-titulo">Sobre esta afirmação</h2>
        <button class="dlg-fechar" type="button" data-acao="fechar-entenda" aria-label="Fechar">×</button>
      </div>
      <div class="dlg-bloco dlg-concordo">
        <p class="dlg-rotulo"><span aria-hidden="true">✓</span> SE VOCÊ CONCORDA</p>
        <p>${escapeHTML(a.concordo)}</p>
      </div>
      <div class="dlg-bloco dlg-discordo">
        <p class="dlg-rotulo"><span aria-hidden="true">×</span> SE VOCÊ DISCORDA</p>
        <p>${escapeHTML(a.discordo)}</p>
      </div>
    </dialog>`;
}

function htmlAfirmacao(lista) {
  const a = lista[estado.indice];
  const eixo = EIXOS.find(e => e.id === a.eixo);
  const tema = ui.temas.find(t => t.id === eixo.topicId);
  const marcada = estado.respostas[a.id];
  const ultima = estado.indice === lista.length - 1;
  const respondida = Number.isFinite(marcada);

  return `
    <div class="question-tags">
      <span class="tag-eixo">Eixo: ${escapeHTML(eixo.nome)}</span>
      ${tema ? `<span class="tag-tema">Tema relacionado: ${escapeHTML(tema.titulo)}</span>` : ""}
      <button class="btn-entenda" type="button" data-acao="entenda"><span aria-hidden="true">?</span> Entenda</button>
    </div>
    <h1 class="question-title">${escapeHTML(a.texto)}</h1>

    ${htmlEscala(marcada)}

    ${htmlEntenda(a)}

    <div class="question-actions">
      <label class="auto-advance-toggle">
        <input type="checkbox" id="auto-advance-checkbox" ${estado.autoAvancar ? "checked" : ""}>
        <span>Avançar ao responder</span>
      </label>
      <div class="action-buttons-right">
        <button class="btn-secondary" type="button" data-acao="trocar-quantidade">Trocar quantidade</button>
        <button class="btn-primary" type="button" data-acao="proxima" ${respondida ? "" : "disabled"}>
          ${ultima ? "Ver perfil →" : "Avançar →"}
        </button>
      </div>
    </div>
  `;
}

// ---------- Telas exportadas ----------
// #/perguntas: seletor (se não há rodada em andamento) ou a afirmação atual.
export function htmlPerguntas() {
  if (!estado.total || rodadaConcluida()) return htmlSeletor();
  return htmlAfirmacao(afirmacoesAtivas());
}

// Menu lateral "Nesta página" do resultado
export const htmlNavResultado = () => htmlNavLateral(perfilAtual());

// #/resultado
export function htmlTelaResultado() {
  return htmlResultado(perfilAtual(), afirmacoesAtivas());
}

export function bindPerguntas(raiz) {
  raiz.querySelectorAll("[data-iniciar]").forEach(b =>
    b.addEventListener("click", () => iniciarRodada(Number(b.dataset.iniciar))));

  const atual = afirmacoesAtivas()[estado.indice];
  if (estado.total && !rodadaConcluida() && atual) {
    // Botões (7 níveis)
    raiz.querySelectorAll("[data-valor]").forEach(b =>
      b.addEventListener("click", () => {
        estado.respostas[atual.id] = Number(b.dataset.valor);
        salvarEstado();
        if (estado.autoAvancar) avancar(); else app.render();
      }));

    // Alternar entre Botões e Barra
    raiz.querySelectorAll("[data-modo]").forEach(b =>
      b.addEventListener("click", () => {
        estado.modoResposta = b.dataset.modo;
        salvarEstado();
        app.render();
      }));

    // Barra: toque/arraste escolhe o valor; ao soltar, confirma (e avança, se estiver ligado)
    const barra = raiz.querySelector("[data-barra]");
    if (barra) {
      const marca = barra.querySelector(".barra-marca");
      const leitura = raiz.querySelector("[data-leitura]");
      const proxima = raiz.querySelector('[data-acao="proxima"]');
      let arrastando = false;
      const valorDe = e => {
        const caixa = barra.getBoundingClientRect();
        const x = Math.min(Math.max(e.clientX - caixa.left, 0), caixa.width);
        return Math.round((x / caixa.width) * 200 - 100);
      };
      const mostrar = v => {
        marca.classList.remove("sem-resposta");
        marca.style.left = `${(v + 100) / 2}%`;
        leitura.textContent = textoDoValor(v);
        barra.setAttribute("aria-valuenow", String(v));
        barra.setAttribute("aria-valuetext", textoDoValor(v));
        proxima?.removeAttribute("disabled");
      };
      const guardar = v => { estado.respostas[atual.id] = v; salvarEstado(); };

      barra.addEventListener("pointerdown", e => { arrastando = true; barra.setPointerCapture?.(e.pointerId); mostrar(valorDe(e)); });
      barra.addEventListener("pointermove", e => { if (arrastando) mostrar(valorDe(e)); });
      barra.addEventListener("pointerup", e => {
        if (!arrastando) return;
        arrastando = false;
        const v = valorDe(e);
        mostrar(v);
        guardar(v);
        if (estado.autoAvancar) setTimeout(() => { if (estado.respostas[atual.id] === v && !rodadaConcluida()) avancar(); }, 320);
      });
      barra.addEventListener("pointercancel", () => { arrastando = false; });
      barra.addEventListener("keydown", e => {
        const passo = e.shiftKey ? 20 : 5;
        const agora = Number.isFinite(estado.respostas[atual.id]) ? estado.respostas[atual.id] : 0;
        let v = null;
        if (e.key === "ArrowRight" || e.key === "ArrowUp") v = Math.min(100, agora + passo);
        else if (e.key === "ArrowLeft" || e.key === "ArrowDown") v = Math.max(-100, agora - passo);
        else if (e.key === "Home") v = -100;
        else if (e.key === "End") v = 100;
        else if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          if (Number.isFinite(estado.respostas[atual.id])) avancar(); else { mostrar(0); guardar(0); }
          return;
        }
        if (v !== null) { e.preventDefault(); mostrar(v); guardar(v); }
      });
    }

    const caixa = raiz.querySelector("#auto-advance-checkbox");
    caixa?.addEventListener("change", () => {
      estado.autoAvancar = caixa.checked;
      salvarEstado();
    });

    raiz.querySelector('[data-acao="proxima"]')?.addEventListener("click", () => {
      if (Number.isFinite(estado.respostas[atual.id])) avancar();
    });

    const janela = raiz.querySelector("#dlg-entenda");
    raiz.querySelector('[data-acao="entenda"]')?.addEventListener("click", () => janela?.showModal());
    raiz.querySelector('[data-acao="fechar-entenda"]')?.addEventListener("click", () => janela?.close());
    janela?.addEventListener("click", e => { if (e.target === janela) janela.close(); }); // clique fora fecha

    raiz.querySelector('[data-acao="trocar-quantidade"]')?.addEventListener("click", () => {
      estado.total = null;
      estado.indice = 0;
      salvarEstado();
      app.render();
    });
  }
}

export function bindTelaResultado(raiz) {
  bindResultado(raiz, {
    perfil: perfilAtual(),
    revisar: () => { estado.indice = 0; salvarEstado(); navegar("#/perguntas"); },
    novaRodada: () => { resetarEstado(); navegar("#/perguntas"); }
  });
}
