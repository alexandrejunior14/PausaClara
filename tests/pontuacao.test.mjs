// Rode com:  node --test tests/
import test from "node:test";
import assert from "node:assert/strict";
import { calcularPerfil, nivelDoDesvio } from "../js/pontuacao.js";
import { AFIRMACOES, MODOS, ORDEM_EIXOS } from "../data/afirmacoes.js";
import { EIXOS } from "../data/eixos.js";
import { TEMAS_PADRAO } from "../data/temas.js";

const perfil = (respostas, afirmacoes = AFIRMACOES) =>
  calcularPerfil({ respostas, afirmacoes, eixos: EIXOS, temas: TEMAS_PADRAO });

test("há 200 afirmações e cada eixo tem 20, com lados equilibrados", () => {
  assert.equal(AFIRMACOES.length, 200);
  for (const eixo of ORDEM_EIXOS) {
    const lista = AFIRMACOES.filter(a => a.eixo === eixo);
    assert.equal(lista.length, 20, eixo);
    const dif = Math.abs(lista.filter(a => a.lado === "a").length - lista.filter(a => a.lado === "b").length);
    assert.equal(dif, 0, eixo);
  }
});

test("ids das afirmações são únicos e todos os eixos existem", () => {
  assert.equal(new Set(AFIRMACOES.map(a => a.id)).size, AFIRMACOES.length);
  for (const a of AFIRMACOES) assert.ok(EIXOS.some(e => e.id === a.eixo), a.id);
});

test("modos são 60, 120 e 200 e cobrem todos os eixos de forma equilibrada", () => {
  assert.deepEqual(MODOS.map(m => m.total), [60, 120, 200]);
  for (const modo of MODOS) {
    const fatia = AFIRMACOES.slice(0, modo.total);
    const contagens = ORDEM_EIXOS.map(e => fatia.filter(a => a.eixo === e).length);
    assert.ok(Math.max(...contagens) - Math.min(...contagens) <= 1, modo.chave);
    assert.ok(Math.min(...contagens) >= Math.floor(modo.total / ORDEM_EIXOS.length), modo.chave);
  }
});

test("todo eixo aponta para um tema que existe", () => {
  for (const e of EIXOS) assert.ok(TEMAS_PADRAO.some(t => t.id === e.topicId), e.id);
});

test("concordar com todas as afirmações do lado A leva o eixo para 0", () => {
  const respostas = {};
  for (const a of AFIRMACOES) respostas[a.id] = a.lado === "a" ? 100 : -100;
  for (const e of perfil(respostas).eixos) assert.equal(e.posB, 0, e.id);
});

test("concordar com todas as afirmações do lado B leva o eixo para 100", () => {
  const respostas = {};
  for (const a of AFIRMACOES) respostas[a.id] = a.lado === "b" ? 100 : -100;
  for (const e of perfil(respostas).eixos) assert.equal(e.posB, 100, e.id);
});

test("tudo neutro dá meio termo e nada pesando", () => {
  const respostas = Object.fromEntries(AFIRMACOES.map(a => [a.id, 0]));
  const p = perfil(respostas);
  assert.equal(p.pesando.length, 0);
  assert.equal(p.ajudando.length, 0);
  assert.equal(p.intenso, false);
  assert.ok(p.eixos.every(e => e.posB === 50));
});

test("marcar 'concordo muito' em tudo quase se cancela (afirmações dos dois lados)", () => {
  const respostas = Object.fromEntries(AFIRMACOES.map(a => [a.id, 100]));
  assert.ok(perfil(respostas).eixos.every(e => Math.abs(e.posB - 50) <= 4));
});

test("eixo sem respostas fica sem dados", () => {
  const p = perfil({ "foco-1": 100 });
  assert.equal(p.eixos.find(e => e.id === "animo").temDados, false);
  assert.equal(p.eixos.find(e => e.id === "foco").temDados, true);
});

