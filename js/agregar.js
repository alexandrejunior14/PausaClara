// Junta dados de todos os temas para as páginas "Explorar". Sem tela: é testável.

export function agruparEstudiosos(temas) {
  const mapa = new Map();
  temas.forEach(t => (t.estudiosos || []).forEach(e => {
    if (!mapa.has(e.nome)) mapa.set(e.nome, { ...e, temas: [] });
    mapa.get(e.nome).temas.push(t.id);
  }));
  return [...mapa.values()].sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));
}

export function agruparLivros(temas) {
  const mapa = new Map();
  temas.forEach(t => (t.livros || []).forEach(l => {
    const chave = `${l.titulo}|${l.autor}`;
    if (!mapa.has(chave)) mapa.set(chave, { ...l, temas: [] });
    mapa.get(chave).temas.push(t.id);
  }));
  return [...mapa.values()].sort((a, b) => a.titulo.localeCompare(b.titulo, "pt-BR"));
}

export function agruparFilmes(temas) {
  const mapa = new Map();
  temas.forEach(t => (t.filmes || []).forEach(f => {
    const chave = `${f.titulo}|${f.ano}`;
    if (!mapa.has(chave)) mapa.set(chave, { ...f, temas: [] });
    mapa.get(chave).temas.push(t.id);
  }));
  return [...mapa.values()].sort((a, b) => a.titulo.localeCompare(b.titulo, "pt-BR"));
}

export function listarFrases(temas) {
  return temas.flatMap(t => [
    ...(t.citacoes || []).map(c => ({ ...c, tema: t.id })),
    ...(t.frases || []).map(texto => ({ texto, autor: "", tema: t.id }))
  ]);
}
