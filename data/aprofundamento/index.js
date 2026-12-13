// Junta o estudo aprofundado de cada tema. Para criar o de outro tema:
// copie ansiedade.js, preencha, e importe aqui com o mesmo id do tema.
import ansiedade from "./ansiedade.js";
import depressao from "./depressao.js";
import sobrecarga from "./sobrecarga.js";
import procrastinacao from "./procrastinacao.js";
import focoEAtencao from "./foco-e-atencao.js";
import iaERedes from "./ia-e-redes.js";
import burnout from "./burnout.js";
import solidao from "./solidao.js";
import autoestima from "./autoestima.js";
import proposito from "./proposito.js";

export const APROFUNDAMENTO = {
  ansiedade,
  depressao,
  sobrecarga,
  procrastinacao,
  "foco-e-atencao": focoEAtencao,
  "ia-e-redes": iaERedes,
  burnout,
  solidao,
  autoestima,
  proposito
};
