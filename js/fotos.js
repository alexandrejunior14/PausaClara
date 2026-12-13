// Fotos dos estudiosos: arquivos em img/estudiosos, listados em img/manifesto.json.
import { imagemLocal } from "./midia.js";

export const fotoDe = nome => imagemLocal("estudiosos", nome);

// Preenche os cartões [data-foto-nome] de uma tela com as fotos encontradas.
export function carregarFotos(raiz) {
  raiz.querySelectorAll("[data-foto-nome]").forEach(cartao => {
    fotoDe(cartao.dataset.fotoNome).then(foto => {
      if (!foto || !cartao.isConnected) return;
      const img = cartao.querySelector(".scholar-img");
      const media = cartao.querySelector(".scholar-media");
      const credito = cartao.querySelector(".foto-credito");
      img.addEventListener("load", () => {
        if (img.naturalWidth <= 20) return; // imagem vazia: fica a inicial
        media.style.setProperty("--foto", `url("${foto.src}")`); // fundo desfocado, para a foto aparecer inteira
        media.classList.add("tem-foto");
      }, { once: true });
      img.src = foto.src;
      if (credito && foto.pagina) { credito.href = foto.pagina; credito.textContent = `Foto: ${foto.fonte}`; credito.hidden = false; }
    });
  });
}
