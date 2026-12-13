// Cálculo do perfil. NÃO mexe na tela: só recebe dados e devolve resultado.
// Por isso dá para testar com `node --test` (veja tests/).
//
// Como funciona:
//  1. Cada resposta vai de -100 (discordo totalmente) a +100 (concordo totalmente).
//  2. Cada eixo vira uma posição de 0 (todo o lado pesado) a 100 (todo o lado leve), com a média das respostas dele.
//  3. O panorama geral e as 4 áreas (domínios) são médias dos eixos.
//  4. O perfil é o que mais combina com TODOS os 10 eixos juntos (não só com os mais extremos).

import { PERFIS } from "../data/perfis.js";
import { DOMINIOS } from "../data/eixos.js";

// Quanto o eixo se afasta do meio (0 a 50) -> nível em palavras.
export function nivelDoDesvio(desvio) {
  if (desvio < 10) return "equilibrado";
  if (desvio < 25) return "leve";
  if (desvio < 40) return "moderada";
  return "forte";
}

// p = quanto "pesa": -1 (muito leve) a +1 (muito pesado). 0 = meio.
export function situacaoDoPeso(p) {
  if (p <= -0.2) return "Em boa fase";
  if (p < 0.08) return "Equilibrado";
  if (p < 0.28) return "Com alguns pontos de atenção";
  if (p < 0.5) return "Pesado";
  return "Muito pesado";
}

const media = lista => (lista.length ? lista.reduce((a, b) => a + b, 0) / lista.length : 50);

// Compara as posições dos eixos com o "alvo" de cada perfil, em TODOS os eixos. match: 0 a 100.
export function pontuarPerfis(eixos, perfis = PERFIS) {
  const porId = Object.fromEntries(eixos.filter(e => e.temDados).map(e => [e.id, e]));
  return perfis.map(perfil => {
    const diferencas = Object.entries(perfil.alvo)
      .filter(([id]) => id in porId)
      .map(([id, alvo]) => ({ eixo: porId[id], alvo, diferenca: Math.abs(porId[id].posB - alvo) }));
    if (!diferencas.length) return { ...perfil, match: 0, combina: [], difere: [] };
    const distancia = media(diferencas.map(d => d.diferenca));

    // "Combina em": eixos em que o perfil diz algo (longe do meio) e você está do MESMO lado, fora do equilíbrio.
    // Um eixo equilibrado nunca entra aqui: o perfil não pode falar dele como se estivesse em um extremo.
    const combina = diferencas
      .filter(d => Math.abs(d.alvo - 50) >= 15 && d.eixo.lado !== null && (d.alvo < 50) === (d.eixo.posB < 50) && d.diferenca <= 22)
      .sort((x, y) => Math.abs(y.alvo - 50) - Math.abs(x.alvo - 50))
      .slice(0, 3).map(d => d.eixo);
    // "Difere em": eixos em que você está bem longe do que o perfil espera.
    const difere = diferencas
      .filter(d => d.diferenca >= 30)
      .sort((x, y) => y.diferenca - x.diferenca)
      .slice(0, 3).map(d => d.eixo);

    return { ...perfil, match: Math.max(0, Math.round(100 - distancia * 1.25)), combina, difere };
  }).sort((a, b) => b.match - a.match);
}

/**
 * @param respostas   { "foco-1": 60, "animo-3": -100, ... }  (valores de -100 a +100)
 * @param afirmacoes  lista de afirmações do modo escolhido
 * @param eixos       lista de eixos (data/eixos.js)
 * @param temas       lista de temas (para achar o tema relacionado a cada eixo)
 */
export function calcularPerfil({ respostas, afirmacoes, eixos, temas }) {
  const calculados = eixos.map(eixo => {
    const itens = afirmacoes.filter(a => a.eixo === eixo.id && Number.isFinite(respostas[a.id]));
    // Concordar com afirmação do lado "b" soma; do lado "a" subtrai. Cada resposta vale de -1 a +1.
    const soma = itens.reduce((acc, a) => acc + (a.lado === "b" ? respostas[a.id] : -respostas[a.id]) / 100, 0);
    const posB = itens.length ? Math.round(50 + (soma / itens.length) * 50) : 50; // 0 = todo A, 100 = todo B
    const desvio = Math.abs(posB - 50);
    const temDados = itens.length > 0;
    const nivel = nivelDoDesvio(desvio);
    const equilibrado = !temDados || nivel === "equilibrado";
    const lado = equilibrado ? null : (posB > 50 ? "b" : "a");

    return {
      ...eixo,
      posB,
      desvio,
      nivel,
      temDados,
      lado,
      forca: posB >= 50 ? posB : 100 - posB,
      rotuloDominante: lado === "b" ? eixo.ladoB : lado === "a" ? eixo.ladoA : "Equilibrado",
      leitura: !temDados
        ? "Sem respostas suficientes neste eixo."
        : lado === "b" ? eixo.leituraB : lado === "a" ? eixo.leituraA : "Você ficou perto do meio entre os dois lados.",
      temaRelacionado: temas.find(t => t.id === eixo.topicId) || temas[0]
    };
  });

  const comDados = calculados.filter(e => e.temDados);

  // ---------- Panorama: áreas e visão geral (todos os eixos entram) ----------
  const dominios = DOMINIOS.map(d => {
    const lista = comDados.filter(e => e.dominio === d.id);
    const posB = Math.round(media(lista.map(e => e.posB)));
    return { ...d, posB, situacao: situacaoDoPeso((50 - posB) / 50), eixos: lista.map(e => e.nome) };
  });
  const posGeral = Math.round(media(comDados.map(e => e.posB)));
  const geral = { posB: posGeral, situacao: situacaoDoPeso((50 - posGeral) / 50) };

  // ---------- Pesando / ajudando (lado A mais forte e lado B mais forte) ----------
  const pesando = calculados.filter(e => e.lado === "a").sort((x, y) => y.desvio - x.desvio).slice(0, 3);
  const ajudando = calculados.filter(e => e.lado === "b").sort((x, y) => y.desvio - x.desvio).slice(0, 3);

  // Temas sugeridos: os eixos mais pesados. Se nada pesa, sugere os 3 mais "baixos" mesmo assim.
  const base = pesando.length ? pesando : [...comDados].sort((x, y) => x.posB - y.posB).slice(0, 3);
  const temasSugeridos = [...new Set(base.map(e => e.topicId))];

  const ranking = pontuarPerfis(calculados);
  const arquetipo = ranking[0];

  // Sinal de atenção: vários eixos bem no lado pesado ao mesmo tempo. O limite (4 eixos com
  // posição <= 25) é uma escolha simples do projeto e deve ser validado por um profissional.
  const intenso = comDados.filter(e => e.posB <= 25).length >= 4;

  return { titulo: `Perfil: ${arquetipo.nome}`, eixos: calculados, dominios, geral, pesando, ajudando, temasSugeridos, intenso, arquetipo, proximos: ranking.slice(1, 4) };
}