test("vários eixos pesados ligam o sinal de atenção e geram temas sugeridos", () => {
  const respostas = {};
  for (const a of AFIRMACOES) respostas[a.id] = a.lado === "a" ? 100 : -100;
  const p = perfil(respostas);
  assert.equal(p.intenso, true);
  assert.equal(p.pesando.length, 3);
  assert.equal(p.temasSugeridos.length, 3);
  assert.equal(p.ajudando.length, 0);
});

test("níveis por desvio", () => {
  assert.equal(nivelDoDesvio(5), "equilibrado");
  assert.equal(nivelDoDesvio(15), "leve");
  assert.equal(nivelDoDesvio(30), "moderada");
  assert.equal(nivelDoDesvio(45), "forte");
});

test("estudo aprofundado: estrutura completa e temas relacionados existentes", () => {
  for (const t of TEMAS_PADRAO.filter(x => x.aprofundamento)) {
    assert.ok(t.aprofundamento.length >= 4, t.id);
    for (const s of t.aprofundamento) {
      assert.ok(s.id && s.titulo && s.paragrafos.length >= 2, `${t.id}/${s.id}`);
    }
    for (const id of t.relacionados || []) assert.ok(TEMAS_PADRAO.some(x => x.id === id), `${t.id} -> ${id}`);
  }
});

test("diretórios agregam estudiosos e livros sem duplicar", async () => {
  const { agruparEstudiosos, agruparLivros, agruparFilmes, listarFrases } = await import("../js/agregar.js");
  const estudiosos = agruparEstudiosos(TEMAS_PADRAO);
  assert.equal(new Set(estudiosos.map(e => e.nome)).size, estudiosos.length);
  assert.ok(estudiosos.find(e => e.nome === "Aaron T. Beck").temas.length >= 2); // aparece em mais de um tema
  assert.ok(agruparLivros(TEMAS_PADRAO).length >= 25);
  assert.ok(agruparFilmes(TEMAS_PADRAO).length >= 2);
  assert.ok(listarFrases(TEMAS_PADRAO).length >= 20);
});

test("toda afirmação tem a explicação de concordar e de discordar", () => {
  for (const a of AFIRMACOES) {
    assert.ok(a.concordo && a.concordo.length > 20, `${a.id} concordo`);
    assert.ok(a.discordo && a.discordo.length > 20, `${a.id} discordo`);
  }
});

test("perfil nomeado: tudo pesado, tudo leve e tudo neutro", () => {
  const pesado = {}, leve = {};
  for (const a of AFIRMACOES) { pesado[a.id] = a.lado === "a" ? 100 : -100; leve[a.id] = a.lado === "b" ? 100 : -100; }
  const neutro = Object.fromEntries(AFIRMACOES.map(a => [a.id, 0]));
  assert.equal(perfil(leve).arquetipo.id, "em-equilibrio");
  assert.equal(perfil(neutro).arquetipo.id, "no-meio-do-caminho");
  assert.ok(perfil(neutro).arquetipo.match >= 99);
  const p = perfil(pesado);
  assert.ok(!["em-equilibrio", "no-meio-do-caminho"].includes(p.arquetipo.id));
  assert.equal(p.proximos.length, 3);
  assert.ok(p.arquetipo.match >= p.proximos[0].match);
});

test("firebase: combina o Firestore com a base local sem perder temas", async () => {
  const { combinarTemas } = await import("../js/firebase.js");
  const base = TEMAS_PADRAO.slice(0, 3);
  assert.equal(combinarTemas(base, new Map()), null);
  assert.equal(combinarTemas(base, new Map([["id-que-nao-existe", { titulo: "x" }]])), null);
  // um só documento: os outros temas continuam vindo da base local
  const parcial = combinarTemas(base, new Map([[base[1].id, { titulo: "Título do banco", livros: [] }]]));
  assert.equal(parcial.length, 3);
  const mudado = parcial.find(t => t.id === base[1].id);
  assert.equal(mudado.titulo, "Título do banco");
  assert.deepEqual(mudado.livros, base[1].livros); // lista vazia no banco: usa a local
  // documento com id desconhecido é ignorado, sem trocar a base de outro tema
  const comExtra = combinarTemas(base, new Map([[base[0].id, {}], ["intruso", { titulo: "Intruso" }]]));
  assert.deepEqual(comExtra.map(t => t.id).sort(), base.map(t => t.id).sort());
});

