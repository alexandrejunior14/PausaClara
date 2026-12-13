// Imagens do projeto (fotos dos estudiosos, capas de livros e pôsteres de filmes).
// O arquivo img/manifesto.json lista o que existe em img/, e o site usa essas imagens sem depender de internet.
let promessa = null;

export function manifesto() {
  if (!promessa) {
    promessa = fetch("img/manifesto.json").then(r => (r.ok ? r.json() : {})).catch(() => ({}));
  }
  return promessa;
}

// tipo: "estudiosos" | "livros" | "filmes"; chave: nome da pessoa ou título da obra.
export async function imagemLocal(tipo, chave) {
  const entrada = (await manifesto())[tipo]?.[chave];
  return entrada ? { src: `img/${tipo}/${entrada.arquivo}`, pagina: entrada.pagina || "", fonte: entrada.fonte || "" } : null;
}
