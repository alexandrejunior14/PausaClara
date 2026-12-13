// Rodapé: marca e colunas Projeto / Explorar / Apoio.
import { PROJETO } from "../../data/projeto.js";
import { APOIO } from "../../data/apoio.js";
import { escapeHTML } from "../utils.js";

const link = (rota, texto) => `<button class="footer-link-btn" type="button" data-ir="${rota}">${texto}</button>`;

export function htmlRodape() {
  return `
    <div class="rodape-topo">
      <div class="footer-left">
        <p class="footer-brand">pausa<span>clara</span></p>
        <p class="footer-copy">© ${PROJETO.ano} ${escapeHTML(PROJETO.nome)}. Projeto integrador ${escapeHTML(PROJETO.instituicao)}. Educativo e reflexivo, sem diagnóstico.</p>
      </div>
    </div>
    <div class="footer-cols">
      <div class="footer-col">
        <h3>Projeto</h3>
        ${link("#/sobre", "Sobre")}
        ${link("#/metodologia", "Metodologia")}
        ${link("#/termos", "Termos de uso")}
        ${link("#/privacidade", "Privacidade")}
        ${link("#/creditos", "Créditos")}
      </div>
      <div class="footer-col">
        <h3>Explorar</h3>
        ${link("#/mapa", "Temas")}
        ${link("#/estudiosos", "Estudiosos")}
        ${link("#/livros", "Livros")}
        ${link("#/filmes", "Filmes")}
        ${link("#/frases", "Frases")}
      </div>
      <div class="footer-col">
        <h3>Apoio</h3>
        ${APOIO.contatos.map(c => `<a class="footer-link-btn" href="tel:${escapeHTML(c.numero)}">${escapeHTML(c.nome.split(" — ")[0])} · ${escapeHTML(c.numero)}</a>`).join("")}
      </div>
    </div>`;
}