test("escala de resposta: faixas e textos da barra", async () => {
  const { rotuloDoValor, textoDoValor } = await import("../data/afirmacoes.js");
  assert.equal(rotuloDoValor(-100), "Discordo totalmente");
  assert.equal(rotuloDoValor(34), "Concordo parcialmente");
  assert.equal(rotuloDoValor(0), "Neutro");
  assert.equal(rotuloDoValor(100), "Concordo totalmente");
  assert.equal(textoDoValor(34), "34%: Concordo parcialmente");
  assert.equal(textoDoValor(-60), "60%: Discordo");
});

test("respostas parciais pesam proporcionalmente (50 vale metade de 100)", () => {
  const respostas = {};
  for (const a of AFIRMACOES.filter(x => x.eixo === "foco").slice(0, 6)) respostas[a.id] = a.lado === "a" ? 50 : -50;
  assert.equal(perfil(respostas).eixos.find(e => e.id === "foco").posB, 25);
});

test("um único eixo extremo não define o perfil; ele aparece como destaque à parte", () => {
  const respostas = {};
  for (const a of AFIRMACOES.slice(0, 60)) respostas[a.id] = a.eixo === "foco" ? (a.lado === "a" ? 100 : -100) : 0;
  const p = calcularPerfil({ respostas, afirmacoes: AFIRMACOES.slice(0, 60), eixos: EIXOS, temas: TEMAS_PADRAO });
  assert.equal(p.arquetipo.id, "no-meio-do-caminho");
  assert.ok(p.arquetipo.difere.some(e => e.id === "foco"));
  assert.equal(p.eixos.find(e => e.id === "foco").posB, 0);
  assert.equal(p.geral.situacao, "Com alguns pontos de atenção");
});

test("perfis: 36 perfis, vetores completos e todos os eixos entram na comparação", async () => {
  const { PERFIS } = await import("../data/perfis.js");
  assert.equal(PERFIS.length, 36);
  assert.equal(new Set(PERFIS.map(x => x.id)).size, 36);
  for (const x of PERFIS) assert.deepEqual(Object.keys(x.alvo).sort(), EIXOS.map(e => e.id).sort(), x.id);
});

test("panorama: 4 áreas com todos os eixos distribuídos", () => {
  const todos = Object.fromEntries(AFIRMACOES.map(a => [a.id, 0]));
  const p = perfil(todos, AFIRMACOES);
  assert.equal(p.dominios.length, 4);
  assert.equal(p.dominios.reduce((n, d) => n + d.eixos.length, 0), 10);
});

test("'combina em' nunca cita um eixo equilibrado nem de lado oposto ao do perfil", () => {
  for (let k = 0; k < 300; k++) {
    const respostas = {};
    const vies = Math.random() * 90 - 45;
    for (const a of AFIRMACOES.slice(0, 60)) respostas[a.id] = Math.max(-100, Math.min(100, (a.lado === "a" ? -vies : vies) + (Math.random() * 80 - 40)));
    const p = calcularPerfil({ respostas, afirmacoes: AFIRMACOES.slice(0, 60), eixos: EIXOS, temas: TEMAS_PADRAO });
    for (const e of p.arquetipo.combina) {
      assert.notEqual(e.lado, null, `${e.id} está equilibrado`);
      assert.equal(p.arquetipo.alvo[e.id] < 50, e.posB < 50, `${e.id} está do lado oposto`);
    }
  }
});
