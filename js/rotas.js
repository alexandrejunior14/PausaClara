// Rotas por "#": #/inicio  #/perguntas  #/resultado  #/mapa  #/tema/ansiedade
// Assim o botão "voltar" do navegador funciona e dá para compartilhar o link de um tema.

import { app } from "./estado.js";

const PAGINAS = ["sobre", "metodologia", "termos", "privacidade", "creditos"];
const DIRETORIOS = ["estudiosos", "livros", "filmes", "frases"];

export function rotaAtual() {
  const bruto = decodeURIComponent(location.hash.replace(/^#\/?/, ""));
  const [parte, id] = bruto.split("/");
  if (PAGINAS.includes(parte)) return { tela: "pagina", id: parte };
  if (DIRETORIOS.includes(parte)) return { tela: "diretorio", tipo: parte };
  if (parte === "perguntas") return { tela: "perguntas" };
  if (parte === "resultado") return { tela: "resultado" };
  if (parte === "mapa") return { tela: "mapa" };
  if (parte === "tema" && id) return { tela: "mapa", temaId: id };
  return { tela: "intro" };
}

export function navegar(destino) {
  if (location.hash === destino) app.render(); // mesma rota: só redesenha
  else location.hash = destino;                // muda a rota: o evento hashchange redesenha
}
