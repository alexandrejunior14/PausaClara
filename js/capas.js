// Capas de livros e pôsteres de filmes: arquivos em img/livros e img/filmes, listados em img/manifesto.json.
// Sem imagem? Fica a ilustração gerada pelo site (título e autor).
import { imagemLocal } from "./midia.js";

export const capaDe = item => imagemLocal(item.tipo === "filme" ? "filmes" : "livros", item.titulo);

// Preenche os elementos [data-capa] de uma tela com as capas encontradas.
export function carregarCapas(raiz) {
  raiz.querySelectorAll("[data-capa]").forEach(el => {
    let item;
    try { item = JSON.parse(el.dataset.capa); } catch { return; }
    capaDe(item).then(capa => {
      if (!capa || !el.isConnected) return;
      const img = el.querySelector(".capa-img");
      img.addEventListener("load", () => {
        if (img.naturalWidth > 20) el.classList.add("tem-capa"); // imagem vazia: fica a ilustração
      }, { once: true });
      img.src = capa.src;
    });
  });
}
