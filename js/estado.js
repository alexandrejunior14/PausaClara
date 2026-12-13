// Estado do app: o que fica salvo no navegador (respostas, tema, histórico)
// e o que só vive enquanto a página está aberta (ui).

import { clonar } from "./utils.js";
import { MODOS, AFIRMACOES } from "../data/afirmacoes.js";
import { TEMAS_PADRAO } from "../data/temas.js";

const CHAVE_ESTADO = "pausa-clara-likert-v3";
const CHAVE_TEMA = "pausa-clara-tema-v1";
const CHAVE_HISTORICO = "pausa-clara-historico-v3";
const MAX_HISTORICO = 10;

const PADRAO = { total: null, indice: 0, respostas: {}, autoAvancar: true, rodadaId: null, modoResposta: "barra" };

// "app" liga os módulos sem import circular: main.js coloca a função render aqui.
export const app = { render: () => {} };

// ---------- Estado salvo (respostas da rodada atual) ----------
function carregar() {
  try {
    const bruto = localStorage.getItem(CHAVE_ESTADO);
    if (!bruto) return clonar(PADRAO);
    const lido = JSON.parse(bruto);
    const total = MODOS.some(m => m.total === lido.total) ? lido.total : null;
    const idsValidos = new Set(AFIRMACOES.map(a => a.id));
    const respostas = {};
    Object.entries(lido.respostas || {}).forEach(([id, v]) => {
      if (idsValidos.has(id) && Number.isInteger(v) && v >= -100 && v <= 100) respostas[id] = v;
    });
    const indice = Number.isInteger(lido.indice) ? Math.max(0, Math.min(lido.indice, total || 0)) : 0;
    return {
      total,
      indice,
      respostas,
      autoAvancar: typeof lido.autoAvancar === "boolean" ? lido.autoAvancar : true,
      rodadaId: typeof lido.rodadaId === "string" ? lido.rodadaId : null,
      modoResposta: lido.modoResposta === "botoes" ? "botoes" : "barra"
    };
  } catch {
    return clonar(PADRAO);
  }
}

export const estado = carregar();

export function salvarEstado() {
  try {
    localStorage.setItem(CHAVE_ESTADO, JSON.stringify(estado));
    return true;
  } catch {
    return false;
  }
}

// Rodada concluída = todas as afirmações do modo escolhido foram respondidas.
export function rodadaConcluida() {
  return Boolean(estado.total) && estado.indice >= estado.total;
}

export function resetarEstado() {
  const autoAvancar = estado.autoAvancar;
  Object.assign(estado, clonar(PADRAO), { autoAvancar });
  salvarEstado();
}

// ---------- Histórico de rodadas ----------
export function lerHistorico() {
  try {
    const lista = JSON.parse(localStorage.getItem(CHAVE_HISTORICO) || "[]");
    return Array.isArray(lista) ? lista : [];
  } catch {
    return [];
  }
}

export function ultimoResultado() {
  const lista = lerHistorico();
  return lista.length ? lista[lista.length - 1] : null;
}

// Se a mesma rodada for refeita ("Revisar respostas"), substitui em vez de duplicar.
export function salvarNoHistorico(perfil) {
  const registro = {
    id: estado.rodadaId || String(Date.now()),
    data: new Date().toISOString(),
    total: estado.total,
    titulo: perfil.titulo,
    temas: perfil.temasSugeridos,
    eixos: Object.fromEntries(perfil.eixos.map(e => [e.id, e.posB]))
  };
  const lista = lerHistorico().filter(r => r.id !== registro.id);
  lista.push(registro);
  try {
    localStorage.setItem(CHAVE_HISTORICO, JSON.stringify(lista.slice(-MAX_HISTORICO)));
  } catch {
    /* sem espaço ou bloqueado: o resultado continua aparecendo na tela */
  }
}

// ---------- Tema claro/escuro ----------
export function temaEscuroSalvo() {
  try { return localStorage.getItem(CHAVE_TEMA) === "dark"; } catch { return false; }
}

export function guardarTema(escuro) {
  try { localStorage.setItem(CHAVE_TEMA, escuro ? "dark" : "light"); } catch { /* ignora */ }
}

// ---------- Estado só da sessão ----------
export const ui = {
  temas: clonar(TEMAS_PADRAO),
  temaSelecionado: TEMAS_PADRAO[0].id,
  temaHover: TEMAS_PADRAO[0].id,
  pendenteRolar: null // seção da capa para rolar depois de navegar
};
